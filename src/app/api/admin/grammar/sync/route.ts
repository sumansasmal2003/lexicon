import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { syncLocalGrammarToMongo } from "@/lib/grammar-db";
import type { GrammarSyncMode } from "@/lib/grammar-types";

export const maxDuration = 60;

const VALID_MODES = new Set<GrammarSyncMode>(["missing", "changed", "overwrite"]);

export async function POST(req: Request) {
  const authError = requireAdmin(req);
  if (authError) return authError;

  let mode: GrammarSyncMode = "missing";
  try {
    const body = (await req.json()) as { mode?: string };
    if (body?.mode && VALID_MODES.has(body.mode as GrammarSyncMode)) {
      mode = body.mode as GrammarSyncMode;
    }
  } catch {
    // Default safely to "missing" if body is omitted
  }

  const result = await syncLocalGrammarToMongo(mode);
  if (!result.ok) {
    return NextResponse.json(result, {
      status: result.connected ? 500 : 503,
    });
  }
  return NextResponse.json(result);
}
