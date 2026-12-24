import type { Metadata } from "next";
import { SentenceCheckerStudio } from "@/components/SentenceCheckerStudio";

export const metadata: Metadata = {
  title: "AI Sentence Analyzer & Grammar Checker",
  description:
    "Paste any English sentence or paragraph to get inline word-level corrections, tense & clause breakdowns, Bengali explanations, and direct links to Lexicon grammar chapters.",
};

export default function CheckerPage() {
  return <SentenceCheckerStudio />;
}
