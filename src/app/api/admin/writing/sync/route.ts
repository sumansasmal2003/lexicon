import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { syncLocalWritingToMongo } from "@/lib/writing-db";
import type { WritingSyncMode } from "@/lib/writing-types";

export const maxDuration = 60;

const VALID_MODES = new Set<WritingSyncMode>(["missing", "changed", "overwrite"]);

export async function POST(req: Request) {
  const authError = requireAdmin(req);
  if (authError) return authError;

  let mode: WritingSyncMode = "missing";
  try {
    const body = (await req.json()) as { mode?: string };
    if (body?.mode && VALID_MODES.has(body.mode as WritingSyncMode)) {
      mode = body.mode as WritingSyncMode;
    }
  } catch {
    // Default safely to "missing" if body is omitted
  }

  const result = await syncLocalWritingToMongo(mode);
  if (!result.ok) {
    return NextResponse.json(result, {
      status: result.connected ? 500 : 503,
    });
  }
  return NextResponse.json(result);
}
