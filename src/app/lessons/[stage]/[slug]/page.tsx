import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { Sidebar } from "@/components/Sidebar";
import { TableOfContents } from "@/components/TableOfContents";
import { LessonReader } from "@/components/LessonReader";
import {
  ReaderLayoutProvider,
  LessonWorkspaceShell,
} from "@/components/ReaderLayoutProvider";
import { getAllLessonsFlat } from "@/curriculum/meta";
import { getGrammarLessonFromDb } from "@/lib/grammar-db";

export function generateStaticParams() {
  return getAllLessonsFlat().map((item) => ({
    stage: item.stage,
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ stage: string; slug: string }>;
}): Promise<Metadata> {
  await connection();
  const { stage, slug } = await params;
  const { lesson, stageInfo } = await getGrammarLessonFromDb(stage, slug);

  if (!lesson) {
    return {
      title: "Lesson Not Found",
      description: "This English grammar chapter could not be found.",
    };
  }

  const title = `Ch. ${lesson.number}: ${lesson.title.en} (${lesson.cefr})`;
  const description = `${lesson.subtitle.en} — ${lesson.title.bn}`.slice(0, 160);

  return {
    title,
    description,
    openGraph: {
      title: `${title} | Lexicon`,
      description,
      type: "article",
    },
    keywords: [
      lesson.title.en,
      lesson.title.bn,
      lesson.cefr,
      stageInfo?.title.en ?? stage,
      "English Grammar",
      "Bengali",
    ],
  };
}

function LessonLoadingSkeleton() {
  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      <div className="studio-bento rounded-2xl p-6 sm:p-8">
        <div className="studio-shimmer h-5 w-40 rounded-md" />
        <div className="studio-shimmer mt-4 h-9 w-3/4 rounded-xl" />
        <div className="studio-shimmer mt-3 h-4 w-full rounded-md" />
        <div className="studio-shimmer mt-2 h-4 w-2/3 rounded-md" />
      </div>
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="studio-bento space-y-3 rounded-2xl p-6">
          <div className="studio-shimmer h-6 w-1/2 rounded-lg" />
          <div className="studio-shimmer h-4 w-full rounded-md" />
          <div className="studio-shimmer h-4 w-5/6 rounded-md" />
          <div className="studio-shimmer h-20 w-full rounded-xl" />
        </div>
      ))}
    </div>
  );
}

async function LessonPageContent({
  params,
}: {
  params: Promise<{ stage: string; slug: string }>;
}) {
  await connection();
  const { stage, slug } = await params;
  const { lesson, meta, stageInfo, prev, next } = await getGrammarLessonFromDb(
    stage,
    slug
  );

  return (
    <LessonWorkspaceShell
      leftSidebar={<Sidebar />}
      rightSidebar={
        lesson ? (
          <TableOfContents
            sections={lesson.sections.map(({ id, heading }) => ({
              id,
              heading,
            }))}
            hasDrill={lesson.drill.length > 0}
          />
        ) : undefined
      }
    >
      <LessonReader
        stageSlug={stage}
        stageNumber={stageInfo?.number ?? "00"}
        stageTitle={stageInfo?.title ?? { en: stage, bn: stage }}
        slug={slug}
        lesson={lesson}
        meta={meta}
        prev={prev}
        next={next}
      />
    </LessonWorkspaceShell>
  );
}

export default function LessonPage({
  params,
}: {
  params: Promise<{ stage: string; slug: string }>;
}) {
  return (
    <ReaderLayoutProvider>
      <Suspense
        fallback={
          <LessonWorkspaceShell leftSidebar={<Sidebar />}>
            <LessonLoadingSkeleton />
          </LessonWorkspaceShell>
        }
      >
        <LessonPageContent params={params} />
      </Suspense>
    </ReaderLayoutProvider>
  );
}
