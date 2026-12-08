// Small in-memory sliding-window rate limiter (per server instance).
// Good enough for a portfolio; use a shared store (e.g. Upstash Redis) for multi-region deploys.
const buckets = new Map<string, number[]>();

export function rateLimit(key: string, limit: number, windowMs = 60_000) {
  const now = Date.now();
  const hits = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);
  if (hits.length >= limit) {
    buckets.set(key, hits);
    return { ok: false, retryAfter: Math.ceil((windowMs - (now - hits[0])) / 1000) };
  }
  hits.push(now);
  buckets.set(key, hits);
  if (buckets.size > 5000) buckets.clear(); // crude memory cap
  return { ok: true, retryAfter: 0 };
}

export const clientIp = (req: Request) =>
  req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "local";
