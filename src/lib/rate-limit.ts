import { isIP } from "node:net";

const hits = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 60_000;
const MAX = 5;
const MAX_KEYS = 10_000;

export function contactIp(headers: Headers) {
  // Nginx overwrites X-Real-IP and appends the peer to X-Forwarded-For.
  const real = headers.get("x-real-ip");
  if (real && isIP(real)) return real;
  const peer = headers.get("x-forwarded-for")?.split(",").pop()?.trim();
  return peer && isIP(peer) ? peer : "unknown";
}

export function checkRateLimit(key: string) {
  const now = Date.now();
  // Fixed windows expire in insertion order. Bound memory even with many distinct IPs.
  for (const [ip, entry] of hits) {
    if (entry.resetAt > now) break;
    hits.delete(ip);
  }
  const entry = hits.get(key);
  if (!entry) {
    if (hits.size >= MAX_KEYS) return { ok: false, retryAfterSec: 60 };
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { ok: true, retryAfterSec: 0 };
  }
  if (entry.count >= MAX) {
    return { ok: false, retryAfterSec: Math.ceil((entry.resetAt - now) / 1000) };
  }
  entry.count += 1;
  return { ok: true, retryAfterSec: 0 };
}
