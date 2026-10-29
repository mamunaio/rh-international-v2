/**
 * Bounded In-Memory Sliding-Window Rate Limiter with Partitioned Capacity Isolation
 *
 * ARCHITECTURE & DESIGN NOTES:
 * 1. Algorithm: Sliding-window log counter per key.
 *    - Each entry records request timestamps within the active sliding window.
 *    - Timestamps older than `windowMs` are pruned on evaluation.
 *    - Provides smooth, continuous rate limiting without fixed-window boundary spikes.
 *
 * 2. Partitioned Capacity Isolation (Cross-Route DoS Prevention):
 *    - Storage is partitioned independently per route namespace (`register`, `contact`,
 *      `booking-post`, `booking-get`, `orders-post`, `orders-get`, `login-ip`, etc.).
 *    - Each partition is independently bounded to `MAX_KEYS_PER_NAMESPACE` (default: 5,000 keys).
 *    - Capacity saturation on one route (e.g. an attacker flooding 5,000 IPs on `POST /api/contact`)
 *      affects ONLY that specific route's partition. Unrelated routes retain 100% capacity.
 *
 * 3. Memory Bounds & Capacity Backpressure Policy:
 *    - Zero background timers (`setInterval`) - pruning executes opportunistically on request
 *      access, eliminating dangling event-loop handles.
 *    - Active Counter Preservation: Active counters are NEVER evicted to admit previously unseen keys.
 *    - Expiry Sweep: When a partition reaches capacity, expired entries are pruned first.
 *    - Capacity Backpressure (Drop Unseen Keys): If all entries in a partition contain active,
 *      unexpired requests, incoming requests with unseen keys are deterministically rejected
 *      with HTTP 429 (`allowed: false`) until active entries expire.
 *    - The implementation does NOT fail open and does NOT allocate unbounded fallback memory.
 *
 * 4. Client IP Syntax Validation & Reverse-Proxy Trust Boundary:
 *    - `getClientIp()` validates candidate IP strings against strict IPv4 and IPv6 syntax via `isValidIp()`.
 *      Any arbitrary, non-IP string injected into `X-Forwarded-For` or `X-Real-IP` is rejected,
 *      preventing attackers from polluting partition keys with arbitrary strings.
 *    - TRUST BOUNDARY CAVEAT: In-memory IP-based rate limiting relies on client IP resolution from
 *      incoming request headers ('x-real-ip', 'x-forwarded-for'). If the application is deployed
 *      behind an upstream reverse proxy (e.g., Cloudflare, Nginx, AWS ALB), the proxy MUST be
 *      configured to overwrite or sanitize these headers to prevent client-side IP spoofing.
 *    - For authenticated routes (e.g., `/api/orders`), rate limiting is keyed on server-validated
 *      authenticated user IDs (`session.user.id`), completely immune to header spoofing.
 */

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfter: number; // in whole seconds (rounded up)
  limit: number;
  resetTime: number; // unix timestamp in ms
}

interface RateLimitRecord {
  timestamps: number[];
  lastAccessed: number;
  expiresAt: number; // unix timestamp in ms when all active timestamps expire
}

export interface RateLimiterOptions {
  maxKeys?: number;
}

export class MemoryRateLimiter {
  private readonly maxKeys: number;
  private readonly store: Map<string, RateLimitRecord>;

  constructor(options: RateLimiterOptions = {}) {
    this.maxKeys = options.maxKeys ?? 5000;
    this.store = new Map();
  }

