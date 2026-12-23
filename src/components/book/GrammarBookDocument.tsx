"use client";

import React, { useEffect, useState } from "react";
import {
  Printer,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Languages,
  ListChecks,
  KeyRound,
  FileText,
} from "lucide-react";
import Link from "next/link";
import {
  BilingualText,
  BookLanguage,
  BookScope,
  BookStage,
  normalizeText,
  TextLike,
} from "@/curriculum/book-utils";
import { BookWidgetTables } from "./BookWidgetTables";
import { LexiconLogoMark } from "@/components/LexiconLogo";
import {
  calculateLessonReadingTime,
  formatTotalStudyDuration,
} from "@/curriculum/reading-time";

interface GrammarBookDocumentProps {
  stages: BookStage[];
  totalChapters: number;
  totalSections: number;
  totalDrills: number;
  scope?: BookScope;
  scopeTitle?: BilingualText;
  scopeSubtitle?: BilingualText;
  initialLang?: BookLanguage;
  initialIncludeDrills?: boolean;
  initialIncludeAnswers?: boolean;
  initialIncludeCover?: boolean;
  autoPrint?: boolean;
}

const OPTION_LETTERS = ["A", "B", "C", "D", "E", "F"];

export function GrammarBookDocument({
  stages,
  totalChapters,
  totalSections,
  totalDrills,
  scope = "full",
  scopeTitle,
  scopeSubtitle,
  initialLang = "bilingual",
  initialIncludeDrills = true,
  initialIncludeAnswers = true,
  initialIncludeCover = scope !== "chapter",
  autoPrint = false,
}: GrammarBookDocumentProps) {
  const [lang, setLang] = useState<BookLanguage>(initialLang);
  const [includeDrills, setIncludeDrills] = useState(initialIncludeDrills);
  const [includeAnswers, setIncludeAnswers] = useState(initialIncludeAnswers);
  const [includeCover, setIncludeCover] = useState(initialIncludeCover);
  const [fontsReady, setFontsReady] = useState(false);

  const isSingleChapter = scope === "chapter";
  const isSingleStage = scope === "stage";
  const isFullBook = scope === "full";
  const firstLesson = stages[0]?.lessons[0];
  const backHref =
    isSingleChapter && firstLesson
      ? `/lessons/${firstLesson.stage}/${firstLesson.slug}`
      : "/";

  const allIncludedLessons = stages.flatMap((s) => s.lessons);
  const firstCefr = allIncludedLessons[0]?.cefr ?? "Pre-A1";
  const lastCefr =
    allIncludedLessons[allIncludedLessons.length - 1]?.cefr ?? "C2";
  const startLevel = firstCefr.split(/[–-]/)[0]?.trim() || firstCefr;
  const endLevel = lastCefr.split(/[–-]/).pop()?.trim() || lastCefr;
  const coverCefrBadge = isSingleChapter
    ? firstCefr
    : startLevel === endLevel
      ? startLevel
      : `${startLevel} – ${endLevel}`;

  const showBn = lang === "bilingual";
  const readingMode = showBn ? "both" : "en";
  const totalBookMinutes = stages.reduce(
    (sum, s) =>
      sum +
      s.lessons.reduce(
        (lSum, l) =>
          lSum +
          calculateLessonReadingTime(l, {
            mode: readingMode,
            includeDrills,
          }).minutes,
        0
      ),
    0
  );

  useEffect(() => {
    let active = true;
    const waitAndMaybePrint = async () => {
      if (typeof document !== "undefined" && "fonts" in document) {
        await document.fonts.ready;
      }
      if (!active) return;
      setFontsReady(true);

      if (autoPrint) {
        // Short paint buffer so all 60 chapters & Bengali glyphs settle cleanly
        setTimeout(() => {
          window.print();
        }, 450);
      }
    };
    waitAndMaybePrint();
    return () => {
      active = false;
    };
  }, [autoPrint]);

  const handlePrint = () => {
    window.print();
  };

  const renderCell = (cell: TextLike) => {
    const t = normalizeText(cell);
    return (
      <div>
        <div className="text-neutral-900">{t.en}</div>
        {showBn && t.bn && (
          <div className="mt-0.5 text-[11px] leading-relaxed text-neutral-600">
            {t.bn}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="book-root pb-16 print:pb-0">
      {/* Screen-Only Floating Control Bar */}
      <div className="print-hidden sticky top-0 z-50 border-b border-neutral-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            <Link
              href={backHref}
              className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 px-3 py-1.5 text-sm font-medium text-neutral-700 transition hover:bg-neutral-50"
            >
              <ArrowLeft className="h-4 w-4" />
              {isSingleChapter ? "Lesson" : "Back"}
            </Link>
            <div className="hidden sm:block">
              <div className="text-sm font-semibold text-neutral-900">
                {isSingleChapter && firstLesson
                  ? `Chapter ${firstLesson.number} PDF · ~${formatTotalStudyDuration(totalBookMinutes, "en")}`
                  : isSingleStage && stages[0]
                    ? `Stage ${stages[0].stageNumber} PDF (${totalChapters} Chapters · ~${formatTotalStudyDuration(totalBookMinutes, "en")})`
                    : `Full Grammar Book Preview (${totalChapters} Chapters · ~${formatTotalStudyDuration(totalBookMinutes, "en")})`}
              </div>
              <div className="text-xs text-neutral-500">
                Choose &ldquo;Save as PDF&rdquo; in the print dialog for crisp
                vector text &amp; Bengali shaping
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Language Toggle */}
            <button
              type="button"
              onClick={() => setLang(lang === "bilingual" ? "en" : "bilingual")}
              className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-xs font-medium text-neutral-700 transition hover:bg-neutral-100"
            >
              <Languages className="h-3.5 w-3.5 text-neutral-900" />
              {showBn ? "Bilingual (EN + বাংলা)" : "English Only"}
            </button>

            {/* Drills Toggle */}
            <button
              type="button"
              onClick={() => setIncludeDrills((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                includeDrills
                  ? "border-neutral-900 bg-neutral-900 text-white"
                  : "border-neutral-200 bg-white text-neutral-500"
              }`}
            >
              <ListChecks className="h-3.5 w-3.5" />
              Drills {includeDrills ? "On" : "Off"}
            </button>

            {/* Answer Key Toggle */}
            {includeDrills && (
              <button
                type="button"
                onClick={() => setIncludeAnswers((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                  includeAnswers
                    ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                    : "border-neutral-200 bg-white text-neutral-500"
                }`}
              >
                <KeyRound className="h-3.5 w-3.5" />
                Answer Key {includeAnswers ? "On" : "Off"}
              </button>
            )}

            {/* Cover Toggle (handy for single chapters/stages) */}
            <button
              type="button"
              onClick={() => setIncludeCover((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                includeCover
                  ? "border-neutral-300 bg-neutral-100 text-neutral-800"
                  : "border-neutral-200 bg-white text-neutral-500"
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              Cover {includeCover ? "On" : "Off"}
            </button>

            {!isFullBook && (
              <Link
                href={`/book?lang=${lang}&drills=${includeDrills ? "1" : "0"}&answers=${includeAnswers ? "1" : "0"}`}
                className="hidden rounded-lg border border-neutral-200 px-3 py-1.5 text-xs font-medium text-neutral-900 transition hover:bg-neutral-100 md:inline-flex"
              >
                Full 60-Ch Book
              </Link>
            )}

            {/* Print / Save PDF CTA */}
            <button
              type="button"
              disabled={!fontsReady}
              onClick={handlePrint}
              className="inline-flex items-center gap-2 rounded-lg bg-neutral-900 px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-neutral-800 disabled:opacity-60"
            >
              <Printer className="h-3.5 w-3.5" />
              {!fontsReady
                ? "Loading Fonts..."
                : isSingleChapter
                  ? "Save Chapter PDF"
                  : isSingleStage
                    ? `Save Stage ${stages[0]?.stageNumber ?? ""} PDF`
                    : "Save Full Book as PDF"}
            </button>
          </div>
        </div>
      </div>

      {/* Main Book Container */}
      <article className="book-sheet">
        {/* =======================================================
            1. FULL-BLEED EDITORIAL BOOK COVER
           ======================================================= */}
        {includeCover && (
        <section className="book-cover-page relative flex flex-col justify-between bg-[#070707] p-12 text-white sm:p-16">
          {/* Decorative Vertical Accent Spine */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-b from-white via-neutral-400 to-neutral-700" />
          <div className="pointer-events-none absolute inset-6 rounded-sm border border-white/15" />

          <div className="relative z-10 flex items-center justify-between pt-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-widest uppercase text-neutral-200">
              <LexiconLogoMark className="h-4 w-4" />
              Lexicon · Complete Reference Compendium
            </div>
            <span className="text-xs font-medium tracking-widest uppercase text-neutral-400">
              CEFR {coverCefrBadge}
            </span>
          </div>

          <div className="relative z-10 my-auto py-12">
            <LexiconLogoMark className="mb-6 h-12 w-12 text-white" />
            <div className="mb-5 h-1 w-20 bg-white" />
            <h1 className="book-serif text-4xl leading-[1.14] font-bold tracking-tight text-white sm:text-5xl">
              {scopeTitle ? (
                scopeTitle.en
              ) : (
                <>
                  Complete English
                  <br />
                  Grammar Mastery
                </>
              )}
            </h1>
            {showBn && (
              <p className="mt-5 text-xl leading-relaxed font-medium text-neutral-200">
                {scopeTitle?.bn ??
                  "সম্পূর্ণ ইংরেজি ব্যাকরণ — মৌলিক ভিত্তি থেকে C1–C2 উচ্চতর দক্ষতা"}
              </p>
            )}
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-neutral-300">
              {isSingleChapter && firstLesson
                ? firstLesson.subtitle.en
                : isSingleStage && scopeSubtitle?.en
                  ? scopeSubtitle.en
                  : `An exhaustive, structured handbook spanning ${stages.length} progressive stages, ${totalChapters} in-depth chapters, ${totalSections} reference modules, and ${totalDrills} exam-calibrated practice questions with full bilingual explanations.`}
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-3 gap-4 border-t border-white/15 pt-6 text-left">
            <div>
              <div className="text-2xl font-bold text-white">
                {isFullBook ? stages.length : totalSections}
              </div>
              <div className="text-[11px] tracking-wider uppercase text-neutral-400">
                {isFullBook ? "Progressive Stages" : "Reference Sections"}
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">{totalChapters}</div>
              <div className="text-[11px] tracking-wider uppercase text-neutral-400">
                {totalChapters === 1 ? "Focused Chapter" : "Complete Chapters"}
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">{totalDrills}</div>
              <div className="text-[11px] tracking-wider uppercase text-neutral-400">
                Practice Drills
              </div>
            </div>
          </div>
        </section>
        )}

        {/* =======================================================
            2. FRONT MATTER & HOW TO USE THIS BOOK (Full Book Only)
           ======================================================= */}
        {isFullBook && (
        <section className="book-frontmatter px-8 py-12 sm:px-14 print:px-0 print:py-2">
          <div className="border-b border-neutral-200 pb-6">
            <p className="text-xs font-semibold tracking-widest uppercase text-neutral-700">
              Edition Notes &amp; Study Roadmap
            </p>
            <h2 className="book-serif mt-2 text-3xl font-bold text-neutral-900">
              How to Use This Compendium
            </h2>
            {showBn && (
              <p className="mt-1 text-sm text-neutral-600">
                বইটি যেভাবে অনুসরণ করলে সর্বোচ্চ ফল পাবেন
              </p>
            )}
          </div>

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-neutral-700">
            <p>
              This volume is organized sequentially from foundational syntax (A1–A2)
              through intermediate fluency (B1–B2) to executive, academic, and
              competitive-exam precision (C1–C2). Every chapter pairs concise English
              explanations with clear structural formulas, comparison boxes contrasting
              high-frequency errors against correct usage, and diagnostic drills.
            </p>
            {showBn && (
              <p className="text-neutral-600">
                বইটির প্রতিটি অধ্যায় ধাপে ধাপে সাজানো হয়েছে—বর্ণ ও পদপরিচয় থেকে শুরু করে
                Tense, Voice, Narration, Conditionals, Transformation, Punctuation এবং
                C1–C2 উচ্চতর শৈলী পর্যন্ত। প্রতিটি অধ্যায়ের শেষে অনুশীলনী এবং বইয়ের শেষে
                ব্যাখ্যাসহ সম্পূর্ণ উত্তরপত্র সংযুক্ত রয়েছে।
              </p>
            )}
          </div>

          <div className="mt-8 rounded-lg border border-neutral-200 bg-neutral-50 p-5">
            <h3 className="text-xs font-bold tracking-wider uppercase text-neutral-800">
              Curriculum Stage Architecture
            </h3>
            <div className="mt-4 divide-y divide-neutral-200">
              {stages.map((stage) => (
                <div
                  key={stage.id}
                  className="flex items-baseline justify-between gap-4 py-2.5 text-xs"
                >
                  <div>
                    <span className="font-bold text-neutral-900">
                      Stage {stage.stageNumber}:
                    </span>{" "}
                    <span className="font-semibold text-neutral-900">
                      {stage.title.en}
                    </span>
                    {showBn && stage.title.bn && (
                      <span className="ml-2 text-neutral-500">
                        ({stage.title.bn})
                      </span>
                    )}
                  </div>
                  <span className="shrink-0 font-medium text-neutral-500">
                    Chapters {stage.lessons[0]?.number}–
                    {stage.lessons[stage.lessons.length - 1]?.number}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 border-t border-neutral-200 pt-4 text-[11px] text-neutral-500">
            Generated as a full vector PDF edition ({showBn ? "Bilingual EN + বাংলা" : "English Only"})
            · {new Date().getFullYear()} Edition.
          </div>
        </section>
        )}

        {/* =======================================================
            3. CLICKABLE TABLE OF CONTENTS (Multi-Chapter Editions)
           ======================================================= */}
        {!isSingleChapter && (
        <section className="book-toc-page px-8 py-12 sm:px-14 print:px-0 print:py-2">
          <div className="border-b-2 border-neutral-900 pb-4">
            <p className="text-xs font-semibold tracking-widest uppercase text-neutral-700">
              Contents
            </p>
            <h2 className="book-serif mt-1 text-3xl font-bold text-neutral-900">
              Table of Contents
            </h2>
            {showBn && (
              <p className="mt-0.5 text-sm text-neutral-600">সূচিপত্র</p>
            )}
          </div>

          <div className="mt-6 space-y-6">
            {stages.map((stage) => (
              <div key={stage.id} className="book-avoid-break">
                <div className="mb-2 flex items-baseline justify-between border-b border-neutral-200 pb-1">
                  <a
                    href={`#stage-${stage.stageNumber}`}
                    className="text-sm font-bold text-neutral-900 hover:underline"
                  >
                    STAGE {stage.stageNumber} — {stage.title.en}
                  </a>
                  {showBn && stage.title.bn && (
                    <span className="text-xs text-neutral-500">{stage.title.bn}</span>
                  )}
                </div>
                <ol className="space-y-1.5 pl-1">
                  {stage.lessons.map((lesson) => (
                    <li
                      key={`${stage.id}-${lesson.slug}`}
                      className="flex items-baseline justify-between gap-3 text-xs"
                    >
                      <a
                        href={`#chapter-${lesson.number}`}
                        className="flex min-w-0 flex-1 items-baseline gap-2.5 text-neutral-800 hover:text-black"
                      >
                        <span className="w-6 shrink-0 font-mono text-[11px] font-bold text-neutral-400">
                          {lesson.number.padStart(2, "0")}
                        </span>
                        <span>
                          <span className="font-medium">{lesson.title.en}</span>
                          {showBn && lesson.title.bn && (
                            <span className="ml-1.5 text-[11px] text-neutral-500">
                              — {lesson.title.bn}
                            </span>
                          )}
                        </span>
                      </a>
                      <span className="shrink-0 rounded bg-neutral-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-neutral-600">
                        {lesson.cefr}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}

            {includeDrills && includeAnswers && (
              <div className="border-t border-neutral-300 pt-3">
                <a
                  href="#appendix-answer-key"
                  className="text-sm font-bold text-emerald-900 hover:underline"
                >
                  APPENDIX — Complete Drill Answer Key &amp; Explanations
                  {showBn ? " (সম্পূর্ণ উত্তরপত্র ও ব্যাখ্যা)" : ""}
                </a>
              </div>
            )}
          </div>
        </section>
        )}

        {/* =======================================================
            4. STAGES & ALL 60 CHAPTERS
           ======================================================= */}
        {stages.map((stage) => (
          <React.Fragment key={stage.id}>
            {/* Full-Page Stage Divider (Full Book Only) */}
            {isFullBook && (
            <section
              id={`stage-${stage.stageNumber}`}
              className="book-stage-divider flex flex-col justify-center border-y border-neutral-200 bg-neutral-50/80 px-10 py-16 sm:px-16 print:border-none print:bg-white print:px-4"
            >
              <div className="max-w-xl">
                <span className="inline-block rounded-full bg-neutral-900 px-3.5 py-1 text-xs font-bold tracking-widest uppercase text-white">
                  Part {stage.stageNumber} of {stages.length}
                </span>
                <h2 className="book-serif mt-5 text-4xl font-bold tracking-tight text-neutral-900">
                  Stage {stage.stageNumber}: {stage.title.en}
                </h2>
                {showBn && stage.title.bn && (
                  <p className="mt-2 text-lg font-medium text-neutral-900">
                    {stage.title.bn}
                  </p>
                )}
                {stage.subtitle?.en && (
                  <p className="mt-4 text-sm leading-relaxed text-neutral-600">
                    {stage.subtitle.en}
                  </p>
                )}

                <div className="mt-8 border-t border-neutral-300 pt-5">
                  <div className="text-[11px] font-bold tracking-widest uppercase text-neutral-500">
                    Chapters in This Stage
                  </div>
                  <ul className="mt-3 space-y-1.5 text-xs text-neutral-700">
                    {stage.lessons.map((l) => (
                      <li key={l.slug} className="flex items-baseline gap-2">
                        <span className="font-mono font-bold text-neutral-700">
                          Ch. {l.number}
                        </span>
                        <span className="font-medium">{l.title.en}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
            )}

            {/* Individual Chapters */}
            {stage.lessons.map((lesson) => (
              <section
                key={`${stage.id}-${lesson.slug}`}
                id={`chapter-${lesson.number}`}
                className={`${isSingleChapter && !includeCover ? "" : "book-chapter"} px-8 py-10 sm:px-14 print:px-0 print:py-2`}
              >
                {/* Chapter Header */}
                <div className="border-b-2 border-neutral-900 pb-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold tracking-wider uppercase text-neutral-700">
                    <span>
                      Stage {stage.stageNumber} · Chapter {lesson.number}
                    </span>
                    <span className="rounded border border-neutral-300 bg-neutral-100 px-2 py-0.5 font-mono text-[10px] text-neutral-900">
                      CEFR {lesson.cefr} ·{" "}
                      {
                        calculateLessonReadingTime(lesson, {
                          mode: readingMode,
                          includeDrills,
                        }).label
                      }
                    </span>
                  </div>

                  <h2 className="book-serif mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
                    {lesson.title.en}
                  </h2>
                  {showBn && lesson.title.bn && (
                    <p className="mt-1 text-base font-medium text-neutral-700">
                      {lesson.title.bn}
                    </p>
                  )}

                  <p className="mt-3 text-xs leading-relaxed text-neutral-600">
                    {lesson.subtitle.en}
                  </p>
                  {showBn && lesson.subtitle.bn && (
                    <p className="mt-1 text-xs leading-relaxed text-neutral-500">
                      {lesson.subtitle.bn}
                    </p>
                  )}
                </div>

                {/* Chapter Sections */}
                <div className="mt-6 space-y-7">
                  {lesson.sections.map((section) => (
                    <div key={section.id} className="space-y-3">
                      <div className="book-section-heading">
                        <h3 className="book-serif text-lg font-bold text-neutral-900">
                          {section.heading.en}
                        </h3>
                        {showBn && section.heading.bn && (
                          <p className="text-xs font-medium text-neutral-600">
                            {section.heading.bn}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5 text-[13px] leading-relaxed text-neutral-800">
                        <p>{section.body.en}</p>
                        {showBn && section.body.bn && (
                          <p className="text-[12.5px] text-neutral-600">
                            {section.body.bn}
                          </p>
                        )}
                      </div>

                      {/* Formula Callout */}
                      {section.formula && (
                        <div className="book-formula-box rounded-md border-l-4 border-white/40 bg-neutral-900 px-4 py-2.5 font-mono text-[11.5px] leading-relaxed text-neutral-100">
                          {section.formula}
                        </div>
                      )}

                      {/* Static Printable Widget Tables (Irregular Verbs & Tense Matrix) */}
                      {section.widget && (
                        <BookWidgetTables
                          widget={section.widget}
                          lessonNumber={lesson.number}
                          showBn={showBn}
                        />
                      )}

                      {/* Structured Table */}
                      {section.table && (
                        <div className="book-table-wrap overflow-x-auto pt-1">
                          {section.table.caption && (
                            <div className="book-table-caption mb-1.5 text-[11px] font-bold tracking-wide uppercase text-neutral-600">
                              {section.table.caption.en}
                              {showBn && section.table.caption.bn && (
                                <span className="ml-1.5 font-normal normal-case text-neutral-500">
                                  ({section.table.caption.bn})
                                </span>
                              )}
                            </div>
                          )}
                          <table className="w-full border-collapse border border-neutral-300 text-left text-[11.5px]">
                            <thead>
                              <tr className="bg-neutral-100">
                                {section.table.headers.map((header, hIdx) => {
                                  const h = normalizeText(header as TextLike);
                                  return (
                                    <th
                                      key={hIdx}
                                      className="border border-neutral-300 px-2.5 py-2 font-bold text-neutral-900"
                                    >
                                      <div>{h.en}</div>
                                      {showBn && h.bn && (
                                        <div className="text-[10px] font-medium text-neutral-600">
                                          {h.bn}
                                        </div>
                                      )}
                                    </th>
                                  );
                                })}
                              </tr>
                            </thead>
                            <tbody>
                              {section.table.rows.map((row, rIdx) => (
                                <tr
                                  key={rIdx}
                                  className={
                                    rIdx % 2 === 1 ? "bg-neutral-50/70" : "bg-white"
                                  }
                                >
                                  {row.map((cell, cIdx) => (
                                    <td
                                      key={cIdx}
                                      className="border border-neutral-300 px-2.5 py-2 align-top"
                                    >
                                      {renderCell(cell as TextLike)}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      {/* Examples */}
                      {section.examples && section.examples.length > 0 && (
                        <div className="space-y-2 pt-1">
                          {section.examples.map((ex, eIdx) => (
                            <div
                              key={eIdx}
                              className="book-example-item rounded-md border border-neutral-200 bg-neutral-50 px-3.5 py-2 text-[12px]"
                            >
                              <div className="font-medium text-neutral-900">
                                {ex.en}
                              </div>
                              {showBn && ex.bn && (
                                <div className="mt-0.5 text-[11.5px] text-neutral-600">
                                  {ex.bn}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Incorrect vs. Correct Comparisons */}
                      {section.comparisons && section.comparisons.length > 0 && (
                        <div className="space-y-2.5 pt-1">
                          {section.comparisons.map((comp, cIdx) => (
                            <div
                              key={cIdx}
                              className="book-comparison-card rounded-md border border-neutral-200 bg-white p-3 text-[12px]"
                            >
                              <div className="flex items-start gap-2 text-rose-800">
                                <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                                <div>
                                  <span className="font-bold">Avoid: </span>
                                  <span>{comp.incorrect}</span>
                                </div>
                              </div>
                              <div className="mt-1.5 flex items-start gap-2 text-emerald-800">
                                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                                <div>
                                  <span className="font-bold">Correct: </span>
                                  <span>{comp.correct}</span>
                                </div>
                              </div>
                              <div className="mt-2 border-t border-neutral-100 pt-1.5 text-[11.5px] text-neutral-700">
                                <div>{comp.explanation.en}</div>
                                {showBn && comp.explanation.bn && (
                                  <div className="mt-0.5 text-neutral-500">
                                    {comp.explanation.bn}
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Note Callout */}
                      {section.note && (
                        <div className="book-note-box flex items-start gap-2.5 rounded-md border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-[12px]">
                          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                          <div>
                            <div className="font-medium text-neutral-900">
                              {section.note.en}
                            </div>
                            {showBn && section.note.bn && (
                              <div className="mt-0.5 text-[11.5px] text-neutral-700">
                                {section.note.bn}
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}

                  {/* Practice Drill Section (Questions only — answers in Appendix!) */}
                  {includeDrills && lesson.drill && lesson.drill.length > 0 && (
                    <div className="mt-8 border-t-2 border-neutral-200 pt-5">
                      <div className="book-section-heading mb-3 flex items-baseline justify-between">
                        <h3 className="book-serif text-base font-bold text-neutral-900">
                          Chapter {lesson.number} Practice Drill
                          {showBn ? " (অনুশীলনী)" : ""}
                        </h3>
                        {includeAnswers && (
                          <span className="text-[10.5px] text-neutral-500">
                            Answers in Appendix
                          </span>
                        )}
                      </div>

                      <div className="space-y-3.5">
                        {lesson.drill.map((q, qIdx) => (
                          <div
                            key={q.id}
                            className="book-drill-item rounded-md border border-neutral-200 p-3 text-[12px]"
                          >
                            <div className="font-semibold text-neutral-900">
                              {qIdx + 1}. {q.prompt.en}
                            </div>
                            {showBn && q.prompt.bn && (
                              <div className="mt-0.5 text-[11.5px] text-neutral-600">
                                {q.prompt.bn}
                              </div>
                            )}
                            {(() => {
                              const useTwoCols = q.options.every(
                                (o) => o.length <= 38
                              );
                              return (
                                <ul
                                  className={`mt-2 grid gap-x-4 gap-y-1 ${
                                    useTwoCols
                                      ? "grid-cols-1 sm:grid-cols-2 print:grid-cols-2"
                                      : "grid-cols-1"
                                  }`}
                                >
                                  {q.options.map((opt, oIdx) => (
                                    <li
                                      key={oIdx}
                                      className="flex min-w-0 items-baseline gap-1.5 text-[11.5px] leading-snug text-neutral-800"
                                    >
                                      <span className="shrink-0 font-mono font-bold text-neutral-500">
                                        ({OPTION_LETTERS[oIdx] ?? oIdx + 1})
                                      </span>
                                      <span className="min-w-0 break-words">
                                        {opt}
                                      </span>
                                    </li>
                                  ))}
                                </ul>
                              );
                            })()}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </section>
            ))}
          </React.Fragment>
        ))}

        {/* =======================================================
            5. APPENDIX — COMPLETE ANSWER KEY
           ======================================================= */}
        {includeDrills && includeAnswers && (
          <section
            id="appendix-answer-key"
            className="book-answer-key px-8 py-12 sm:px-14 print:px-0 print:py-2"
          >
            <div className="border-b-2 border-neutral-900 pb-4">
              <p className="text-xs font-semibold tracking-widest uppercase text-emerald-800">
                Appendix
              </p>
              <h2 className="book-serif mt-1 text-3xl font-bold text-neutral-900">
                Complete Practice Drill Answer Key
              </h2>
              {showBn && (
                <p className="mt-0.5 text-sm text-neutral-600">
                  সকল অধ্যায়ের অনুশীলনীর ব্যাখ্যাসহ সম্পূর্ণ উত্তরপত্র
                </p>
              )}
            </div>

            <div className="mt-6 space-y-6">
              {stages.flatMap((s) => s.lessons).map((lesson) => {
                if (!lesson.drill || lesson.drill.length === 0) return null;
                return (
                  <div key={`ans-${lesson.number}`} className="space-y-2">
                    <h3 className="book-section-heading border-b border-neutral-200 pb-1 text-xs font-bold uppercase tracking-wide text-neutral-900">
                      Chapter {lesson.number}: {lesson.title.en}
                    </h3>
                    <div className="space-y-1.5">
                      {lesson.drill.map((q, qIdx) => (
                        <div
                          key={`ans-${q.id}`}
                          className="book-avoid-break text-[11px] leading-snug text-neutral-800"
                        >
                          <span className="font-mono font-bold text-emerald-800">
                            Q{qIdx + 1}: ({OPTION_LETTERS[q.correctIndex]})
                          </span>{" "}
                          <span>{q.explanation.en}</span>
                          {showBn && q.explanation.bn && (
                            <span className="ml-1.5 text-neutral-500">
                              — {q.explanation.bn}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </article>
    </div>
  );
}
