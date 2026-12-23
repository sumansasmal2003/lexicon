"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Copy,
  Download,
  FileText,
  Layers,
  LayoutList,
  PenTool,
  Printer,
  Quote,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import type {
  WritingCategoryMeta,
  WritingGuide,
} from "@/writing/types";
import type { WritingNavItem } from "@/lib/writing-types";
import { useLanguage } from "../LanguageProvider";
import { BiText } from "../BiText";
import { ModelWritingCard } from "./ModelWritingCard";
import { FocusTimerPill } from "../FocusTimerPill";
import { WritingAiFeedbackPanel } from "./WritingAiFeedbackPanel";
import { showToast } from "../StudioToast";
import { USER_STATE_HYDRATED_EVENT, queueUserStatePatch } from "@/lib/user-sync";

interface Props {
  guide: WritingGuide;
  category: WritingCategoryMeta;
  prev: WritingNavItem | null;
  next: WritingNavItem | null;
}

const COMPLETED_STORAGE_KEY = "lexicon-writing-completed-v1";
export const WRITING_PROGRESS_EVENT = "lexicon-writing-progress-updated";

function countDraftStats(text: string) {
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const chars = text.length;
  const sentences = trimmed
    ? trimmed.split(/[.!?।]+/).filter((s) => s.trim().length > 0).length
    : 0;
  return { words, chars, sentences };
}

