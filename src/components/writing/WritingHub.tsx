"use client";

import Link from "next/link";
import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  GraduationCap,
  PenTool,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import type {
  WritingCategoryId,
  WritingCategoryMeta,
} from "@/writing/types";
import type {
  WritingDataSource,
  WritingGuideSummary,
} from "@/lib/writing-types";
import { useLanguage } from "../LanguageProvider";
import { BiText } from "../BiText";
import { StudioCornerTicks, StudioPageGraphic } from "../StudioGraphics";
import { WRITING_PROGRESS_EVENT } from "./WritingGuideReader";

interface Props {
  categories: WritingCategoryMeta[];
  guides: WritingGuideSummary[];
  totalModels: number;
  source?: WritingDataSource;
}

const COMPLETED_STORAGE_KEY = "lexicon-writing-completed-v1";

export function WritingHub({ categories, guides, totalModels, source = "local-fallback" }: Props) {
  const { lang } = useLanguage();
  const [categoryFilter, setCategoryFilter] = useState<"all" | WritingCategoryId>("all");
  const [query, setQuery] = useState("");
  const [completed, setCompleted] = useState<string[]>([]);

  useEffect(() => {
    const sync = () => {
      try {
        const saved = JSON.parse(
          localStorage.getItem(COMPLETED_STORAGE_KEY) || "[]"
        );
        setCompleted(Array.isArray(saved) ? saved : []);
      } catch {
        setCompleted([]);
      }
    };
    sync();
    window.addEventListener(WRITING_PROGRESS_EVENT, sync);
    return () => window.removeEventListener(WRITING_PROGRESS_EVENT, sync);
  }, []);

  const q = query.trim().toLowerCase();

  const filteredByCategory = useMemo(() => {
    return categories
      .filter((c) => categoryFilter === "all" || c.id === categoryFilter)
      .map((cat) => {
        const matching = guides.filter((g) => {
          if (g.category !== cat.id) return false;
          if (!q) return true;
          return (
            g.title.en.toLowerCase().includes(q) ||
            g.title.bn.toLowerCase().includes(q) ||
            g.subtitle.en.toLowerCase().includes(q) ||
            g.examTags.some((t) => t.toLowerCase().includes(q)) ||
            g.number.includes(q)
          );
        });
        return { category: cat, guides: matching };
      })
      .filter((entry) => entry.guides.length > 0);
  }, [categories, guides, categoryFilter, q]);

  const masteredPct = Math.round(
    (completed.length / Math.max(1, guides.length)) * 100
  );

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      {/* Hero + Mastery Card */}
      <header className="studio-bento relative grid gap-6 overflow-hidden rounded-3xl p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
        <StudioCornerTicks />
        <StudioPageGraphic
          variant="writing"
          className="pointer-events-none absolute -right-4 -top-4 hidden h-52 w-72 opacity-40 lg:block"
        />
        <div className="relative z-10 lg:col-span-8">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-accent-border bg-accent-soft px-3.5 py-1 text-xs font-semibold text-accent-text">
            <PenTool className="h-3.5 w-3.5" />
            <span>
              {lang === "bn"
                ? `সম্পূর্ণ লিখন দক্ষতা স্টুডিও · ${guides.length}টি ধরন · ${totalModels}টি আদর্শ রচনা · ${source === "mongodb" ? "MongoDB লাইভ" : "লোকাল মোড"}`
                : `Complete Writing Skills Studio · ${guides.length} Formats · ${totalModels} Full Models · ${source === "mongodb" ? "MongoDB Live" : "Local Mode"}`}
            </span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-5xl sm:leading-[1.12]">
            <BiText
              text={{
                en: "Every English writing format — blueprint, exact procedure, and model pieces.",
                bn: "ইংরেজি রাইটিং-এর প্রতিটি ধরন — নিখুঁত ফরম্যাট, ধাপে ধাপে পদ্ধতি ও পূর্ণাঙ্গ আদর্শ রচনা।",
              }}
              bnClassName="mt-3 text-xl sm:text-2xl font-semibold text-ink-body"
            />
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <Link
              href="/writing/book"
              target="_blank"
              rel="noopener noreferrer"
              className="studio-btn-primary inline-flex h-10 items-center gap-2 rounded-full px-5 text-xs font-semibold transition"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>
                {lang === "bn"
                  ? "সম্পূর্ণ রাইটিং PDF বই"
                  : "Export Writing Book PDF"}
              </span>
            </Link>
            <a
              href="/writing/book?models=first&lang=en"
              target="_blank"
              rel="noopener noreferrer"
              className="studio-btn-secondary inline-flex h-10 items-center gap-2 rounded-full px-4 text-xs font-semibold transition"
            >
              <span>Compact EN Edition</span>
            </a>
          </div>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-body sm:text-base">
            {lang === "bn"
              ? "Paragraph, Essay, Précis ও Process থেকে শুরু করে Formal/Informal Letter, Email, CV, Notice, Newspaper Report, Biography, Speech, Story, Dialogue, Diary ও Data Analysis—প্রতিটির সঠিক নিয়ম, বাক্যাংশ ভাণ্ডার, ২টি করে আদর্শ লেখা এবং লাইভ প্র্যাকটিস এডিটর।"
              : "From Paragraphs, Essays, Précis, and Process Flow-Charts to Formal/Informal Letters, Workplace Emails, Resumes, Boxed Notices, Newspaper Reports, Biographies, Speeches, Stories, Dialogues, Diaries, and Data Interpretation—complete with exact procedures, phrase banks, full models, and a live word-counter practice studio."}
          </p>
        </div>

        <div className="relative z-10 lg:col-span-4">
          <div className="studio-bento rounded-3xl p-5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ink-muted">
                <GraduationCap className="h-4 w-4 text-accent-text" />
                {lang === "bn" ? "লিখন দক্ষতার অগ্রগতি" : "Writing Mastery"}
              </span>
              <span className="rounded-md bg-accent-soft px-2 py-0.5 font-mono text-xs font-bold text-accent-text">
                {masteredPct}%
              </span>
            </div>

            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-surface-subtle">
              <div
                style={{ width: `${masteredPct}%` }}
                className="h-full rounded-full bg-accent transition-all duration-300"
              />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-line pt-4">
              <div>
                <p className="font-mono text-xl font-bold text-ink">
                  {completed.length}
                  <span className="text-xs font-normal text-ink-muted">
                    /{guides.length}
                  </span>
                </p>
                <p className="text-[11px] text-ink-muted">Formats Mastered</p>
              </div>
              <div>
                <p className="font-mono text-xl font-bold text-ink">
                  {totalModels}
                </p>
                <p className="text-[11px] text-ink-muted">Full Model Writings</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Search & Category Filter Bar */}
      <section className="studio-bento mt-8 space-y-3 rounded-3xl p-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === "bn"
                ? "রাইটিং খুঁজুন (যেমন: Notice, Letter, Précis, Email, Report, IELTS, WBCS)..."
                : "Search writing formats or exams (e.g. Notice, Editorial Letter, Précis, Email, IELTS, WBCS)..."
            }
            aria-label="Filter writing formats"
            className="w-full rounded-xl border border-line bg-bg py-2.5 pl-9 pr-9 text-xs text-ink outline-none transition placeholder:text-ink-muted focus:border-accent-border sm:text-sm"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-ink-muted hover:text-ink"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
          <button
            type="button"
            onClick={() => setCategoryFilter("all")}
            aria-pressed={categoryFilter === "all"}
            className={`shrink-0 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
              categoryFilter === "all"
                ? "border-accent-border bg-accent-soft text-accent-text"
                : "border-line bg-bg text-ink-muted hover:border-line-strong hover:text-ink"
            }`}
          >
            {lang === "bn"
              ? `সব ধরন (${guides.length})`
              : `All Formats (${guides.length})`}
          </button>

          {categories.map((cat) => {
            const active = categoryFilter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategoryFilter(cat.id)}
                aria-pressed={active}
                className={`shrink-0 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                  active
                    ? "border-accent-border bg-accent-soft font-semibold text-accent-text"
                    : "border-line bg-bg text-ink-muted hover:border-line-strong hover:text-ink"
                }`}
              >
                <span className="font-mono font-bold">{cat.number}</span> ·{" "}
                {lang === "bn" ? cat.title.bn : cat.title.en}
              </button>
            );
          })}
        </div>
      </section>

      {/* Categorized Writing Cards */}
      {filteredByCategory.length === 0 ? (
        <div className="studio-bento mt-8 rounded-2xl p-12 text-center">
          <p className="text-sm font-semibold text-ink">
            No writing formats match &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategoryFilter("all");
              setQuery("");
            }}
            className="mt-3 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-accent-fg"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-10 space-y-12">
          {filteredByCategory.map(({ category, guides: catGuides }) => (
            <section key={category.id} aria-labelledby={`cat-${category.id}`}>
              <div className="mb-5 border-b border-line pb-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2
                    id={`cat-${category.id}`}
                    className="flex flex-wrap items-center gap-2 text-lg font-bold text-ink sm:text-xl"
                  >
                    <span className="rounded-md border border-accent-border bg-accent-soft px-2 py-0.5 font-mono text-xs font-bold text-accent-text">
                      PART {category.number}
                    </span>
                    <span>
                      {lang === "bn" ? category.title.bn : category.title.en}
                    </span>
                  </h2>
                  <span className="font-mono text-xs text-ink-muted">
                    {catGuides.length} formats
                  </span>
                </div>
                <p className="mt-1 text-xs text-ink-muted sm:text-sm">
                  {lang === "bn"
                    ? category.description.bn
                    : category.description.en}
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {catGuides.map((guide) => {
                  const isDone = completed.includes(guide.slug);
                  return (
                    <Link
                      key={guide.slug}
                      href={`/writing/${guide.slug}`}
                      className="group flex flex-col justify-between studio-bento-interactive rounded-2xl p-5 hover:bg-accent-soft/25"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="rounded-md border border-line bg-bg px-2 py-0.5 font-mono text-[11px] font-bold text-accent-text">
                              W{guide.number}
                            </span>
                            <span className="font-mono text-[11px] text-ink-muted">
                              {guide.cefr} · {guide.wordLimitLabel}
                            </span>
                          </div>
                          {isDone && (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          )}
                        </div>

                        <h3 className="mt-3 text-base font-bold text-ink group-hover:text-accent-text">
                          <BiText
                            text={guide.title}
                            bnClassName="mt-0.5 text-xs font-medium text-ink-muted"
                          />
                        </h3>

                        <p className="mt-2 text-xs leading-relaxed text-ink-body">
                          {lang === "bn"
                            ? guide.subtitle.bn
                            : guide.subtitle.en}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-[11px]">
                        <div className="flex flex-wrap items-center gap-1.5 text-ink-muted">
                          <span className="inline-flex items-center gap-1 rounded-md bg-bg px-2 py-0.5 font-medium">
                            <FileText className="h-3 w-3 text-accent-text" />
                            {guide.modelCount} Models
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-md bg-bg px-2 py-0.5 font-medium">
                            <Sparkles className="h-3 w-3 text-accent-text" />
                            {guide.procedureCount} Steps
                          </span>
                        </div>

                        <span className="inline-flex items-center gap-1 font-semibold text-accent-text">
                          <span>
                            {lang === "bn" ? "খুলুন" : "Open Guide"}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </main>
  );
}