  /**
   * Evaluates whether a request with the given key is allowed under the rate limit.
   *
   * @param key Unique identifier within this partition (e.g., IP address or user ID)
   * @param limit Maximum allowed requests within windowMs
   * @param windowMs Window duration in milliseconds
   * @param now Optional timestamp override for deterministic testing
   */
  public check(
    key: string,
    limit: number,
    windowMs: number,
    now: number = Date.now()
  ): RateLimitResult {
    const windowStart = now - windowMs;

    let record = this.store.get(key);

    if (record) {
      // Re-insert to keep LRU/iteration order at end of Map
      this.store.delete(key);

      // Prune timestamps outside current sliding window
      record.timestamps = record.timestamps.filter((ts) => ts > windowStart);
      record.lastAccessed = now;
    } else {
      // Unseen key: prune expired entries before checking capacity
      if (this.store.size >= this.maxKeys) {
        this.pruneExpired(now);
      }

      // If store is still at capacity after pruning expired keys:
      // Apply deterministic capacity backpressure: preserve active counters and
      // reject the unseen key until capacity opens. Do NOT fail open.
      if (this.store.size >= this.maxKeys) {
        const earliestSlot = this.findEarliestSlotFree(now, windowMs);
        const retryAfter = Math.max(1, Math.ceil((earliestSlot - now) / 1000));
        return {
          allowed: false,
          remaining: 0,
          retryAfter,
          limit,
          resetTime: earliestSlot,
        };
      }

      record = {
        timestamps: [],
        lastAccessed: now,
        expiresAt: now + windowMs,
      };
    }

    if (record.timestamps.length < limit) {
      record.timestamps.push(now);
      record.expiresAt = now + windowMs;
      this.store.set(key, record);

      return {
        allowed: true,
        remaining: limit - record.timestamps.length,
        retryAfter: 0,
        limit,
        resetTime: now + windowMs,
      };
    }

    // Rate limit exceeded for existing key: re-save record to maintain active state
    const oldestTimestamp = record.timestamps[0];
    const resetTime = oldestTimestamp + windowMs;
    const retryAfter = Math.max(1, Math.ceil((resetTime - now) / 1000));
    record.expiresAt = record.timestamps[record.timestamps.length - 1] + windowMs;
    this.store.set(key, record);

    return {
      allowed: false,
      remaining: 0,
      retryAfter,
      limit,
      resetTime,
    };
  }

  /**
   * Sweeps entries where all timestamps have expired.
   * Runs opportunistically when capacity is reached before evaluating unseen keys.
   */
  private pruneExpired(now: number): void {
    const expiredKeys: string[] = [];
    this.store.forEach((rec, k) => {
      if (rec.expiresAt <= now || rec.timestamps.length === 0) {
        expiredKeys.push(k);
      }
    });

    for (let i = 0; i < expiredKeys.length; i++) {
      this.store.delete(expiredKeys[i]);
    }
  }

  /**
   * Identifies the earliest timestamp at which an active key will expire,
   * freeing a slot in the store.
   */
  private findEarliestSlotFree(now: number, defaultWindowMs: number): number {
    let earliest = now + defaultWindowMs;
    let found = false;
    this.store.forEach((rec) => {
      if (!found || rec.expiresAt < earliest) {
        earliest = rec.expiresAt;
        found = true;
      }
    });
    return Math.max(now + 1000, earliest);
  }

  public clear(): void {
    this.store.clear();
  }

  public size(): number {
    return this.store.size;
  }

  /**
   * Non-mutating rate limit check.
   * Determines whether the key is currently throttled without recording an attempt or
   * allocating new store entries for unseen keys.
   */
  public peek(
    key: string,
    limit: number,
    windowMs: number,
    now: number = Date.now()
  ): RateLimitResult {
    const record = this.store.get(key);
    if (!record) {
      return {
        allowed: true,
        remaining: limit,
        retryAfter: 0,
        limit,
        resetTime: 0,
      };
    }

    const windowStart = now - windowMs;
    const activeTimestamps = record.timestamps.filter((ts) => ts > windowStart);

    if (activeTimestamps.length >= limit) {
      const oldestTimestamp = activeTimestamps[0];
      const resetTime = oldestTimestamp + windowMs;
      const retryAfter = Math.max(1, Math.ceil((resetTime - now) / 1000));
      return {
        allowed: false,
        remaining: 0,
        retryAfter,
        limit,
        resetTime,
      };
    }

    return {
      allowed: true,
      remaining: limit - activeTimestamps.length,
      retryAfter: 0,
      limit,
      resetTime: now + windowMs,
    };
  }

