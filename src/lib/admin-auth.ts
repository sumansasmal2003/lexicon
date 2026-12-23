import { createHash, timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";

function getConfiguredSecret(): string {
  return process.env.ADMIN_SECRET?.trim() || "";
}

function safeEqual(a: string, b: string): boolean {
  const hashA = createHash("sha256").update(a, "utf8").digest();
  const hashB = createHash("sha256").update(b, "utf8").digest();
  return timingSafeEqual(hashA, hashB);
}

/**
 * Returns true when the admin panel should require a passcode gate:
 * - Always true when ADMIN_SECRET is set.
 * - Also true in production so deployments fail closed instead of exposing write routes.
 */
export function isAdminProtected(): boolean {
  return Boolean(getConfiguredSecret()) || process.env.NODE_ENV === "production";
}

export function isAdminEnvMissingInProd(): boolean {
  return process.env.NODE_ENV === "production" && !getConfiguredSecret();
}

function extractProvidedSecret(req: Request): string {
  const headerVal = req.headers.get("x-admin-secret")?.trim();
  if (headerVal) return headerVal;

  const authHeader = req.headers.get("authorization")?.trim() ?? "";
  if (authHeader.toLowerCase().startsWith("bearer ")) {
    return authHeader.slice(7).trim();
  }
  return "";
}

/**
 * Verifies admin access using constant-time SHA-256 comparison.
 * - Local dev (NODE_ENV !== "production") with ADMIN_SECRET unset: allowed for convenience.
 * - Production with ADMIN_SECRET unset: fails closed (returns false).
 */
export function verifyAdminRequest(req: Request): boolean {
  const secret = getConfiguredSecret();
  if (!secret) {
    return process.env.NODE_ENV !== "production";
  }
  const provided = extractProvidedSecret(req);
  if (!provided) return false;
  return safeEqual(provided, secret);
}

/**
 * Helper for route handlers: returns a ready NextResponse error when unauthorized/misconfigured,
 * or null when the caller is authorized.
 */
export function requireAdmin(req: Request): NextResponse | null {
  if (isAdminEnvMissingInProd()) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "ADMIN_SECRET is not configured in the production environment. Add ADMIN_SECRET and redeploy.",
      },
      { status: 503 }
    );
  }
  if (!verifyAdminRequest(req)) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized: Invalid Admin Passcode." },
      { status: 401 }
    );
  }
  return null;
}
