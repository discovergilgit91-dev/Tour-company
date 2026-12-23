import "server-only";

/**
 * Best-effort sliding-window rate limiter. It lives in memory, so it is per
 * server instance and resets on restart — enough to blunt a script hammering
 * a public form or the admin login, not a substitute for a WAF.
 *
 * The counters are kept on globalThis under the limiter's name: each route
 * can get its own copy of this module (one per server bundle), and a
 * module-level Map would then give every page its own separate allowance.
 */
type Store = Map<string, Map<string, number[]>>;
const globalStore = globalThis as typeof globalThis & { __vortexRateLimits?: Store };

export function createRateLimiter({ name, max, windowMs }: { name: string; max: number; windowMs: number }) {
  const store: Store = (globalStore.__vortexRateLimits ??= new Map());
  const hits: Map<string, number[]> = store.get(name) ?? new Map();
  store.set(name, hits);

  return function isRateLimited(key: string): boolean {
    const now = Date.now();
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    recent.push(now);
    hits.set(key, recent);

    if (hits.size > 5000) {
      for (const [k, times] of hits) {
        if (times.every((t) => now - t >= windowMs)) hits.delete(k);
      }
    }
    return recent.length > max;
  };
}

/** The visitor's IP as reported by the host's proxy, or "unknown". */
export function clientIpFrom(headers: Headers): string {
  return (
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headers.get("x-real-ip")?.trim() ||
    "unknown"
  );
}