  /**
   * Resets or deletes a single key from this limiter store.
   */
  public resetKey(key: string): void {
    this.store.delete(key);
  }
}

/**
 * Multi-partition manager that isolates capacity limits across namespaces.
 */
export class PartitionedRateLimiter {
  private readonly maxKeysPerNamespace: number;
  private readonly partitions: Map<string, MemoryRateLimiter>;

  constructor(options: { maxKeysPerNamespace?: number } = {}) {
    this.maxKeysPerNamespace = options.maxKeysPerNamespace ?? 5000;
    this.partitions = new Map();
  }

  public getPartition(namespace: string): MemoryRateLimiter {
    let limiter = this.partitions.get(namespace);
    if (!limiter) {
      limiter = new MemoryRateLimiter({ maxKeys: this.maxKeysPerNamespace });
      this.partitions.set(namespace, limiter);
    }
    return limiter;
  }

  public check(
    namespace: string,
    identifier: string,
    limit: number,
    windowMs: number,
    now: number = Date.now()
  ): RateLimitResult {
    const limiter = this.getPartition(namespace);
    return limiter.check(identifier, limit, windowMs, now);
  }

  public peek(
    namespace: string,
    identifier: string,
    limit: number,
    windowMs: number,
    now: number = Date.now()
  ): RateLimitResult {
    const limiter = this.partitions.get(namespace);
    if (!limiter) {
      return {
        allowed: true,
        remaining: limit,
        retryAfter: 0,
        limit,
        resetTime: 0,
      };
    }
    return limiter.peek(identifier, limit, windowMs, now);
  }

  public resetKey(namespace: string, identifier: string): void {
    this.partitions.get(namespace)?.resetKey(identifier);
  }

  public clear(): void {
    this.partitions.forEach((limiter) => limiter.clear());
    this.partitions.clear();
  }

  public size(): number {
    let total = 0;
    this.partitions.forEach((limiter) => {
      total += limiter.size();
    });
    return total;
  }

  public getPartitionSize(namespace: string): number {
    return this.partitions.get(namespace)?.size() ?? 0;
  }
}

// Global shared partitioned singleton instance
const defaultPartitionedLimiter = new PartitionedRateLimiter({ maxKeysPerNamespace: 5000 });

/**
 * Checks rate limit for a key or namespace+identifier.
 *
 * Supported signatures:
 * - checkRateLimit(key, limit, windowMs)
 * - checkRateLimit(namespace, identifier, limit, windowMs)
 */
export function checkRateLimit(
  namespaceOrKey: string,
  idOrLimit: string | number,
  limitOrWindowMs?: number,
  windowMsArg?: number
): RateLimitResult {
  let namespace: string;
  let identifier: string;
  let limit: number;
  let windowMs: number;

  if (typeof idOrLimit === 'string') {
    namespace = namespaceOrKey;
    identifier = idOrLimit;
    limit = limitOrWindowMs as number;
    windowMs = windowMsArg as number;
  } else {
    // Legacy combined key fallback ('namespace:identifier' or standalone 'key')
    const colonIdx = namespaceOrKey.indexOf(':');
    if (colonIdx !== -1) {
      namespace = namespaceOrKey.slice(0, colonIdx);
      identifier = namespaceOrKey.slice(colonIdx + 1);
    } else {
      namespace = 'default';
      identifier = namespaceOrKey;
    }
    limit = idOrLimit;
    windowMs = limitOrWindowMs as number;
  }

  return defaultPartitionedLimiter.check(namespace, identifier, limit, windowMs);
}

/**
 * Evaluates whether a key is currently throttled without recording an attempt
 * or allocating a new store entry for unseen keys.
 */
export function peekRateLimit(
  namespace: string,
  identifier: string,
  limit: number,
  windowMs: number
): RateLimitResult {
  return defaultPartitionedLimiter.peek(namespace, identifier, limit, windowMs);
}

/**
 * Resets/removes the rate limit counter for a specific key within a partition.
 */
