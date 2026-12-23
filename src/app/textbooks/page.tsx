import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { getTextbooksHubData } from "@/lib/textbooks";
import { TextbooksHub } from "@/components/textbooks/TextbooksHub";
import { TextbookLoadingSkeleton } from "@/components/textbooks/TextbookLoadingSkeleton";

export const metadata: Metadata = {
  title: "Class-Wise English Textbooks & Test Papers | Lexicon",
  description:
    "Browse every class's English textbook chapters with bilingual English + Bengali translations, interactive activities, writings, and class test papers fetched live from MongoDB.",
};

async function TextbooksHubContent() {
  await connection();
  const data = await getTextbooksHubData();
  return <TextbooksHub data={data} />;
}

export default function TextbooksPage() {
  return (
    <Suspense
      fallback={
        <TextbookLoadingSkeleton
          cards={6}
          title="Fetching class textbooks from MongoDB..."
        />
      }
    >
      <TextbooksHubContent />
    </Suspense>
  );
}
