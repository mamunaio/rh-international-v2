/**
 * Bounded In-Memory Sliding-Window Rate Limiter
 *
 * ARCHITECTURE & DESIGN NOTES:
 * 1. Algorithm: Sliding-window log counter per key.
 *    - Each entry records request timestamps within the active sliding window.
 *    - Timestamps older than `windowMs` are pruned on evaluation.
 *    - Provides smooth, continuous rate limiting without fixed-window boundary spikes.
 *
 * 2. Memory Bounds & Capacity Exhaustion Policy (Deterministic Backpressure):
 *    - Hard bounded to `MAX_KEYS` (default: 10,000) to prevent memory exhaustion attacks.
 *    - Zero background timers (`setInterval`) - pruning executes opportunistically on request
 *      access, eliminating dangling event-loop handles.
 *    - Active Counter Preservation: Existing active counters are NEVER evicted to admit
 *      previously unseen keys. This prevents adversarial "cache churning" attacks where an
 *      attacker floods unique keys (e.g. via IP spoofing) to flush out legitimate throttled
 *      counters or unthrottle themselves.
 *    - Expiry Sweep: When the store reaches capacity, expired entries are pruned first.
 *    - Capacity Backpressure (Drop Unseen Keys): If all 10,000 entries contain active,
 *      unexpired requests, incoming requests with previously unseen keys are deterministically
 *      rejected with HTTP 429 (`allowed: false`) until active entries expire and free slots.
 *      The implementation does NOT fail open and does NOT allocate unbounded fallback memory.
 *    - AVAILABILITY TRADE-OFF: Prioritizing abuse resistance over blind admission means that
 *      under an extreme traffic surge of 10,000 distinct concurrent clients, newly arriving
 *      clients will receive temporary 429 backpressure until the earliest active client window
 *      expires and frees capacity.
 *
 * 3. Operational Caveats:
 *    - IN-MEMORY SCOPE: State is local to the current Node.js process and resets on restart.
 *      For multi-instance or serverless horizontal scale, a shared store (e.g., Redis)
 *      should be used in future phases.
 *
 * 4. Trust Boundary & IP Spoofing:
 *    - IP-based rate limiting relies on `getClientIp()`, which reads `x-real-ip` and `x-forwarded-for`.
 *    - CAVEAT: If deployed behind an upstream reverse proxy (e.g., Cloudflare, Nginx, AWS ALB),
 *      the proxy MUST overwrite `X-Forwarded-For` with the true client IP.
 *      Without a trusted reverse proxy, clients can spoof `X-Forwarded-For` to bypass IP-based limits.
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
    this.maxKeys = options.maxKeys ?? 10000;
    this.store = new Map();
  }

  /**
   * Evaluates whether a request with the given key is allowed under the rate limit.
   *
   * @param key Unique identifier (e.g., 'register:192.168.1.1' or 'orders:user123')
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
}

// Global shared singleton instance
const defaultLimiter = new MemoryRateLimiter({ maxKeys: 10000 });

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
  let key: string;
  let limit: number;
  let windowMs: number;

  if (typeof idOrLimit === 'string') {
    key = `${namespaceOrKey}:${idOrLimit}`;
    limit = limitOrWindowMs as number;
    windowMs = windowMsArg as number;
  } else {
    key = namespaceOrKey;
    limit = idOrLimit;
    windowMs = limitOrWindowMs as number;
  }

  return defaultLimiter.check(key, limit, windowMs);
}

/**
 * Resets the default shared rate limiter.
 * Intended for isolated unit and integration testing.
 */
export function resetRateLimiter(): void {
  defaultLimiter.clear();
}

/**
 * Returns current store metrics for diagnostics and testing.
 */
export function getRateLimiterStats(): { totalKeys: number; maxKeys: number } {
  return {
    totalKeys: defaultLimiter.size(),
    maxKeys: 10000,
  };
}

/**
 * Resolves the client IP address from request headers with safe fallbacks.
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
    if (realIp && realIp.trim()) {
      return realIp.trim();
    }

    const forwarded = h.get('x-forwarded-for');
    if (forwarded && forwarded.trim()) {
      const first = forwarded.split(',')[0].trim();
      if (first) {
        return first;
      }
    }
    return '127.0.0.1';
  }

  // Plain object headers fallback (e.g. in test environments)
  const rawObj = headers as Record<string, string | string[] | undefined>;
  const rawRealIp = rawObj['x-real-ip'];
  if (typeof rawRealIp === 'string' && rawRealIp.trim()) {
    return rawRealIp.trim();
  }

  const rawForwarded = rawObj['x-forwarded-for'];
  if (typeof rawForwarded === 'string' && rawForwarded.trim()) {
    const first = rawForwarded.split(',')[0].trim();
    if (first) {
      return first;
    }
  }

  return '127.0.0.1';
}
