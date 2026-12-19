import { timingSafeEqual } from "crypto";
import type { NextRequest } from "next/server";

// Fails closed: if CRON_SECRET is unset or short, every protected route refuses.
// (The old per-route checks returned true when the variable was missing.)
function safeEqual(a: string, b: string): boolean {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export function isCronAuthorized(req: NextRequest): boolean {
  const expected = process.env.CRON_SECRET || "";
  if (expected.length < 16) return false;
  const auth = req.headers.get("authorization") || "";
  if (auth.startsWith("Bearer ") && safeEqual(auth.slice(7), expected)) return true;
  // Query-string form kept for the dashboard's "Run Now" button and old cron URLs.
  const q = req.nextUrl.searchParams.get("secret") || "";
  return q.length > 0 && safeEqual(q, expected);
}
