import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { getWritingHubFromDb, getWritingGuideFromDb } from "@/lib/writing-db";
import type { WritingGuide } from "@/writing/types";
import { WritingBookDocument } from "@/components/writing/WritingBookDocument";
import { TextbookLoadingSkeleton } from "@/components/textbooks/TextbookLoadingSkeleton";
import "../writing-print.css";

export const metadata: Metadata = {
  title: "Writing Skills Book (Printable PDF Compendium)",
  description:
    "Printable A4 PDF edition of Lexicon's 16 English writing formats, blueprints, procedures, and full model pieces.",
};

interface Props {
  searchParams: Promise<{
    category?: string;
    slug?: string;
    lang?: string;
    models?: string;
    autoprint?: string;
  }>;
}

async function WritingBookContent({ searchParams }: Props) {
  await connection();
  const params = await searchParams;
  const hub = await getWritingHubFromDb();

  const targetSummaries = hub.guides.filter((g) => {
    if (params.slug) return g.slug === params.slug;
    if (params.category) return g.category === params.category;
    return true;
  });

  const fullResults = await Promise.all(
    targetSummaries.map((s) => getWritingGuideFromDb(s.slug))
  );
  const fullGuides = fullResults
    .map((r) => r.guide)
    .filter((g): g is WritingGuide => Boolean(g));

  const initialLang: "bilingual" | "en" =
    params.lang === "en" ? "en" : "bilingual";
  const initialModelsMode: "all" | "first" =
    params.models === "first" ? "first" : "all";

  return (
    <WritingBookDocument
      categories={hub.categories}
      guides={fullGuides}
      initialLang={initialLang}
      initialModelsMode={initialModelsMode}
      autoPrint={params.autoprint === "1"}
    />
  );
}

export default function WritingBookPage({ searchParams }: Props) {
  return (
    <Suspense
      fallback={
        <TextbookLoadingSkeleton
          cards={4}
          title="Compiling Writing Compendium PDF..."
        />
      }
    >
      <WritingBookContent searchParams={searchParams} />
    </Suspense>
  );
}
