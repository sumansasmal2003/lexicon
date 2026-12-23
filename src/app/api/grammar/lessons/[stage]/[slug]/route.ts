import { NextResponse } from "next/server";
import { getGrammarLessonFromDb } from "@/lib/grammar-db";

export async function GET(
  _req: Request,
  context: { params: Promise<{ stage: string; slug: string }> }
) {
  try {
    const { stage, slug } = await context.params;
    const result = await getGrammarLessonFromDb(stage, slug);

    if (!result.lesson) {
      return NextResponse.json(
        { ok: false, error: `Lesson "${stage}/${slug}" not found.` },
        { status: 404 }
      );
    }

    return NextResponse.json({
      ok: true,
      source: result.source,
      lesson: result.lesson,
      meta: result.meta,
      stageInfo: result.stageInfo,
      prev: result.prev,
      next: result.next,
    });
  } catch (err) {
    console.error("[GET /api/grammar/lessons]", err);
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "Failed to load lesson.",
      },
      { status: 500 }
    );
  }
}
