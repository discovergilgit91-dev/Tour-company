import "server-only";

/**
 * Best-effort limiter, kept in memory (so per server instance): returns a
 * function that says whether `key` has gone over `max` calls in the window.
 */
export function createRateLimiter(max: number, windowMs: number) {
  const hits = new Map<string, number[]>();

  return function isRateLimited(key: string): boolean {
    const now = Date.now();
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    recent.push(now);
    hits.set(key, recent);
    if (hits.size > 5000) {
      for (const [other, times] of hits) {
        if (times.every((t) => now - t >= windowMs)) hits.delete(other);
      }
    }
    return recent.length > max;
  };
}

/** The visitor's address as reported by the host's proxy. */
export function clientIp(headers: Headers): string {
  return headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}
