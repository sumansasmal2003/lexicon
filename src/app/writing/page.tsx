import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { getWritingHubFromDb } from "@/lib/writing-db";
import { WritingHub } from "@/components/writing/WritingHub";
import { TextbookLoadingSkeleton } from "@/components/textbooks/TextbookLoadingSkeleton";

export const metadata: Metadata = {
  title: "Writing Skills Studio (16 Formats & 96 Full Models)",
  description:
    "Complete bilingual English writing curriculum covering Paragraphs, Essays, Précis, Process, Formal/Informal Letters, Emails, Resumes, Notices, Reports, Biographies, Articles, Speeches, Stories, Dialogues, Diaries, and Data Interpretation.",
};

async function WritingHubContent() {
  await connection();
  const data = await getWritingHubFromDb();
  return (
    <WritingHub
      categories={data.categories}
      guides={data.guides}
      totalModels={data.totalModels}
      source={data.source}
    />
  );
}

export default function WritingPage() {
  return (
    <Suspense
      fallback={
        <TextbookLoadingSkeleton
          cards={6}
          title="Loading writing formats from database..."
        />
      }
    >
      <WritingHubContent />
    </Suspense>
  );
}
