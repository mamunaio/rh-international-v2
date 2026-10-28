/**
 * Email Security & Sanitization Utilities
 * Protects against HTML injection, stored email XSS, and email header injection.
 */

/**
 * Escapes standard HTML special characters (&, <, >, ", ').
 * Ensures user content cannot inject tags or attributes into HTML templates.
 */
export function escapeHtml(value: unknown): string {
  if (value === null || value === undefined) return '';
  return String(value).replace(/[&<>"']/g, (char) => {
    switch (char) {
      case '&':
        return '&amp;';
      case '<':
        return '&lt;';
      case '>':
        return '&gt;';
      case '"':
        return '&quot;';
      case "'":
        return '&#39;';
      default:
        return char;
    }
  });
}

/**
 * Escapes HTML characters first, then transforms newlines to <br> tags.
 * Preserves message line breaks safely without double-escaping or raw HTML execution.
 */
export function escapeHtmlMultiline(value: unknown): string {
  if (value === null || value === undefined) return '';
  return escapeHtml(value).replace(/\r\n|\n|\r/g, '<br>');
}

/**
 * Checks whether a string contains carriage return (\r) or newline (\n) characters.
 */
export function hasHeaderInjection(value: unknown): boolean {
  if (typeof value !== 'string') return false;
  return /[\r\n]/.test(value);
}

/**
 * Strips CR, LF, and control characters from header values.
 */
export function sanitizeHeader(value: unknown): string {
  if (value === null || value === undefined) return '';
  return String(value)
    .split('')
    .map((ch) => {
      const code = ch.charCodeAt(0);
      if (code < 32 || code === 127 || (code >= 128 && code <= 159)) {
        return ' ';
      }
      return ch;
    })
    .join('')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Validates standard email address format (RFC 5322 compatible).
 * Rejects control characters, length overflows, and invalid structures.
 */
export function isValidEmail(email: unknown): boolean {
  if (typeof email !== 'string') return false;
  const trimmed = email.trim();
  if (trimmed.length === 0 || trimmed.length > 254) return false;
  if (hasHeaderInjection(trimmed)) return false;
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
  return emailRegex.test(trimmed);
}

/**
 * Validates and sanitizes a URL, allowing strictly http: and https: protocols.
 * Prevents javascript: or data: URI execution in href attributes.
 */
export function sanitizeUrl(url: unknown): string | null {
  if (typeof url !== 'string') return null;
  const trimmed = url.trim();
  if (!trimmed) return null;

  // Reject protocol-relative URLs or attempts with other schemes
  if (trimmed.startsWith('//')) return null;
  if (trimmed.includes(':') && !trimmed.startsWith('http://') && !trimmed.startsWith('https://')) {
    return null;
  }

  try {
    const candidate = trimmed.startsWith('http://') || trimmed.startsWith('https://')
      ? trimmed
      : `https://${trimmed}`;
    const parsed = new URL(candidate);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.href;
    }
  } catch {
    return null;
  }
  return null;
}

/**
 * Validates that a string is an authentic, impossible-free calendar date in exact YYYY-MM-DD format.
 * Correctly handles leap years and avoids JavaScript Date.UTC rollover or 0-99 year quirks.
 */
export function isValidCalendarDate(dateStr: unknown): boolean {
  if (typeof dateStr !== 'string') return false;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;

  const [yearStr, monthStr, dayStr] = dateStr.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);

  // Enforce supported 4-digit calendar year (1000–9999 avoids Date.UTC 0–99 year quirks)
  if (year < 1000 || year > 9999) return false;
  if (month < 1 || month > 12) return false;
  if (day < 1 || day > 31) return false;

  // Strict day-count validation per month including leap years
  const isLeapYear = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  const daysInMonth = [
    31, // Jan
    isLeapYear ? 29 : 28, // Feb
    31, // Mar
    30, // Apr
    31, // May
    30, // Jun
    31, // Jul
    31, // Aug
    30, // Sep
    31, // Oct
    30, // Nov
    31, // Dec
  ];

  return day <= daysInMonth[month - 1];
}

