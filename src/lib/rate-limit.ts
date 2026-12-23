import { NextResponse } from "next/server";

interface BucketEntry {
  timestamps: number[];
}

export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  retryAfterSec: number;
}

declare global {
  var _lexiconRateLimitStore: Map<string, BucketEntry> | undefined;
  var _lexiconRateLimitLastPrune: number | undefined;
}

const store =
  globalThis._lexiconRateLimitStore ??
  (globalThis._lexiconRateLimitStore = new Map<string, BucketEntry>());

const PRUNE_INTERVAL_MS = 60_000;
const MAX_STORE_KEYS = 5_000;

function getClientIp(req: Request): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) {
    const first = xff.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "local";
}

function pruneIfNeeded(now: number, maxAgeMs: number) {
  const lastPrune = globalThis._lexiconRateLimitLastPrune ?? 0;
  if (now - lastPrune < PRUNE_INTERVAL_MS && store.size < MAX_STORE_KEYS) {
    return;
  }
  globalThis._lexiconRateLimitLastPrune = now;
  const cutoff = now - maxAgeMs;
  for (const [k, entry] of store.entries()) {
    const fresh = entry.timestamps.filter((t) => t > cutoff);
    if (fresh.length === 0) {
      store.delete(k);
    } else {
      entry.timestamps = fresh;
    }
  }
  // Safety cap if under heavy distributed spray
  if (store.size > MAX_STORE_KEYS) {
    const dropCount = store.size - MAX_STORE_KEYS;
    let dropped = 0;
    for (const k of store.keys()) {
      store.delete(k);
      if (++dropped >= dropCount) break;
    }
  }
}

/**
 * Sliding-window per-IP rate limiter for AI and compute-heavy API routes.
 * Note: In multi-region serverless deployments this limits per warm instance;
 * swap in Redis/Upstash if strict global enforcement is needed.
 */
export function checkRateLimit(
  req: Request,
  bucket: string,
  limit: number,
  windowMs: number
): RateLimitResult {
  const now = Date.now();
  pruneIfNeeded(now, Math.max(windowMs, 10 * 60_000));

  const key = `${bucket}:${getClientIp(req)}`;
  const cutoff = now - windowMs;
  const existing = store.get(key);
  const recent = existing ? existing.timestamps.filter((t) => t > cutoff) : [];

  if (recent.length >= limit) {
    const oldest = recent[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    store.set(key, { timestamps: recent });
    return { allowed: false, limit, remaining: 0, retryAfterSec };
  }

  recent.push(now);
  store.set(key, { timestamps: recent });
  return {
    allowed: true,
    limit,
    remaining: Math.max(0, limit - recent.length),
    retryAfterSec: 0,
  };
}

export function rateLimitResponse(result: RateLimitResult): NextResponse {
  return NextResponse.json(
    {
      ok: false,
      error: `Too many requests. Please wait ${result.retryAfterSec}s before trying again.`,
    },
    {
      status: 429,
      headers: {
        "Retry-After": String(result.retryAfterSec),
        "X-RateLimit-Limit": String(result.limit),
        "X-RateLimit-Remaining": "0",
      },
    }
  );
}