export function resetRateLimitKey(namespace: string, identifier: string): void {
  defaultPartitionedLimiter.resetKey(namespace, identifier);
}

/**
 * Resets the default shared rate limiter across all partitions.
 * Intended for isolated unit and integration testing.
 */
export function resetRateLimiter(): void {
  defaultPartitionedLimiter.clear();
}

/**
 * Returns current store metrics for diagnostics and testing.
 */
export function getRateLimiterStats(): { totalKeys: number; maxKeys: number } {
  return {
    totalKeys: defaultPartitionedLimiter.size(),
    maxKeys: 5000,
  };
}

/**
 * Validates whether an input string is a syntactically valid IPv4 or IPv6 address.
 */
export function isValidIp(ip: string): boolean {
  if (!ip || typeof ip !== 'string') return false;
  const trimmed = ip.trim();
  if (!trimmed || trimmed.length > 45) return false;

  // IPv4 regex (0.0.0.0 to 255.255.255.255)
  const ipv4Pattern = /^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/;
  if (ipv4Pattern.test(trimmed)) return true;

  // IPv4-mapped IPv6 (e.g., ::ffff:192.168.1.1)
  if (trimmed.startsWith('::ffff:') && ipv4Pattern.test(trimmed.slice(7))) {
    return true;
  }

  // IPv6 validation: hex characters and colons, at most one '::'
  if (!/^[0-9a-fA-F:]+$/.test(trimmed)) return false;
  if (trimmed.includes(':::')) return false;

  const doubleColonCount = (trimmed.match(/::/g) || []).length;
  if (doubleColonCount > 1) return false;

  if (doubleColonCount === 1) {
    const [left, right] = trimmed.split('::');
    const leftParts = left ? left.split(':') : [];
    const rightParts = right ? right.split(':') : [];
    if (leftParts.length + rightParts.length > 7) return false;
    for (const p of [...leftParts, ...rightParts]) {
      if (!p || p.length > 4 || !/^[0-9a-fA-F]{1,4}$/.test(p)) return false;
    }
    return true;
  }

  // IPv6 without '::' must have exactly 8 16-bit blocks
  const parts = trimmed.split(':');
  if (parts.length !== 8) return false;
  return parts.every(p => p.length >= 1 && p.length <= 4 && /^[0-9a-fA-F]{1,4}$/.test(p));
}

/**
 * Resolves the client IP address from request headers with strict syntax validation
 * and safe fallback.
 *
 * TRUST BOUNDARY CAVEAT:
 * In-memory IP-based rate limiting relies on client IP resolution from incoming
 * request headers ('x-real-ip', 'x-forwarded-for'). In production deployments,
 * the upstream reverse proxy (e.g. Cloudflare, AWS ALB, Nginx) MUST be configured
 * to overwrite or sanitize these headers to prevent spoofing.
 */
export function getClientIp(
  req: Request | { headers?: Headers | Record<string, string | string[] | undefined> }
): string {
  const headers = req.headers;
  if (!headers) {
    return '127.0.0.1';
  }

  if (typeof (headers as Headers).get === 'function') {
    const h = headers as Headers;
    const realIp = h.get('x-real-ip');
    if (realIp && isValidIp(realIp)) {
      return realIp.trim();
    }

    const forwarded = h.get('x-forwarded-for');
    if (forwarded) {
      const first = forwarded.split(',')[0].trim();
      if (isValidIp(first)) {
        return first;
      }
    }
    return '127.0.0.1';
  }

  // Plain object headers fallback (e.g. in test environments)
  const rawObj = headers as Record<string, string | string[] | undefined>;
  const rawRealIp = rawObj['x-real-ip'];
  if (typeof rawRealIp === 'string' && isValidIp(rawRealIp)) {
    return rawRealIp.trim();
  }

  const rawForwarded = rawObj['x-forwarded-for'];
  if (typeof rawForwarded === 'string') {
    const first = rawForwarded.split(',')[0].trim();
    if (isValidIp(first)) {
      return first;
    }
  }

  return '127.0.0.1';
}
