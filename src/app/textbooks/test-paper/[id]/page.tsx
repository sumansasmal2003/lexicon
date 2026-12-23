import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { getTestPaperDetail } from "@/lib/textbooks";
import { TestPaperView } from "@/components/textbooks/TestPaperView";
import { TextbookLoadingSkeleton } from "@/components/textbooks/TextbookLoadingSkeleton";

export const metadata: Metadata = {
  title: "Class English Test Paper | Lexicon",
  description:
    "View and print class-wise English question papers with toggleable answer keys.",
};

interface Props {
  params: Promise<{ id: string }>;
}

async function TestPaperContent({ params }: Props) {
  await connection();
  const { id } = await params;
  const data = await getTestPaperDetail(id);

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

  if (!data.paper) {
    notFound();
  }

  return <TestPaperView paper={data.paper} />;
}

export default function TestPaperPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <TextbookLoadingSkeleton cards={3} title="Loading question paper..." />
      }
    >
      <TestPaperContent params={params} />
    </Suspense>
  );
}