export function WritingGuideReader({ guide, category, prev, next }: Props) {
  const { lang } = useLanguage();
  const [activeModelIdx, setActiveModelIdx] = useState(0);
  const [showAllModels, setShowAllModels] = useState(false);
  const [modelQuery, setModelQuery] = useState("");
  const [copiedPhrase, setCopiedPhrase] = useState<string | null>(null);
  const [isMastered, setIsMastered] = useState(false);

  // Interactive Practice Workbench state
  const [activePromptIdx, setActivePromptIdx] = useState(0);
  const [draft, setDraft] = useState("");
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const [copiedDraft, setCopiedDraft] = useState(false);

  const draftKey = `lexicon-writing-draft:${guide.slug}`;

  useEffect(() => {
    const syncGuide = (resetView: boolean) => {
      try {
        const savedCompleted: string[] = JSON.parse(
          localStorage.getItem(COMPLETED_STORAGE_KEY) || "[]"
        );
        setIsMastered(savedCompleted.includes(guide.slug));

        const savedDraft = localStorage.getItem(draftKey);
        if (savedDraft) setDraft(savedDraft);
        else setDraft("");
      } catch {
        // ignore
      }
      if (resetView) {
        setActiveModelIdx(0);
        setShowAllModels(false);
        setModelQuery("");
        setActivePromptIdx(0);
        setCheckedItems({});
      }
    };
    const id = window.setTimeout(() => syncGuide(true), 0);
    const onHydrated = () => syncGuide(false);
    window.addEventListener(USER_STATE_HYDRATED_EVENT, onHydrated);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener(USER_STATE_HYDRATED_EVENT, onHydrated);
    };
  }, [guide.slug, draftKey]);

  const handleDraftChange = (value: string) => {
    setDraft(value);
    try {
      localStorage.setItem(draftKey, value);
    } catch {
      // ignore
    }
    queueUserStatePatch({
      writingDraftEntry: { slug: guide.slug, text: value },
    });
  };

  const toggleMastered = () => {
    try {
      const saved: string[] = JSON.parse(
        localStorage.getItem(COMPLETED_STORAGE_KEY) || "[]"
      );
      const nextList = saved.includes(guide.slug)
        ? saved.filter((s) => s !== guide.slug)
        : [...saved, guide.slug];
      localStorage.setItem(COMPLETED_STORAGE_KEY, JSON.stringify(nextList));
      setIsMastered(nextList.includes(guide.slug));
      queueUserStatePatch({ writingCompleted: nextList });
      window.dispatchEvent(new Event(WRITING_PROGRESS_EVENT));
    } catch {
      // ignore
    }
  };

  const handleCopyPhrase = async (phrase: string) => {
    try {
      await navigator.clipboard.writeText(phrase);
      setCopiedPhrase(phrase);
      setTimeout(() => setCopiedPhrase(null), 1500);
    } catch {
      // ignore
    }
  };

  const handleCopyDraft = async () => {
    if (!draft.trim()) return;
    try {
      await navigator.clipboard.writeText(draft);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 1600);
    } catch {
      // ignore
    }
  };

  const stats = countDraftStats(draft);
  const inRange =
    stats.words >= guide.targetMinWords && stats.words <= guide.targetMaxWords;
  const overRange = stats.words > guide.targetMaxWords;
  const progressWidth = Math.min(
    100,
    Math.round((stats.words / Math.max(1, guide.targetMaxWords)) * 100)
  );
  const checkedCount = Object.values(checkedItems).filter(Boolean).length;
  const activePrompt =
    guide.practicePrompts[activePromptIdx] ?? guide.practicePrompts[0];

  const handleDownloadDraft = () => {
    if (!draft.trim()) return;
    const headerLines = [
      `${guide.title.en} (${guide.wordLimitLabel})`,
      activePrompt
        ? `Prompt: ${activePrompt.title.en} — ${activePrompt.prompt.en}`
        : "",
      `Word Count: ${stats.words} words · ${stats.sentences} sentences`,
      "=".repeat(56),
      "",
      draft.trim(),
      "",
    ].filter((line, i) => i >= 3 || line.length > 0);
    const blob = new Blob([headerLines.join("\n")], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `lexicon-${guide.slug}-draft.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(
      lang === "bn"
        ? "ড্রাফট .txt ফাইল ডাউনলোড হয়েছে"
        : "Draft downloaded as .txt",
      "success"
    );
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:py-10">
      {/* Sticky Top Action Bar */}
      <div className="print-hidden studio-dock sticky top-[4.75rem] z-30 mb-6 flex flex-wrap items-center justify-between gap-2 rounded-2xl px-3 py-2">
        <nav
          aria-label="Breadcrumb"
          className="flex min-w-0 items-center gap-1.5 text-xs font-medium text-ink-muted"
        >
          <Link
            href="/writing"
            className="inline-flex shrink-0 items-center gap-1 font-semibold text-accent-text hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{lang === "bn" ? "রাইটিং স্টুডিও" : "Writing Studio"}</span>
          </Link>
          <span className="opacity-45">/</span>
          <span className="hidden truncate sm:inline">
            {lang === "bn" ? category.title.bn : category.title.en}
          </span>
          <span className="hidden opacity-45 sm:inline">/</span>
          <span className="font-mono font-bold text-ink">W{guide.number}</span>
        </nav>

        <div className="flex items-center gap-1.5">
          <FocusTimerPill />
          <button
            type="button"
            onClick={toggleMastered}
            aria-pressed={isMastered}
            className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold transition ${
              isMastered
                ? "border-emerald-500/40 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300"
                : "border-line bg-bg text-ink-muted hover:border-line-strong hover:text-ink"
            }`}
          >
            {isMastered ? (
              <CheckCircle2 className="h-3.5 w-3.5" />
            ) : (
              <Circle className="h-3.5 w-3.5" />
            )}
            <span>
              {isMastered
                ? lang === "bn"
                  ? "আয়ত্ত হয়েছে"
                  : "Mastered"
                : lang === "bn"
                  ? "আয়ত্ত চিহ্নিত করুন"
                  : "Mark Mastered"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-accent px-3 text-xs font-semibold text-accent-fg shadow-2xs transition hover:bg-accent-hover"
          >
            <Printer className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Print / PDF</span>
          </button>
        </div>
      </div>

      {/* Editorial Header Card */}
      <header className="writing-print-card studio-bento rounded-2xl p-6 shadow-2xs sm:p-8">
        <div className="mb-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-md border border-accent-border bg-accent-soft px-2.5 py-1 font-mono font-bold text-accent-text">
            WRITING {guide.number}
          </span>
          <span className="rounded-md border border-line bg-bg px-2.5 py-1 font-mono font-medium text-ink-muted">
            CEFR {guide.cefr}
          </span>
          <span className="rounded-md border border-line bg-bg px-2.5 py-1 font-mono font-medium text-ink-muted">
            {guide.wordLimitLabel}
          </span>
          <span className="rounded-md border border-line bg-bg px-2.5 py-1 font-medium text-ink-muted">
            {lang === "bn" ? guide.tone.bn : guide.tone.en}
          </span>
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-4xl">
          <BiText
            text={guide.title}
            bnClassName="mt-2 text-lg sm:text-2xl font-semibold text-ink-body"
          />
        </h1>

        <div className="mt-4 border-t border-line pt-4 text-sm leading-relaxed text-ink-body sm:text-base">
          <BiText
            text={guide.overview}
            bnClassName="mt-2 text-sm text-ink-muted"
          />
        </div>

        {/* Exam Relevance Tags */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          {guide.examTags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-line bg-bg px-2.5 py-0.5 text-[11px] font-semibold text-ink-muted"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>

      {/* Quick In-Page Section Jump Bar */}
      <nav
        aria-label="Writing guide sections"
        className="print-hidden no-scrollbar mt-5 flex items-center gap-1.5 overflow-x-auto pb-1"
      >
        {[
          { id: "blueprint", en: "1. Format Blueprint", bn: "১. ফরম্যাট" },
          { id: "procedure", en: "2. Step-by-Step Procedure", bn: "২. লেখার পদ্ধতি" },
          { id: "phrases", en: "3. Phrase Bank", bn: "৩. বাক্যাংশ ভাণ্ডার" },
          { id: "models", en: `4. Model Writings (${guide.models.length})`, bn: `৪. আদর্শ নমুনা (${guide.models.length})` },
          { id: "rubric", en: "5. Do's, Don'ts & Rubric", bn: "৫. করণীয় ও নম্বর বণ্টন" },
          { id: "practice", en: "6. Practice Studio", bn: "৬. অনুশীলন স্টুডিও" },
        ].map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="shrink-0 rounded-xl border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-ink-body transition hover:border-accent-border hover:bg-accent-soft hover:text-accent-text"
          >
            {lang === "bn" ? item.bn : item.en}
          </a>
        ))}
      </nav>

      {/* =================================================================
          SECTION 1: FORMAT BLUEPRINT (EXACT STRUCTURAL ANATOMY)
         ================================================================= */}
      <section id="blueprint" className="mt-10 scroll-mt-32">
        <div className="mb-4 flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-accent-border bg-accent-soft text-accent-text">
            <Layers className="h-4 w-4" />
          </span>
          <div>
            <h2 className="text-xl font-bold text-ink">
              {lang === "bn"
                ? "১. আদর্শ কাঠামো ও ফরম্যাট ব্লুপ্রিন্ট"
                : "1. Exact Format Blueprint"}
            </h2>
            <p className="text-xs text-ink-muted">
              {lang === "bn"
                ? "প্রতিটি অংশের সঠিক অবস্থান ও বিন্যাস"
                : "Follow this exact block-by-block layout to secure full format marks"}
            </p>
          </div>
        </div>

        <div className="space-y-2.5">
          {guide.blueprint.map((slot, idx) => (
            <div
              key={idx}
              className="writing-print-card studio-bento rounded-2xl p-4 shadow-2xs"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-bold text-ink">
                  {lang === "bn" ? slot.bnSlot : slot.slot}
                  {lang === "both" && (
                    <span className="ml-2 text-xs font-medium text-ink-muted">
                      ({slot.bnSlot})
                    </span>
                  )}
                </h3>
              </div>
              <div className="mt-1.5 text-xs leading-relaxed text-ink-body sm:text-sm">
                <BiText
                  text={slot.detail}
                  bnClassName="mt-1 text-xs text-ink-muted"
                />
              </div>
              {slot.exampleLine && (
                <div className="mt-2.5 rounded-lg border-l-3 border-l-accent bg-bg px-3 py-2 font-mono text-xs text-ink">
                  {slot.exampleLine}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* =================================================================
          SECTION 2: PERFECT STEP-BY-STEP PROCEDURE
         ================================================================= */}
      <section id="procedure" className="mt-12 scroll-mt-32">
        <div className="mb-4 flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-accent-border bg-accent-soft text-accent-text">
            <BookOpen className="h-4 w-4" />
          </span>
          <div>
            <h2 className="text-xl font-bold text-ink">
              {lang === "bn"
                ? "২. ধাপে ধাপে নিখুঁত লেখার পদ্ধতি"
                : "2. Step-by-Step Writing Procedure"}
            </h2>
            <p className="text-xs text-ink-muted">
              {lang === "bn"
                ? "পরিকল্পনা থেকে চূড়ান্ত সংশোধন পর্যন্ত নির্ভুল কর্মপদ্ধতি"
                : "Execute these steps in order from planning to final proofreading"}
            </p>
          </div>
        </div>

        <ol className="space-y-3">
          {guide.procedure.map((item) => (
            <li
              key={item.step}
              className="writing-print-card flex items-start gap-3.5 studio-bento rounded-2xl p-4 shadow-2xs sm:p-5"
            >
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-accent font-mono text-xs font-bold text-accent-fg shadow-2xs">
                {String(item.step).padStart(2, "0")}
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-bold text-ink sm:text-base">
                  <BiText
                    text={item.title}
                    bnClassName="mt-0.5 text-xs font-medium text-ink-body"
                  />
                </h3>
                <div className="mt-2 text-xs leading-relaxed text-ink-body sm:text-sm">
                  <BiText
                    text={item.instruction}
                    bnClassName="mt-1.5 text-xs text-ink-muted"
                  />
                </div>
                {item.proTip && (
                  <div className="mt-3 rounded-xl border border-accent-border/60 bg-accent-soft/50 px-3.5 py-2 text-xs text-ink">
                    <span className="font-bold text-accent-text">
                      Pro Tip:{" "}
                    </span>
                    <BiText text={item.proTip} inline />
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* =================================================================
          SECTION 3: USEFUL PHRASE BANK (1-CLICK COPY)
         ================================================================= */}
      <section id="phrases" className="mt-12 scroll-mt-32">
        <div className="mb-4 flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-accent-border bg-accent-soft text-accent-text">
            <Quote className="h-4 w-4" />
          </span>
          <div>
            <h2 className="text-xl font-bold text-ink">
              {lang === "bn"
                ? "৩. প্রস্তুত বাক্যাংশ ভাণ্ডার (Phrase Bank)"
                : "3. Ready-to-Use Phrase Bank"}
            </h2>
            <p className="text-xs text-ink-muted">
              {lang === "bn"
                ? "উচ্চমানের সূচনা, সংযোজন ও সমাপ্তির জন্য এক ক্লিকে কপি করুন"
                : "Click any phrase to copy high-scoring openings, transitions, and closings"}
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {guide.phraseBank.map((group, gIdx) => (
            <div
              key={gIdx}
              className="writing-print-card studio-bento rounded-2xl p-4 shadow-2xs"
            >
              <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-accent-text">
                {lang === "bn" ? group.purpose.bn : group.purpose.en}
              </h3>
              <ul className="space-y-2">
                {group.phrases.map((ph, pIdx) => {
                  const isCopied = copiedPhrase === ph.en;
                  return (
                    <li
                      key={pIdx}
                      className="flex items-start justify-between gap-2 rounded-xl border border-line bg-bg px-3 py-2.5 text-xs"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="font-medium leading-relaxed text-ink">
                          {ph.en}
                        </p>
                        {lang !== "en" && (
                          <p className="mt-0.5 text-[11px] text-ink-muted">
                            {ph.bn}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyPhrase(ph.en)}
                        aria-label="Copy phrase"
                        className="print-hidden mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-ink-muted transition hover:border-line-strong hover:text-ink"
                      >
                        {isCopied ? (
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* =================================================================
          SECTION 4: PROPER MODEL WRITINGS (FULL AUTHENTIC MODELS)
         ================================================================= */}
      <section id="models" className="mt-12 scroll-mt-32">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-accent-border bg-accent-soft text-accent-text">
              <FileText className="h-4 w-4" />
            </span>
            <div>
              <h2 className="text-xl font-bold text-ink">
                {lang === "bn"
                  ? `৪. পূর্ণাঙ্গ আদর্শ রচনা (${guide.models.length}টি নমুনা)`
                  : `4. Proper Model Writings (${guide.models.length} Full Examples)`}
              </h2>
              <p className="text-xs text-ink-muted">
                {lang === "bn"
                  ? "পরীক্ষায় পূর্ণ নম্বর পাওয়ার উপযোগী সম্পূর্ণ নমুনা ও পরীক্ষকের বিশ্লেষণ"
                  : "Browse varied exam scenarios, formats, and difficulty levels below"}
              </p>
            </div>
          </div>

          {guide.models.length > 1 && (
            <button
              type="button"
              onClick={() => setShowAllModels((v) => !v)}
              aria-pressed={showAllModels}
              className={`print-hidden inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition ${
                showAllModels
                  ? "border-accent-border bg-accent-soft text-accent-text"
                  : "border-line bg-surface text-ink-body hover:border-line-strong hover:text-ink"
              }`}
            >
              <LayoutList className="h-3.5 w-3.5" />
              <span>
                {showAllModels
                  ? lang === "bn"
                    ? "একটি করে দেখুন"
                    : "Single Model View"
                  : lang === "bn"
                    ? `সব ${guide.models.length}টি একসাথে দেখুন`
                    : `View All ${guide.models.length} Models`}
              </span>
            </button>
          )}
        </div>

        {/* Quick Model Search Filter (when 3+ models exist) */}
        {guide.models.length > 2 && (
          <div className="print-hidden mb-4 flex flex-wrap items-center gap-2">
            <div className="relative min-w-[220px] flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted" />
              <input
                value={modelQuery}
                onChange={(e) => {
                  const nextQ = e.target.value;
                  setModelQuery(nextQ);
                  const ql = nextQ.trim().toLowerCase();
                  if (ql) {
                    const firstMatch = guide.models.findIndex((m) =>
                      `${m.title.en} ${m.title.bn} ${m.level} ${m.prompt.en}`
                        .toLowerCase()
                        .includes(ql)
                    );
                    if (firstMatch >= 0) setActiveModelIdx(firstMatch);
                  }
                }}
                placeholder={
                  lang === "bn"
                    ? "মডেল খুঁজুন (বিষয়, ক্লাস বা স্তর)..."
                    : "Filter models by topic, exam level, or keyword..."
                }
                aria-label="Filter model writings"
                className="w-full rounded-xl border border-line bg-surface py-2 pl-9 pr-8 text-xs text-ink outline-none placeholder:text-ink-muted focus:border-line-strong"
              />
              {modelQuery && (
                <button
                  type="button"
                  onClick={() => setModelQuery("")}
                  aria-label="Clear model filter"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-ink-muted hover:text-ink"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            {modelQuery.trim() && (
              <span className="font-mono text-[11px] text-ink-muted">
                {
                  guide.models.filter((m) =>
                    `${m.title.en} ${m.title.bn} ${m.level} ${m.prompt.en}`
                      .toLowerCase()
                      .includes(modelQuery.trim().toLowerCase())
                  ).length
                }
                /{guide.models.length} matched
              </span>
            )}
          </div>
        )}

        {/* Rich Model Directory Strip (Screen Only, when Single View is active) */}
        {guide.models.length > 1 && !showAllModels && (
          <div className="print-hidden mb-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {guide.models.map((mod, idx) => {
              const ql = modelQuery.trim().toLowerCase();
              if (
                ql &&
                !`${mod.title.en} ${mod.title.bn} ${mod.level} ${mod.prompt.en}`
                  .toLowerCase()
                  .includes(ql)
              ) {
                return null;
              }
              const active = activeModelIdx === idx;
              const rawTitle = lang === "bn" ? mod.title.bn : mod.title.en;
              const cleanTitle = rawTitle.replace(
                /^(Model\s*\d+\s*:\s*|নমুনা\s*[০-৯]+\s*:\s*)/i,
                ""
              );
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setActiveModelIdx(idx)}
                  aria-pressed={active}
                  className={`flex items-start gap-2.5 rounded-xl border p-3 text-left transition ${
                    active
                      ? "border-accent bg-accent-soft/75 text-ink shadow-2xs ring-1 ring-accent/30"
                      : "border-line bg-surface text-ink-body hover:border-line-strong hover:bg-surface-subtle/60"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-[11px] font-bold ${
                      active
                        ? "bg-accent text-accent-fg"
                        : "border border-line bg-bg text-accent-text"
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-xs font-semibold leading-snug text-ink">
                      {cleanTitle}
                    </p>
                    <p className="mt-1 font-mono text-[10px] text-ink-muted">
                      {mod.level}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Screen: Show selected model (or all matching when toggled); Print: Always render ALL models */}
        <div className="space-y-6">
          {guide.models.map((mod, idx) => {
            const ql = modelQuery.trim().toLowerCase();
            const matchesFilter =
              !ql ||
              `${mod.title.en} ${mod.title.bn} ${mod.level} ${mod.prompt.en}`
                .toLowerCase()
                .includes(ql);
            const showOnScreen = showAllModels
              ? matchesFilter
              : idx === activeModelIdx && matchesFilter;
            return (
              <div
                key={mod.id}
                className={showOnScreen ? "block" : "hidden print:block"}
              >
                <ModelWritingCard model={mod} />
              </div>
            );
          })}
        </div>

        {/* Quick Prev / Next Model Controls (Single View only) */}
        {guide.models.length > 1 && !showAllModels && (
          <div className="print-hidden mt-4 flex items-center justify-between gap-2 rounded-xl border border-line bg-surface px-3.5 py-2.5 text-xs">
            <button
              type="button"
              disabled={activeModelIdx === 0}
              onClick={() => setActiveModelIdx((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-bg px-3 py-1.5 font-semibold text-ink transition hover:border-line-strong disabled:opacity-40"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Previous Model</span>
            </button>
            <span className="font-mono font-semibold text-ink-muted">
              Model {activeModelIdx + 1} of {guide.models.length}
            </span>
            <button
              type="button"
              disabled={activeModelIdx >= guide.models.length - 1}
              onClick={() =>
                setActiveModelIdx((i) =>
                  Math.min(guide.models.length - 1, i + 1)
                )
              }
              className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-bg px-3 py-1.5 font-semibold text-ink transition hover:border-line-strong disabled:opacity-40"
            >
              <span>Next Model</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </section>

      {/* =================================================================
          SECTION 5: DO'S & DON'TS + MARKING RUBRIC
         ================================================================= */}
      <section id="rubric" className="mt-12 scroll-mt-32">
        <div className="mb-4 flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-accent-border bg-accent-soft text-accent-text">
            <Award className="h-4 w-4" />
          </span>
          <div>
            <h2 className="text-xl font-bold text-ink">
              {lang === "bn"
                ? "৫. করণীয়-বর্জনীয় ও পরীক্ষকের নম্বর বণ্টন"
                : "5. Do's, Don'ts & Marking Rubric"}
            </h2>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {/* Do's */}
          <div className="writing-print-card rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.04] p-5">
            <h3 className="mb-3 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              <Check className="h-4 w-4" />
              {lang === "bn" ? "অবশ্যই করণীয় (Do's)" : "Do's (Must Follow)"}
            </h3>
            <ul className="space-y-2.5 text-xs leading-relaxed text-ink-body sm:text-sm">
              {guide.dos.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <BiText text={item} bnClassName="mt-0.5 text-xs text-ink-muted" />
                </li>
              ))}
            </ul>
          </div>

          {/* Don'ts */}
          <div className="writing-print-card rounded-2xl border border-rose-500/30 bg-rose-500/[0.04] p-5">
            <h3 className="mb-3 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
              <X className="h-4 w-4" />
              {lang === "bn" ? "বর্জনীয় ভুল (Don'ts)" : "Don'ts (Avoid These)"}
            </h3>
            <ul className="space-y-2.5 text-xs leading-relaxed text-ink-body sm:text-sm">
              {guide.donts.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                  <BiText text={item} bnClassName="mt-0.5 text-xs text-ink-muted" />
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Marking Rubric Table */}
        <div className="writing-print-card mt-4 overflow-hidden studio-bento rounded-2xl">
          <div className="border-b border-line bg-surface-subtle/50 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-ink">
            {lang === "bn"
              ? "পরীক্ষকের মূল্যায়ন ছক (Marking Rubric)"
              : "Examiner Scoring Rubric"}
          </div>
          <div className="divide-y divide-line">
            {guide.rubric.map((row, idx) => (
              <div
                key={idx}
                className="flex flex-col gap-1 px-4 py-3 text-xs sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <div className="flex items-center gap-2.5 sm:w-56 sm:shrink-0">
                  <span className="rounded-md bg-accent-soft px-2 py-0.5 font-mono text-[11px] font-bold text-accent-text">
                    {row.weight}
                  </span>
                  <span className="font-bold text-ink">
                    {lang === "bn" ? row.criterion.bn : row.criterion.en}
                  </span>
                </div>
                <div className="flex-1 text-ink-body">
                  <BiText
                    text={row.whatExaminersCheck}
                    bnClassName="mt-0.5 text-[11px] text-ink-muted"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 6: INTERACTIVE PRACTICE WORKBENCH (LIVE WORD COUNTER + CHECKLIST)
         ================================================================= */}
      <section
        id="practice"
        className="print-hidden mt-12 scroll-mt-32 studio-bento rounded-2xl p-5 shadow-2xs sm:p-6"
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-accent-border bg-accent-soft text-accent-text">
              <PenTool className="h-4 w-4" />
            </span>
            <div>
              <h2 className="text-lg font-bold text-ink">
                {lang === "bn"
                  ? "৬. ইন্টারঅ্যাক্টিভ অনুশীলন স্টুডিও"
                  : "6. Interactive Writing Practice Studio"}
              </h2>
              <p className="text-xs text-ink-muted">
                {lang === "bn"
                  ? "নিচে অনুশীলন করুন—আপনার খসড়া স্বয়ংক্রিয়ভাবে ব্রাউজারে সংরক্ষিত থাকবে।"
                  : "Draft your response below with live word-limit tracking and auto-save."}
              </p>
            </div>
          </div>

          {guide.practicePrompts.length > 1 && (
            <div className="inline-flex rounded-xl border border-line bg-bg p-0.5">
              {guide.practicePrompts.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActivePromptIdx(idx)}
                  className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                    activePromptIdx === idx
                      ? "bg-accent text-accent-fg shadow-2xs"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  Prompt {idx + 1}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Active Practice Prompt */}
        {activePrompt && (
          <div className="mb-4 rounded-xl border border-line bg-bg p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-accent-text">
              {lang === "bn" ? activePrompt.title.bn : activePrompt.title.en}
            </p>
            <div className="mt-1.5 text-sm leading-relaxed text-ink">
              <BiText
                text={activePrompt.prompt}
                bnClassName="mt-1 text-xs text-ink-muted"
              />
            </div>
            {activePrompt.hints && activePrompt.hints.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {activePrompt.hints.map((hint, i) => (
                  <span
                    key={i}
                    className="rounded-md border border-line bg-surface px-2 py-0.5 text-[11px] text-ink-muted"
                  >
                    • {hint}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Live Writing Textarea */}
        <div>
          <textarea
            value={draft}
            onChange={(e) => handleDraftChange(e.target.value)}
            rows={10}
            placeholder={
              lang === "bn"
                ? "এখানে আপনার লেখা শুরু করুন... (শব্দসংখ্যা স্বয়ংক্রিয়ভাবে গণনা হবে)"
                : `Start drafting your ${guide.title.en.toLowerCase()} here... (auto-saved locally)`
            }
            aria-label="Writing practice draft editor"
            className="w-full rounded-xl border border-line bg-bg p-4 text-sm leading-relaxed text-ink outline-none transition placeholder:text-ink-muted focus:border-accent-border"
          />

          {/* Live Word Count & Target Meter */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono font-bold ${
                  stats.words === 0
                    ? "border-line bg-bg text-ink-muted"
                    : inRange
                      ? "border-emerald-500/40 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300"
                      : overRange
                        ? "border-rose-500/40 bg-rose-500/10 text-rose-600 dark:text-rose-400"
                        : "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300"
                }`}
              >
                {stats.words} words
                <span className="font-normal opacity-80">
                  (target {guide.targetMinWords}–{guide.targetMaxWords})
                </span>
              </span>
              <span className="font-mono text-ink-muted">
                {stats.sentences} sentences · {stats.chars} chars
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                disabled={!draft.trim()}
                onClick={handleDownloadDraft}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-bg px-3 text-xs font-semibold text-ink-body transition hover:border-line-strong hover:text-ink disabled:opacity-45"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{lang === "bn" ? "ডাউনলোড (.txt)" : "Download .txt"}</span>
              </button>
              <button
                type="button"
                disabled={!draft.trim()}
                onClick={handleCopyDraft}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-bg px-3 text-xs font-semibold text-ink-body transition hover:border-line-strong hover:text-ink disabled:opacity-45"
              >
                {copiedDraft ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Draft</span>
                  </>
                )}
              </button>
              {draft.length > 0 && (
                <button
                  type="button"
                  onClick={() => handleDraftChange("")}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-bg px-3 text-xs font-medium text-ink-muted transition hover:border-rose-500/40 hover:text-rose-600 dark:hover:text-rose-600 dark:text-rose-400"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Clear</span>
                </button>
              )}
            </div>
          </div>

          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-subtle">
            <div
              style={{ width: `${progressWidth}%` }}
              className={`h-full rounded-full transition-all duration-200 ${
                inRange
                  ? "bg-emerald-500"
                  : overRange
                    ? "bg-rose-500"
                    : "bg-accent"
              }`}
            />
          </div>
        </div>

        {/* Gemini AI Rubric Evaluator */}
        <WritingAiFeedbackPanel
          slug={guide.slug}
          guideTitle={guide.title.en}
          draft={draft}
          promptTitle={activePrompt?.title.en}
          promptText={activePrompt?.prompt.en}
        />

        {/* Interactive Pre-Submission Self-Check Checklist */}
        <div className="mt-6 rounded-xl border border-line bg-bg p-4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ink">
              <ClipboardCheck className="h-4 w-4 text-accent-text" />
              {lang === "bn"
                ? "জমা দেওয়ার আগে নিজেকে যাচাই করুন"
                : "Pre-Submission Self-Check"}
            </span>
            <span className="font-mono text-xs font-bold text-accent-text">
              {checkedCount}/{guide.checklist.length}
            </span>
          </div>

          <div className="space-y-2">
            {guide.checklist.map((item, idx) => {
              const checked = Boolean(checkedItems[idx]);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() =>
                    setCheckedItems((prev) => ({
                      ...prev,
                      [idx]: !prev[idx],
                    }))
                  }
                  aria-pressed={checked}
                  className={`flex w-full items-start gap-2.5 rounded-xl border px-3 py-2 text-left text-xs transition ${
                    checked
                      ? "border-emerald-500/40 bg-emerald-500/[0.08] text-ink"
                      : "border-line bg-surface text-ink-body hover:border-line-strong"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded ${
                      checked
                        ? "bg-emerald-600 text-white"
                        : "border border-line-strong"
                    }`}
                  >
                    {checked && <Check className="h-3 w-3" />}
                  </span>
                  <BiText
                    text={item}
                    bnClassName="mt-0.5 text-[11px] text-ink-muted"
                  />
                </button>
              );
            })}
          </div>

          {checkedCount === guide.checklist.length && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2.5 text-xs font-semibold text-emerald-900 dark:text-emerald-200">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4" />
                Every quality check passed! Ready to mark this format mastered.
              </span>
              {!isMastered && (
                <button
                  type="button"
                  onClick={toggleMastered}
                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1 text-white transition hover:bg-emerald-700"
                >
                  <Sparkles className="h-3 w-3" />
                  Mark Mastered
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Prev / Next Writing Guide Pagination */}
      <nav
        aria-label="Writing guide navigation"
        className="print-hidden mt-12 grid gap-3 border-t border-line pt-6 sm:grid-cols-2"
      >
        {prev ? (
          <Link
            href={`/writing/${prev.slug}`}
            className="group flex min-h-[68px] items-center gap-3 studio-bento rounded-2xl p-4 shadow-2xs transition hover:border-accent-border hover:bg-accent-soft/40"
          >
            <ArrowLeft className="h-4 w-4 shrink-0 text-accent-text transition-transform group-hover:-translate-x-0.5" />
            <div className="min-w-0">
              <p className="text-xs text-ink-muted">
                Previous · Writing {prev.number}
              </p>
              <p className="truncate text-sm font-semibold text-ink">
                {lang === "bn" ? prev.title.bn : prev.title.en}
              </p>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {next && (
          <Link
            href={`/writing/${next.slug}`}
            className="group flex min-h-[68px] items-center justify-end gap-3 studio-bento rounded-2xl p-4 text-right shadow-2xs transition hover:border-accent-border hover:bg-accent-soft/40"
          >
            <div className="min-w-0">
              <p className="text-xs text-ink-muted">
                Up Next · Writing {next.number}
              </p>
              <p className="truncate text-sm font-semibold text-ink">
                {lang === "bn" ? next.title.bn : next.title.en}
              </p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-accent-text transition-transform group-hover:translate-x-0.5" />
          </Link>
        )}
      </nav>
    </main>
  );
}
