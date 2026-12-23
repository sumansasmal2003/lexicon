import { NextResponse, connection } from "next/server";
import { searchGrammarFromDb } from "@/lib/grammar-db";
import type { SearchFilterTab } from "@/curriculum/search-index";

const VALID_TABS = new Set<SearchFilterTab>([
  "all",
  "lesson",
  "section",
  "formula",
  "term",
]);

export async function GET(req: Request) {
  await connection();
  const url = new URL(req.url);
  const q = (url.searchParams.get("q") ?? "").slice(0, 120);
  const rawTab = (url.searchParams.get("tab") ?? "all") as SearchFilterTab;
  const tab: SearchFilterTab = VALID_TABS.has(rawTab) ? rawTab : "all";
  const limitParam = Number(url.searchParams.get("limit") ?? 30);
  const limit = Number.isFinite(limitParam)
    ? Math.max(1, Math.min(60, Math.floor(limitParam)))
    : 30;

  try {

    const data = await searchGrammarFromDb(q, tab, limit);
    return NextResponse.json({
      ok: true,
      source: data.source,
      stats: data.stats,
      results: data.results,
      counts: data.counts,
    });
  } catch (err) {
    console.error("[GET /api/grammar/search]", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error ? err.message : "Failed to search grammar.",
      },
      { status: 500 }
    );
  }
}
