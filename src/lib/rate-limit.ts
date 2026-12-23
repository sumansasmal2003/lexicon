import { NextResponse } from "next/server";

interface BucketEntry {
  timestamps: number[];
}

export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  retryAfterSec: number;
  backend?: "upstash-redis" | "in-memory";
}

export interface RateLimitBackendStatus {
  backend: "upstash-redis" | "in-memory";
  configured: boolean;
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

export function getRateLimitBackendStatus(): RateLimitBackendStatus {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  const configured = Boolean(url && token);
  return {
    backend: configured ? "upstash-redis" : "in-memory",
    configured,
  };
}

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
 * Synchronous in-memory sliding-window per-IP rate limiter.
 * Used locally and as automatic fallback when Upstash Redis is not configured.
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
    const retryAfterSec = Math.max(
      1,
      Math.ceil((oldest + windowMs - now) / 1000)
    );
    store.set(key, { timestamps: recent });
    return {
      allowed: false,
      limit,
      remaining: 0,
      retryAfterSec,
      backend: "in-memory",
    };
  }

  recent.push(now);
  store.set(key, { timestamps: recent });
  return {
    allowed: true,
    limit,
    remaining: Math.max(0, limit - recent.length),
    retryAfterSec: 0,
    backend: "in-memory",
  };
}

/**
 * Distributed per-IP rate limiter backed by Upstash Redis REST API
 * (`UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN`), with automatic
 * fallback to the in-memory sliding window when Upstash is unset or unreachable.
 */
export async function checkRateLimitAsync(
  req: Request,
  bucket: string,
  limit: number,
  windowMs: number
): Promise<RateLimitResult> {
  const restUrl = process.env.UPSTASH_REDIS_REST_URL?.trim().replace(/\/+$/, "");
  const restToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  if (!restUrl || !restToken) {
    return checkRateLimit(req, bucket, limit, windowMs);
  }

  const windowSlot = Math.floor(Date.now() / Math.max(1000, windowMs));
  const redisKey = `lexicon:rl:${bucket}:${getClientIp(req)}:${windowSlot}`;
  const ttlSec = Math.max(2, Math.ceil(windowMs / 1000) + 2);

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1500);
    const res = await fetch(`${restUrl}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${restToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", redisKey],
        ["EXPIRE", redisKey, ttlSec, "NX"],
        ["TTL", redisKey],
      ]),
      signal: controller.signal,
      cache: "no-store",
    });
    clearTimeout(timer);

    if (!res.ok) {
      return checkRateLimit(req, bucket, limit, windowMs);
    }

    const data = (await res.json()) as { result?: number | string }[];
    const count = Number(data?.[0]?.result ?? 0);
    const ttl = Math.max(1, Number(data?.[2]?.result ?? ttlSec));

    if (!Number.isFinite(count) || count <= 0) {
      return checkRateLimit(req, bucket, limit, windowMs);
    }

    if (count > limit) {
      return {
        allowed: false,
        limit,
        remaining: 0,
        retryAfterSec: ttl,
        backend: "upstash-redis",
      };
    }

    return {
      allowed: true,
      limit,
      remaining: Math.max(0, limit - count),
      retryAfterSec: 0,
      backend: "upstash-redis",
    };
  } catch {
    return checkRateLimit(req, bucket, limit, windowMs);
  }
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
