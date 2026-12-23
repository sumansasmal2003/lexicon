import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import {
  Plus_Jakarta_Sans,
  Source_Serif_4,
  Noto_Sans_Bengali,
} from "next/font/google";
import { getGrammarBookDataFromDb } from "@/lib/grammar-db";
import type { BookLanguage } from "@/curriculum/book-utils";
import { GrammarBookDocument } from "@/components/book/GrammarBookDocument";
import { TextbookLoadingSkeleton } from "@/components/textbooks/TextbookLoadingSkeleton";
import "./book-print.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const notoBengali = Noto_Sans_Bengali({
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bengali",
  display: "swap",
});

interface BookPageProps {
  searchParams: Promise<{
    lang?: string;
    drills?: string;
    answers?: string;
    autoprint?: string;
    stage?: string;
    chapter?: string;
    cover?: string;
  }>;
}

export async function generateMetadata({
  searchParams,
}: BookPageProps): Promise<Metadata> {
  const params = await searchParams;
  const bookData = await getGrammarBookDataFromDb({
    stage: params.stage,
    chapter: params.chapter,
  });

  if (bookData.scope === "chapter") {
    return {
      title: `${bookData.scopeTitle.en} — PDF Edition`,
      description: `Printable vector PDF of ${bookData.scopeTitle.en} with bilingual explanations and drills.`,
    };
  }

  if (bookData.scope === "stage") {
    return {
      title: `${bookData.scopeTitle.en} (${bookData.totalChapters} Chapters) — PDF Edition`,
      description: `Printable vector PDF for ${bookData.scopeTitle.en} across ${bookData.totalChapters} chapters.`,
    };
  }

  return {
    title: "Complete English Grammar Book (PDF Edition)",
    description:
      "Full printable and vector PDF edition of all 7 stages and 60 English grammar chapters with bilingual notes and practice drills.",
  };
}

async function BookContent({ searchParams }: BookPageProps) {
  await connection();
  const params = await searchParams;
  const bookData = await getGrammarBookDataFromDb({
    stage: params.stage,
    chapter: params.chapter,
  });

  const initialLang: BookLanguage = params.lang === "en" ? "en" : "bilingual";
  const initialIncludeDrills = params.drills !== "0";
  const initialIncludeAnswers = params.answers !== "0";
  const autoPrint = params.autoprint === "1";
  const initialIncludeCover =
    bookData.scope === "chapter" ? params.cover === "1" : params.cover !== "0";

  return (
    <main
      className={`${jakarta.variable} ${sourceSerif.variable} ${notoBengali.variable}`}
    >
      <GrammarBookDocument
        stages={bookData.stages}
        totalChapters={bookData.totalChapters}
        totalSections={bookData.totalSections}
        totalDrills={bookData.totalDrills}
        scope={bookData.scope}
        scopeTitle={bookData.scopeTitle}
        scopeSubtitle={bookData.scopeSubtitle}
        initialLang={initialLang}
        initialIncludeDrills={initialIncludeDrills}
        initialIncludeAnswers={initialIncludeAnswers}
        initialIncludeCover={initialIncludeCover}
        autoPrint={autoPrint}
      />
    </main>
  );
}

export default function BookPage({ searchParams }: BookPageProps) {
  return (
    <Suspense
      fallback={
        <TextbookLoadingSkeleton
          cards={3}
          title="Preparing printable grammar book from database..."
        />
      }
    >
      <BookContent searchParams={searchParams} />
    </Suspense>
  );
}
