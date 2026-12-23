import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { getGrammarCheatSheetFromDb } from "@/lib/grammar-db";
import { CheatSheetVault } from "@/components/CheatSheetVault";
import { TextbookLoadingSkeleton } from "@/components/textbooks/TextbookLoadingSkeleton";
import "./cheatsheet-print.css";

export const metadata: Metadata = {
  title: "Master Formula & Common-Mistakes Cheat Sheet",
  description:
    "Rapid pre-exam revision vault aggregating every grammar formula, Avoid vs. Correct comparison, and exam trap audit across all 60 bilingual chapters.",
};

async function CheatSheetContent() {
  await connection();
  const data = await getGrammarCheatSheetFromDb();
  return <CheatSheetVault data={data} />;
}

export default function CheatSheetPage() {
  return (
    <Suspense
      fallback={
        <TextbookLoadingSkeleton
          cards={6}
          title="Compiling formulas & exam traps..."
        />
      }
    >
      <CheatSheetContent />
    </Suspense>
  );
}
