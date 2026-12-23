import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { checkRateLimit, rateLimitResponse } from "../rate-limit";

describe("In-Memory Sliding-Window Rate Limiter", () => {
  it("enforces request caps per IP and returns 429 with Retry-After", () => {
    const bucket = `test-bucket-${Math.random().toString(36).slice(2)}`;
    const reqA = new Request("http://localhost/api/test", {
      headers: { "x-forwarded-for": "203.0.113.10" },
    });
    const reqB = new Request("http://localhost/api/test", {
      headers: { "x-forwarded-for": "203.0.113.11" },
    });

    const r1 = checkRateLimit(reqA, bucket, 2, 60_000);
    assert.equal(r1.allowed, true);
    assert.equal(r1.remaining, 1);

    const r2 = checkRateLimit(reqA, bucket, 2, 60_000);
    assert.equal(r2.allowed, true);
    assert.equal(r2.remaining, 0);

    const r3 = checkRateLimit(reqA, bucket, 2, 60_000);
    assert.equal(r3.allowed, false);
    assert.ok(r3.retryAfterSec >= 1);

    const resp = rateLimitResponse(r3);
    assert.equal(resp.status, 429);
    assert.ok(Number(resp.headers.get("Retry-After")) >= 1);

    // Different IP remains unaffected
    const rB = checkRateLimit(reqB, bucket, 2, 60_000);
    assert.equal(rB.allowed, true);
  });
});
