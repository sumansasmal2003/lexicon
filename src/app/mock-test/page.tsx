import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { getGrammarExamBankFromDb } from "@/lib/grammar-db";
import { MockTestSimulator } from "@/components/MockTestSimulator";
import { TextbookLoadingSkeleton } from "@/components/textbooks/TextbookLoadingSkeleton";

export const metadata: Metadata = {
  title: "Timed English Grammar Mock Test Simulator",
  description:
    "CBT-style timed English grammar exams across all bilingual chapters with negative marking, question palette, and stage-by-stage analytics.",
};

async function MockTestContent() {
  await connection();
  const bank = await getGrammarExamBankFromDb();
  return <MockTestSimulator bank={bank} />;
}

export default function MockTestPage() {
  return (
    <Suspense
      fallback={
        <TextbookLoadingSkeleton
          cards={3}
          title="Loading grammar mock test bank..."
        />
      }
    >
      <MockTestContent />
    </Suspense>
  );
}
