import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { getGrammarExamBankFromDb } from "@/lib/grammar-db";
import { MistakeNotebook } from "@/components/MistakeNotebook";
import { TextbookLoadingSkeleton } from "@/components/textbooks/TextbookLoadingSkeleton";

export const metadata: Metadata = {
  title: "Mistake Notebook — Active Recall Review",
  description:
    "Automatically captured missed questions from all 60 chapters and timed mock tests for focused spaced active recall.",
};

async function MistakesContent() {
  await connection();
  const bank = await getGrammarExamBankFromDb();
  return <MistakeNotebook bank={bank} />;
}

export default function MistakesPage() {
  return (
    <Suspense
      fallback={
        <TextbookLoadingSkeleton
          cards={3}
          title="Loading Mistake Notebook..."
        />
      }
    >
      <MistakesContent />
    </Suspense>
  );
}
