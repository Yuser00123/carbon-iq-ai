/**
 * Simple memory-based rate limiter for API protection.
 * In production, this should be replaced with a Redis-backed solution.
 */
const rateLimitMap = new Map<string, { count: number; lastReset: number }>();

const WINDOW_SIZE_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS = 10; // 10 requests per minute

/**
 * Checks if a request should be rate limited.
 * @param ip - The client IP address.
 * @returns true if limited, false otherwise.
 */
export function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const userData = rateLimitMap.get(ip) || { count: 0, lastReset: now };

  if (now - userData.lastReset > WINDOW_SIZE_MS) {
    userData.count = 1;
    userData.lastReset = now;
  } else {
    userData.count++;
  }

  rateLimitMap.set(ip, userData);

  return userData.count > MAX_REQUESTS;
}
