import "server-only";

// Simple in-memory fixed-window limiter. Good enough to blunt naive form
// spam on a single instance; resets on redeploy and doesn't share state
// across instances, so it's not a substitute for a real rate limiter if
// this app ever runs on multiple nodes.
const hits = new Map<string, { count: number; resetAt: number }>();

export function isRateLimited(
  key: string,
  { limit, windowMs }: { limit: number; windowMs: number },
): boolean {
  const now = Date.now();
  const entry = hits.get(key);

  if (!entry || now > entry.resetAt) {
    hits.set(key, { count: 1, resetAt: now + windowMs });
    return false;
  }

  entry.count += 1;
  return entry.count > limit;
}
