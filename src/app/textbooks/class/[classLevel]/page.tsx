import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { getClassBundle } from "@/lib/textbooks";
import { ClassChaptersView } from "@/components/textbooks/ClassChaptersView";
import { TextbookLoadingSkeleton } from "@/components/textbooks/TextbookLoadingSkeleton";

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  await connection();
  const { classLevel } = await params;
  const lvl = Number(classLevel);
  if (!Number.isInteger(lvl) || lvl < 1 || lvl > 12) {
    return { title: "Class Textbook Not Found" };
  }
  const title = `Class ${lvl} English Textbook & Test Papers`;
  const description = `Read Class ${lvl} English textbook units with bilingual English + Bengali translations, solved activities, writings, and printable question papers.`;
  return {
    title,
    description,
    openGraph: { title: `${title} | Lexicon`, description, type: "website" },
  };
}


interface Props {
  params: Promise<{ classLevel: string }>;
}

async function ClassTextbooksContent({ params }: Props) {
  await connection();
  const { classLevel } = await params;
  const lvl = Number(classLevel);
  if (!Number.isInteger(lvl) || lvl < 1 || lvl > 12) {
    notFound();
  }

  const bundle = await getClassBundle(lvl);
  if (!bundle.connected) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-12">
        <div className="rounded-2xl border border-amber-500/40 bg-amber-500/[0.08] p-6 text-sm text-ink">
          <h1 className="text-lg font-bold">Database Unavailable</h1>
          <p className="mt-2 text-xs text-ink-body">{bundle.error}</p>
        </div>
      </main>
    );
  }

  return (
    <ClassChaptersView
      classLevel={lvl}
      coverImage={bundle.classInfo?.coverImage}
      chapters={bundle.chapters}
      testPapers={bundle.testPapers}
    />
  );
}

export default function ClassTextbooksPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <TextbookLoadingSkeleton
          cards={6}
          title="Loading chapters and test papers..."
        />
      }
    >
      <ClassTextbooksContent params={params} />
    </Suspense>
  );
}
