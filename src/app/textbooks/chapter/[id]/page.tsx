import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { getChapterDetail } from "@/lib/textbooks";
import { TextbookChapterReader } from "@/components/textbooks/TextbookChapterReader";
import { TextbookLoadingSkeleton } from "@/components/textbooks/TextbookLoadingSkeleton";
import "../chapter-print.css";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  await connection();
  const { id } = await params;
  try {
    const data = await getChapterDetail(id);
    if (data.connected && data.chapter) {
      const ch = data.chapter;
      const authorSuffix = ch.author ? ` by ${ch.author}` : "";
      const title = `Class ${ch.classLevel}: ${ch.title}`;
      const description = `Read ${ch.title}${authorSuffix} (Class ${ch.classLevel}) with bilingual English + Bengali translations, solved activities, and AI tutor.`;
      return {
        title,
        description,
        openGraph: { title: `${title} | Lexicon`, description, type: "article" },
      };
    }
  } catch {
    // Fallback cleanly when DB is unreachable during metadata generation
  }
  return {
    title: "English Textbook Chapter",
    description:
      "Read bilingual English + Bengali textbook units, interactive activities, and writing models.",
  };
}

async function TextbookChapterContent({ params }: Props) {
  await connection();
  const { id } = await params;
  const data = await getChapterDetail(id);

  if (!data.connected) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-12">
        <div className="rounded-2xl border border-amber-500/40 bg-amber-500/[0.08] p-6 text-sm text-ink">
          <h1 className="text-lg font-bold">Database Unavailable</h1>
          <p className="mt-2 text-xs text-ink-body">{data.error}</p>
        </div>
      </main>
    );
  }

  if (!data.chapter) {
    notFound();
  }

  return (
    <TextbookChapterReader
      chapter={data.chapter}
      classChapters={data.classChapters}
      prevChapter={data.prevChapter}
      nextChapter={data.nextChapter}
    />
  );
}

export default function TextbookChapterPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <TextbookLoadingSkeleton
          cards={3}
          title="Loading bilingual chapter units & activities..."
        />
      }
    >
      <TextbookChapterContent params={params} />
    </Suspense>
  );
}
