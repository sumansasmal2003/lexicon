import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { ALL_WRITING_GUIDES } from "@/writing/registry";
import { getWritingGuideFromDb } from "@/lib/writing-db";
import { WritingGuideReader } from "@/components/writing/WritingGuideReader";
import { TextbookLoadingSkeleton } from "@/components/textbooks/TextbookLoadingSkeleton";
import "../writing-print.css";

export function generateStaticParams() {
  return ALL_WRITING_GUIDES.map((guide) => ({
    slug: guide.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  await connection();
  const { slug } = await params;
  const { guide } = await getWritingGuideFromDb(slug);
  if (!guide) {
    return {
      title: "Writing Guide Not Found",
      description: "This English writing guide could not be found.",
    };
  }
  const title = `W${guide.number}: ${guide.title.en} — Format, Procedure & Models`;
  const description = `${guide.subtitle.en} — ${guide.title.bn}`.slice(0, 160);
  return {
    title,
    description,
    openGraph: {
      title: `${title} | Lexicon`,
      description,
      type: "article",
    },
    keywords: [guide.title.en, guide.title.bn, guide.cefr, ...guide.examTags],
  };
}

async function WritingGuideContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await connection();
  const { slug } = await params;
  const { guide, category, prev, next } = await getWritingGuideFromDb(slug);
  if (!guide || !category) notFound();

  return (
    <WritingGuideReader
      guide={guide}
      category={category}
      prev={prev}
      next={next}
    />
  );
}

export default function WritingGuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <TextbookLoadingSkeleton
          cards={4}
          title="Loading writing blueprint & model pieces..."
        />
      }
    >
      <WritingGuideContent params={params} />
    </Suspense>
  );
}
