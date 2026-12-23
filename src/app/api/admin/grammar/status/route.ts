import { NextResponse, connection } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { getGrammarStatusFromDb } from "@/lib/grammar-db";

export async function GET(req: Request) {
  await connection();
  const authError = requireAdmin(req);
  if (authError) return authError;

  try {
    const status = await getGrammarStatusFromDb();
    return NextResponse.json({ ok: true, status });
  } catch (err) {
    console.error("[GET /api/admin/grammar/status]", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error
            ? err.message
            : "Failed to check grammar database status.",
      },
      { status: 500 }
    );
  }
}
