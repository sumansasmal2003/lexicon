"use client";

import Link from "next/link";
import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Clock,
  FileSpreadsheet,
  Layers,
  Maximize2,
  PenTool,
  Search,
  Sparkles,
  User,
  X,
} from "lucide-react";
import type {
  SerializedChapterSummary,
  SerializedTestPaperSummary,
} from "@/lib/textbook-types";
import { useLanguage } from "../LanguageProvider";

interface Props {
  classLevel: number;
  coverImage?: string;
  chapters: SerializedChapterSummary[];
  testPapers: SerializedTestPaperSummary[];
}

export function ClassChaptersView({
  classLevel,
  coverImage,
  chapters,
  testPapers,
}: Props) {
  const { lang } = useLanguage();
  const [query, setQuery] = useState("");
  const [coverPreviewOpen, setCoverPreviewOpen] = useState(false);
  const q = query.trim().toLowerCase();

  const filteredChapters = useMemo(() => {
    if (!q) return chapters;
    return chapters.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        (c.author ?? "").toLowerCase().includes(q) ||
        String(c.chapterNumber ?? "").includes(q)
    );
  }, [chapters, q]);

  const totalUnits = chapters.reduce((sum, c) => sum + c.unitCount, 0);
  const totalActivities = chapters.reduce((sum, c) => sum + c.activityCount, 0);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      {/* Breadcrumb */}
      <nav className="mb-5 flex items-center gap-2 text-xs font-medium text-ink-muted">
        <Link
          href="/textbooks"
          className="inline-flex items-center gap-1 font-semibold text-accent-text hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {lang === "bn" ? "সব শ্রেণি" : "All Classes"}
        </Link>
        <span className="opacity-45">/</span>
        <span className="font-semibold text-ink">Class {classLevel}</span>
      </nav>

      {/* Editorial Class Hero Banner — Hard-bounded Portrait Book Cover */}
      <header className="studio-bento rounded-2xl p-5 shadow-2xs sm:p-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          {coverImage ? (
            <button
              type="button"
              onClick={() => setCoverPreviewOpen(true)}
              aria-label={`Inspect Class ${classLevel} textbook cover`}
              className="group relative shrink-0 self-start overflow-hidden rounded-xl border border-line bg-surface-subtle shadow-sm transition hover:border-accent-border sm:self-center"
              style={{ width: 96, height: 128, minWidth: 96, maxWidth: 96 }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={coverImage}
                alt={`Class ${classLevel} English Textbook Cover`}
                width={96}
                height={128}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1 bg-black/55 py-1 text-[10px] font-semibold text-white opacity-0 transition group-hover:opacity-100">
                <Maximize2 className="h-2.5 w-2.5" />
                View
              </span>
            </button>
          ) : (
            <div
              className="flex shrink-0 flex-col items-center justify-center rounded-xl border border-accent-border bg-accent-soft text-accent-text"
              style={{ width: 96, height: 128 }}
            >
              <BookOpen className="h-6 w-6" />
              <span className="mt-1 font-mono text-sm font-bold">
                CL {classLevel}
              </span>
            </div>
          )}

          <div className="min-w-0 flex-1">
            <span className="inline-block rounded-md border border-accent-border bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-bold text-accent-text">
              CLASS {classLevel} ENGLISH TEXTBOOK
            </span>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              {lang === "bn"
                ? `শ্রেণি ${classLevel} — ইংরেজি অধ্যায় ও প্রশ্নপত্র`
                : `Class ${classLevel} Chapters & Test Papers`}
            </h1>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
              {lang === "bn"
                ? "প্রতিটি অধ্যায়ের ইংরেজি-বাংলা অনুবাদ, ইন্টারঅ্যাক্টিভ অ্যাক্টিভিটি, রাইটিং এবং পরীক্ষার প্রশ্নপত্র।"
                : "Read unit-by-unit bilingual passages, solve all textbook activities, and practice class test papers."}
            </p>

            {/* Quick Stat Pills */}
            <div className="mt-3.5 flex flex-wrap items-center gap-2 font-mono text-[11px] text-ink-muted">
              <span className="rounded-md border border-line bg-bg px-2.5 py-1 font-semibold text-ink">
                {chapters.length} Chapters
              </span>
              <span className="rounded-md border border-line bg-bg px-2.5 py-1">
                {totalUnits} Units
              </span>
              <span className="rounded-md border border-line bg-bg px-2.5 py-1">
                {totalActivities} Activities
              </span>
              {testPapers.length > 0 && (
                <span className="rounded-md border border-line bg-bg px-2.5 py-1">
                  {testPapers.length} Test Papers
                </span>
              )}
            </div>
          </div>

          {/* Right Actions: AI Paper Creator + Search */}
          <div className="flex w-full shrink-0 flex-col gap-2.5 sm:w-64">
            <Link
              href={`/textbooks/create-paper?class=${classLevel}`}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-accent px-4 text-xs font-semibold text-accent-fg shadow-xs transition hover:bg-accent-hover"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {lang === "bn"
                  ? `শ্রেণি ${classLevel}-এর AI প্রশ্নপত্র`
                  : `Create Class ${classLevel} Paper (AI)`}
              </span>
            </Link>

            <div className="relative w-full">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === "bn"
                  ? "অধ্যায় বা লেখক খুঁজুন..."
                  : "Filter chapters or author..."
              }
              aria-label="Filter chapters or author"
              className="w-full rounded-xl border border-line bg-bg py-2.5 pl-8 pr-8 text-xs text-ink outline-none transition placeholder:text-ink-muted focus:border-accent-border"
            />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-ink-muted hover:text-ink"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Chapters Grid */}
      <section className="mt-8">
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-lg font-bold text-ink">
            <BookOpen className="h-4.5 w-4.5 text-accent-text" />
            <span>
              {lang === "bn"
                ? `পাঠ্যবইয়ের অধ্যায়সমূহ (${filteredChapters.length})`
                : `Textbook Chapters (${filteredChapters.length})`}
            </span>
          </h2>
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="text-xs font-semibold text-accent-text hover:underline"
            >
              Reset filter
            </button>
          )}
        </div>

        {filteredChapters.length === 0 ? (
          <div className="studio-bento rounded-2xl p-10 text-center text-sm text-ink-muted">
            No chapters found for Class {classLevel}.
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {filteredChapters.map((ch, idx) => (
              <Link
                key={ch.id}
                href={`/textbooks/chapter/${ch.id}`}
                className="group flex items-stretch gap-4 studio-bento rounded-2xl p-4 shadow-2xs transition hover:border-accent-border hover:bg-accent-soft/25"
              >
                {ch.coverImage ? (
                  <div
                    className="shrink-0 overflow-hidden rounded-xl border border-line bg-surface-subtle"
                    style={{ width: 76, height: 98, minWidth: 76 }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={ch.coverImage}
                      alt={ch.title}
                      width={76}
                      height={98}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                  </div>
                ) : (
                  <div
                    className="flex shrink-0 flex-col items-center justify-center rounded-xl border border-accent-border bg-accent-soft font-mono text-accent-text"
                    style={{ width: 68, height: 92, minWidth: 68 }}
                  >
                    <span className="text-[10px] font-semibold uppercase">
                      Ch.
                    </span>
                    <span className="text-xl font-bold">
                      {String(ch.chapterNumber ?? idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                )}

                <div className="flex min-w-0 flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-[11px] text-ink-muted">
                      <span className="font-mono font-bold text-accent-text">
                        Lesson {ch.chapterNumber ?? idx + 1}
                      </span>
                      {ch.author && (
                        <span className="inline-flex min-w-0 items-center gap-1 truncate">
                          <span>·</span>
                          <User className="h-3 w-3 shrink-0" />
                          <span className="truncate">{ch.author}</span>
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1 line-clamp-2 text-base font-bold text-ink group-hover:text-accent-text">
                      {ch.title}
                    </h3>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-ink-muted">
                    <div className="flex flex-wrap items-center gap-1.5 font-mono">
                      <span className="inline-flex items-center gap-1 rounded bg-bg px-2 py-0.5">
                        <Layers className="h-3 w-3 text-accent-text" />
                        {ch.unitCount} Units
                      </span>
                      <span className="rounded bg-bg px-2 py-0.5">
                        {ch.activityCount} Activities
                      </span>
                      {ch.writingCount > 0 && (
                        <span className="inline-flex items-center gap-1 rounded bg-bg px-2 py-0.5">
                          <PenTool className="h-3 w-3 text-accent-text" />
                          {ch.writingCount} Writing
                        </span>
                      )}
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-accent-text transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Class Test Papers */}
      {testPapers.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-ink">
            <FileSpreadsheet className="h-4.5 w-4.5 text-accent-text" />
            <span>
              {lang === "bn"
                ? `শ্রেণি ${classLevel}-এর প্রশ্নপত্র (${testPapers.length})`
                : `Class ${classLevel} Test Papers (${testPapers.length})`}
            </span>
          </h2>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {testPapers.map((tp) => (
              <Link
                key={tp.id}
                href={`/textbooks/test-paper/${tp.id}`}
                className="group flex flex-col justify-between studio-bento rounded-2xl p-5 shadow-2xs transition hover:border-accent-border hover:bg-accent-soft/25"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="rounded-md bg-accent-soft px-2 py-0.5 font-bold text-accent-text">
                      {tp.totalMarks} Marks
                    </span>
                    <span className="inline-flex items-center gap-1 text-ink-muted">
                      <Clock className="h-3 w-3" />
                      {tp.time}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-sm font-bold text-ink group-hover:text-accent-text sm:text-base">
                    {tp.title}
                  </h3>
                  <p className="mt-1.5 font-mono text-[11px] text-ink-muted">
                    {tp.sectionCount} Sections · {tp.questionCount} Questions
                  </p>
                </div>

                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-accent-text">
                  Open Question Paper
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Optional Full Book Cover Lightbox */}
      {coverPreviewOpen && coverImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Class ${classLevel} textbook cover`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          onClick={() => setCoverPreviewOpen(false)}
        >
          <div
            className="relative max-h-[88vh] max-w-md overflow-hidden studio-bento rounded-2xl p-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setCoverPreviewOpen(false)}
              aria-label="Close cover preview"
              className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/65 text-white transition hover:bg-black/85"
            >
              <X className="h-4 w-4" />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={coverImage}
              alt={`Class ${classLevel} Textbook Full Cover`}
              style={{
                maxHeight: "82vh",
                width: "auto",
                maxWidth: "100%",
                objectFit: "contain",
                borderRadius: "0.75rem",
                display: "block",
              }}
            />
          </div>
        </div>
      )}
    </main>
  );
}
