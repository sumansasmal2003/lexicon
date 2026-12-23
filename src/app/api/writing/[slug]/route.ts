import { NextResponse } from "next/server";
import { getWritingGuideFromDb } from "@/lib/writing-db";

export async function GET(
  _req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    const result = await getWritingGuideFromDb(slug);

    if (!result.guide) {
      return NextResponse.json(
        { ok: false, error: `Writing guide "${slug}" not found.` },
        { status: 404 }
      );
    }

    return NextResponse.json({
      ok: true,
      source: result.source,
      guide: result.guide,
      category: result.category,
      prev: result.prev,
      next: result.next,
    });
  } catch (err) {
    console.error("[GET /api/writing/[slug]]", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error ? err.message : "Failed to load writing guide.",
      },
      { status: 500 }
    );
  }
}
