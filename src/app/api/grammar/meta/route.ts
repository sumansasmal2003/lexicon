import { NextResponse, connection } from "next/server";
import { getGrammarStagesFromDb } from "@/lib/grammar-db";

export async function GET() {
  await connection();
  try {
    const result = await getGrammarStagesFromDb();
    return NextResponse.json({
      ok: true,
      source: result.source,
      stages: result.stages,
      totalLessons: result.totalLessons,
      ...(result.error ? { warning: result.error } : {}),
    });
  } catch (err) {
    console.error("[GET /api/grammar/meta]", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error ? err.message : "Failed to load grammar index.",
      },
      { status: 500 }
    );
  }
}
