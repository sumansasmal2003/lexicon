import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { getTextbooksHubData } from "@/lib/textbooks";
import { isAiConfigured } from "@/lib/ai";
import { QuestionPaperCreator } from "@/components/textbooks/QuestionPaperCreator";
import { TextbookLoadingSkeleton } from "@/components/textbooks/TextbookLoadingSkeleton";
import "./paper-print.css";

export const metadata: Metadata = {
  title: "AI English Question Paper Creator (Gemini AI + MongoDB) | Lexicon",
  description:
    "Create complete 70-mark class-wise English examination papers powered by Gemini AI and your MongoDB textbook chapters, grammar topics, and writing bank.",
};

async function CreatePaperContent() {
  await connection();
  const hub = await getTextbooksHubData();
  const aiReady = isAiConfigured();

  return (
    <QuestionPaperCreator
      classes={hub.classes}
      mongoConnected={hub.connected}
      mongoError={hub.error}
      aiConfigured={aiReady}
    />
  );
}

export default function CreatePaperPage() {
  return (
    <Suspense
      fallback={
        <TextbookLoadingSkeleton
          cards={4}
          title="Loading classes and AI paper builder..."
        />
      }
    >
      <CreatePaperContent />
    </Suspense>
  );
}
