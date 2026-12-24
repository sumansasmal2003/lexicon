"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import React, { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  BookmarkCheck,
  CheckCircle2,
  Clock,
  Download,
  Layers,
  Play,
  Printer,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
  X,
  XCircle,
} from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { BiText } from "./BiText";
import { StudioCornerTicks, StudioPageGraphic } from "./StudioGraphics";
import { FlashcardModal, FlashcardItem } from "./FlashcardModal";
import { showToast } from "./StudioToast";
import type { ExamBankData, ExamQuestion } from "@/curriculum/exam-types";
import {
  MISTAKES_UPDATED_EVENT,
  MistakeRecord,
  STREAK_TARGET,
  Sm2Quality,
  clearAllMistakes,
  formatDueStatus,
  getMistakeMap,
  isMistakeDue,
  recordMistake,
  recordMistakeRetrySuccess,
  recordMistakeSm2Review,
  removeMistake,
} from "@/lib/mistake-store";
import { recordStudyActivity } from "@/lib/study-stats";

const OPTION_LETTERS = ["A", "B", "C", "D", "E", "F"];

function csvEscape(value: string | number | undefined): string {
  const s = String(value ?? "");
  if (/[",\r\n]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

interface HydratedMistake {
  record: MistakeRecord;
  question: ExamQuestion;
}

function MistakeNotebookInner({ bank }: { bank: ExamBankData }) {
  const { lang } = useLanguage();
  const searchParams = useSearchParams();
  const urlWantsDue = searchParams.get("filter") === "due";
  const [mistakeMap, setMistakeMap] = useState<Record<string, MistakeRecord>>(
    {}
  );
  const [nowMs, setNowMs] = useState<number>(0);
  const [stageFilter, setStageFilter] = useState<string>("all");
  const [sourceFilter, setSourceFilter] = useState<"all" | "drill" | "mock">(
    "all"
  );
  const [dueOnlyOverride, setDueOnlyOverride] = useState<boolean | null>(null);
  const dueOnly = dueOnlyOverride ?? urlWantsDue;
  const [query, setQuery] = useState("");
  const [sessionAnswers, setSessionAnswers] = useState<Record<string, number>>(
    {}
  );
  const [clearedBannerIds, setClearedBannerIds] = useState<string[]>([]);
  const [flashOpen, setFlashOpen] = useState(false);

  const questionById = useMemo(() => {
    const map = new Map<string, ExamQuestion>();
    for (const q of bank.questions) map.set(q.id, q);
    return map;
  }, [bank.questions]);

  const sync = useCallback(() => {
    setNowMs(new Date().getTime());
    setMistakeMap(getMistakeMap());
  }, []);

  useEffect(() => {
    const id = window.setTimeout(sync, 0);
    window.addEventListener(MISTAKES_UPDATED_EVENT, sync);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener(MISTAKES_UPDATED_EVENT, sync);
    };
  }, [sync]);

  const allMistakes = useMemo<HydratedMistake[]>(() => {
    return Object.values(mistakeMap)
      .map((record) => {
        const question = questionById.get(record.questionId);
        return question ? { record, question } : null;
      })
      .filter((x): x is HydratedMistake => Boolean(x))
      .sort((a, b) => {
        const aDue = isMistakeDue(a.record, nowMs);
        const bDue = isMistakeDue(b.record, nowMs);
        if (aDue !== bDue) return aDue ? -1 : 1;
        return (a.record.dueAt ?? a.record.lastMissedAt) - (b.record.dueAt ?? b.record.lastMissedAt);
      });
  }, [mistakeMap, questionById, nowMs]);

  const dueCount = useMemo(
    () => allMistakes.filter((m) => isMistakeDue(m.record, nowMs)).length,
    [allMistakes, nowMs]
  );

  const qLower = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    return allMistakes.filter(({ record, question }) => {
      if (dueOnly && !isMistakeDue(record, nowMs)) return false;
      if (stageFilter !== "all" && question.stageSlug !== stageFilter)
        return false;
      if (sourceFilter !== "all" && record.source !== sourceFilter)
        return false;
      if (!qLower) return true;
      return (
        question.prompt.en.toLowerCase().includes(qLower) ||
        question.prompt.bn.toLowerCase().includes(qLower) ||
        question.lessonTitle.en.toLowerCase().includes(qLower) ||
        question.lessonTitle.bn.toLowerCase().includes(qLower) ||
        question.lessonNumber.includes(qLower)
      );
    });
  }, [allMistakes, dueOnly, nowMs, stageFilter, sourceFilter, qLower]);

  const flashCards = useMemo<FlashcardItem[]>(
    () =>
      filtered.map(({ question, record }) => ({
        id: question.id,
        badge: `Ch. ${question.lessonNumber} · Missed ${record.wrongCount}x`,
        front: lang === "bn" ? question.prompt.bn : question.prompt.en,
        frontSub: lang === "both" ? question.prompt.bn : question.lessonTitle.en,
        backTitle: question.options[question.correctIndex] ?? "",
        backDetail: lang === "bn" ? question.explanation.bn : question.explanation.en,
        speakText: question.options[question.correctIndex] ?? "",
      })),
    [filtered, lang]
  );

  const handleRetryOption = (item: HydratedMistake, optIdx: number) => {
    const qId = item.question.id;
    if (sessionAnswers[qId] !== undefined) return;
    setSessionAnswers((prev) => ({ ...prev, [qId]: optIdx }));

    if (optIdx === item.question.correctIndex) {
      const { cleared, intervalDays } = recordMistakeRetrySuccess(qId);
      recordStudyActivity(1);
      if (cleared) {
        setClearedBannerIds((prev) => [...prev, qId]);
        showToast("Mastered! Removed from Mistake Notebook", "success");
      } else {
        showToast(`1/2 streak · SM-2 scheduled in ${intervalDays}d!`);
      }
    } else {
      recordMistake(qId, item.question.lessonKey, optIdx, item.record.source);
    }
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-12">
      {/* Header */}
      <header className="studio-bento relative overflow-hidden rounded-3xl p-6 shadow-2xs sm:p-8">
        <StudioCornerTicks className="print-hidden" />
        <StudioPageGraphic
          variant="mistakes"
          className="print-hidden pointer-events-none absolute -right-4 bottom-2 hidden h-48 w-68 opacity-55 lg:block"
        />
        <div className="relative z-10 flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-500/35 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-700 dark:text-amber-300">
              <BookmarkCheck className="h-3.5 w-3.5" />
              <span>
                {lang === "bn"
                  ? "অটো-ক্যাপচার্ড অ্যাক্টিভ রিকল কিউ"
                  : "Auto-Captured Active Recall Queue"}
              </span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-4xl">
              <BiText
                text={{
                  en: "Mistake Notebook",
                  bn: "ভুলের খাতা (Mistake Notebook)",
                }}
                bnClassName="mt-2 text-lg sm:text-xl font-semibold text-ink-body"
              />
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-ink-body">
              {lang === "bn"
                ? `যেকোনো পাঠের অনুশীলনী বা মক টেস্টে ভুল করা প্রশ্ন এখানে স্বয়ংক্রিয়ভাবে জমা হয়। পরপর ${STREAK_TARGET} বার সঠিক উত্তর দিলে প্রশ্নটি মাস্টার্ড হয়ে তালিকা থেকে সরে যাবে।`
                : `Every wrong answer from lesson drills or timed mock tests is captured here automatically. Answer a question correctly ${STREAK_TARGET} times in a row to graduate it out of your notebook.`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {filtered.length > 0 && (
              <button
                type="button"
                onClick={() => setFlashOpen(true)}
                className="studio-btn-secondary inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs font-semibold transition"
              >
                <Layers className="h-3.5 w-3.5" />
                <span>{lang === "bn" ? "ফ্ল্যাশকার্ড" : `Flashcards (${filtered.length})`}</span>
              </button>
            )}
            {filtered.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  const headers = [
                    "Stage",
                    "Chapter",
                    "Question (EN)",
                    "Question (BN)",
                    "Correct Answer",
                    "Last Picked",
                    "Wrong Count",
                    "Clear Streak",
                    "Source",
                    "Explanation (EN)",
                  ];
                  const rows = filtered.map(({ record, question }) => [
                    `Stage ${question.stageNumber}`,
                    `Ch. ${question.lessonNumber}: ${question.lessonTitle.en}`,
                    question.prompt.en,
                    question.prompt.bn,
                    question.options[question.correctIndex] ?? "",
                    question.options[record.lastPickedIndex] ?? "",
                    record.wrongCount,
                    `${record.clearStreak}/${STREAK_TARGET}`,
                    record.source,
                    question.explanation.en,
                  ]);
                  const csv =
                    "\uFEFF" +
                    [headers, ...rows]
                      .map((r) => r.map(csvEscape).join(","))
                      .join("\r\n");
                  const blob = new Blob([csv], {
                    type: "text/csv;charset=utf-8",
                  });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement("a");
                  a.href = url;
                  a.download = `lexicon-mistakes-${new Date().toISOString().slice(0, 10)}.csv`;
                  document.body.appendChild(a);
                  a.click();
                  a.remove();
                  URL.revokeObjectURL(url);
                  showToast(
                    lang === "bn"
                      ? `${filtered.length}টি প্রশ্ন CSV-তে এক্সপোর্ট হয়েছে`
                      : `Exported ${filtered.length} mistakes as CSV`,
                    "success"
                  );
                }}
                className="print-hidden inline-flex h-10 items-center gap-1.5 rounded-xl border border-line bg-bg px-3.5 text-xs font-semibold text-ink transition hover:border-line-strong hover:bg-surface-hover"
              >
                <Download className="h-3.5 w-3.5" />
                <span>CSV</span>
              </button>
            )}
            {filtered.length > 0 && (
              <button
                type="button"
                onClick={() => window.print()}
                className="print-hidden inline-flex h-10 items-center gap-1.5 rounded-xl border border-line bg-bg px-3.5 text-xs font-semibold text-ink transition hover:border-line-strong hover:bg-surface-hover"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print</span>
              </button>
            )}
            {allMistakes.length > 0 && (
              <Link
                href="/mock-test?mode=mistakes"
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-accent px-4 text-xs font-semibold text-accent-fg shadow-xs transition hover:bg-accent-hover"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>
                  {lang === "bn"
                    ? "ভুলগুলো নিয়ে মক টেস্ট দিন"
                    : "Retest All as Mock Exam"}
                </span>
              </Link>
            )}
            {allMistakes.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  clearAllMistakes();
                  setSessionAnswers({});
                  setClearedBannerIds([]);
                }}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-line bg-bg px-3.5 text-xs font-semibold text-ink-muted transition hover:border-rose-500/40 hover:text-rose-600 dark:hover:text-rose-600 dark:text-rose-400"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Clear All</span>
              </button>
            )}
          </div>
        </div>

        {/* Metrics Row */}
        <div className="mt-6 grid grid-cols-2 gap-3 border-t border-line pt-5 sm:grid-cols-4 sm:max-w-2xl">
          <div className="rounded-xl border border-line bg-bg px-3.5 py-2.5">
            <div className="font-mono text-xl font-bold text-ink">
              {allMistakes.length}
            </div>
            <div className="text-[11px] text-ink-muted">Active Queue</div>
          </div>
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/[0.06] px-3.5 py-2.5">
            <div className="font-mono text-xl font-bold text-amber-700 dark:text-amber-300">
              {dueCount}
            </div>
            <div className="text-[11px] text-ink-muted">SM-2 Due Today</div>
          </div>
          <div className="rounded-xl border border-line bg-bg px-3.5 py-2.5">
            <div className="font-mono text-xl font-bold text-ink">
              {allMistakes.filter((m) => m.record.clearStreak === 1).length}
            </div>
            <div className="text-[11px] text-ink-muted">1/2 Ready to Clear</div>
          </div>
          <div className="rounded-xl border border-line bg-bg px-3.5 py-2.5">
            <div className="font-mono text-xl font-bold text-emerald-700 dark:text-emerald-300">
              {clearedBannerIds.length}
            </div>
            <div className="text-[11px] text-ink-muted">Mastered Today</div>
          </div>
        </div>
      </header>

      {clearedBannerIds.length > 0 && (
        <div
          role="status"
          aria-live="polite"
          className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-xs font-semibold text-emerald-900 dark:text-emerald-200"
        >
          <span className="inline-flex items-center gap-2">
            <Sparkles className="h-4 w-4 shrink-0" />
            Graduated {clearedBannerIds.length} question
            {clearedBannerIds.length > 1 ? "s" : ""} out of your Mistake
            Notebook after 2 consecutive correct recalls!
          </span>
          <button
            type="button"
            onClick={() => setClearedBannerIds([])}
            aria-label="Dismiss notice"
            className="rounded p-1 hover:bg-emerald-500/15"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Filter Bar */}
      {allMistakes.length > 0 && (
        <section className="mt-6 space-y-3 studio-bento rounded-2xl p-4 shadow-2xs">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search missed questions or chapters..."
                className="w-full rounded-xl border border-line bg-bg py-2 pl-9 pr-9 text-xs text-ink outline-none placeholder:text-ink-muted focus:border-accent-border sm:text-sm"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear filter"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-ink-muted hover:text-ink"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="inline-flex rounded-xl border border-line bg-bg p-0.5">
              {(
                [
                  { key: "all", label: "All Sources" },
                  { key: "drill", label: "Lesson Drills" },
                  { key: "mock", label: "Mock Tests" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setSourceFilter(tab.key)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    sourceFilter === tab.key
                      ? "bg-accent text-accent-fg shadow-2xs"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
            <button
              type="button"
              onClick={() => setDueOnlyOverride(!dueOnly)}
              aria-pressed={dueOnly}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1 text-xs font-semibold transition ${
                dueOnly
                  ? "border-amber-500/50 bg-amber-500/15 text-amber-800 dark:text-amber-200"
                  : "border-line bg-bg text-ink-muted hover:text-ink"
              }`}
            >
              <Clock className="h-3 w-3" />
              <span>
                {lang === "bn" ? `আজ বাকি (${dueCount})` : `Due Today (${dueCount})`}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setStageFilter("all")}
              className={`shrink-0 rounded-lg border px-3 py-1 text-xs font-semibold transition ${
                stageFilter === "all"
                  ? "border-accent-border bg-accent-soft text-accent-text"
                  : "border-line bg-bg text-ink-muted hover:text-ink"
              }`}
            >
              All Stages ({allMistakes.length})
            </button>
            {bank.stages.map((st) => {
              const count = allMistakes.filter(
                (m) => m.question.stageSlug === st.slug
              ).length;
              if (count === 0) return null;
              return (
                <button
                  key={st.slug}
                  type="button"
                  onClick={() => setStageFilter(st.slug)}
                  className={`shrink-0 rounded-lg border px-3 py-1 text-xs font-medium transition ${
                    stageFilter === st.slug
                      ? "border-accent-border bg-accent-soft font-semibold text-accent-text"
                      : "border-line bg-bg text-ink-muted hover:text-ink"
                  }`}
                >
                  S{st.number} ({count})
                </button>
              );
            })}

            {Object.keys(sessionAnswers).length > 0 && (
              <button
                type="button"
                onClick={() => setSessionAnswers({})}
                className="ml-auto inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-accent-text hover:bg-accent-soft"
              >
                <RotateCcw className="h-3 w-3" />
                Retry Answered Cards
              </button>
            )}
          </div>
        </section>
      )}

      {/* Empty State */}
      {allMistakes.length === 0 ? (
        <div className="mt-8 studio-bento rounded-2xl p-12 text-center shadow-2xs">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h2 className="mt-4 text-lg font-bold text-ink">
            {lang === "bn"
              ? "আপনার ভুলের খাতা সম্পূর্ণ পরিষ্কার!"
              : "Your Mistake Notebook Is Clean!"}
          </h2>
          <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-ink-muted sm:text-sm">
            {lang === "bn"
              ? "একটি টাইমড মক টেস্ট দিন অথবা যেকোনো অধ্যায়ের অনুশীলনী সমাধান করুন—যেকোনো ভুল উত্তর এখানে স্বয়ংক্রিয়ভাবে সংরক্ষিত হবে।"
              : "Take a timed mock test or practice any chapter drill—any question you miss will automatically appear here for focused active recall."}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/mock-test"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-xs font-semibold text-accent-fg shadow-xs transition hover:bg-accent-hover"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              Take a Timed Mock Test
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-bg px-5 py-2.5 text-xs font-semibold text-ink transition hover:border-line-strong"
            >
              Browse All 60 Chapters
            </Link>
          </div>
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-6 studio-bento rounded-2xl p-10 text-center">
          <p className="text-sm font-semibold text-ink">
            No missed questions match this filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setStageFilter("all");
              setSourceFilter("all");
              setDueOnlyOverride(false);
              setQuery("");
            }}
            className="mt-3 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-accent-fg"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {filtered.map((item) => {
            const { record, question } = item;
            const picked = sessionAnswers[question.id];
            const answered = picked !== undefined;
            const isCorrect = picked === question.correctIndex;

            return (
              <article
                key={question.id}
                className="studio-bento rounded-2xl p-5 shadow-2xs"
              >
                {/* Card Header */}
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md border border-accent-border bg-accent-soft px-2 py-0.5 font-mono text-[11px] font-bold text-accent-text">
                      S{question.stageNumber} · Ch. {question.lessonNumber}
                    </span>
                    <span className="rounded-md bg-rose-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-rose-600 dark:text-rose-400">
                      Missed ×{record.wrongCount}
                    </span>
                    <span className="rounded-md border border-line bg-bg px-2 py-0.5 font-mono text-[11px] font-semibold text-ink-muted">
                      Recall: {record.clearStreak}/{STREAK_TARGET}
                    </span>
                    <span className="rounded-md bg-surface-subtle px-2 py-0.5 text-[10.5px] font-medium capitalize text-ink-muted">
                      From {record.source}
                    </span>
                    {(() => {
                      const dueInfo = formatDueStatus(record, lang, nowMs);
                      return (
                        <span
                          title={`SM-2 Ease: ${(record.easeFactor ?? 2.5).toFixed(2)}`}
                          className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[10.5px] font-semibold ${
                            dueInfo.isDue
                              ? "border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-300"
                              : "border-line bg-bg text-ink-muted"
                          }`}
                        >
                          <Clock className="h-2.5 w-2.5" />
                          {dueInfo.label}
                        </span>
                      );
                    })()}
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      href={`/lessons/${question.stageSlug}/${question.lessonSlug}`}
                      className="inline-flex items-center gap-1 font-semibold text-accent-text hover:underline"
                    >
                      <span className="max-w-[180px] truncate">
                        {lang === "bn"
                          ? question.lessonTitle.bn
                          : question.lessonTitle.en}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => removeMistake(question.id)}
                      title="Mark as mastered and remove"
                      aria-label="Remove from mistake notebook"
                      className="rounded-lg border border-line bg-bg p-1.5 text-ink-muted transition hover:border-rose-500/40 hover:text-rose-600 dark:hover:text-rose-600 dark:text-rose-400"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Question Prompt */}
                <div className="text-sm font-semibold text-ink sm:text-base">
                  <BiText
                    text={question.prompt}
                    bnClassName="mt-1 text-xs font-normal text-ink-muted"
                  />
                </div>

                {/* Interactive Retry Options */}
                <div className="mt-4 grid gap-2">
                  {question.options.map((opt, oIdx) => {
                    let cls =
                      "border-line bg-bg text-ink-body hover:border-line-strong hover:text-ink";
                    if (answered) {
                      if (oIdx === question.correctIndex) {
                        cls =
                          "border-emerald-500/75 bg-emerald-500/12 text-emerald-900 dark:text-emerald-200 font-medium bg-emerald-500/15 text-emerald-950 dark:text-emerald-100";
                      } else if (oIdx === picked) {
                        cls =
                          "border-rose-500/75 bg-rose-500/15 text-rose-950 dark:text-rose-100";
                      } else {
                        cls = "border-line bg-bg/50 text-ink-muted opacity-60";
                      }
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={answered}
                        onClick={() => handleRetryOption(item, oIdx)}
                        className={`flex min-h-[44px] items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${cls}`}
                      >
                        <span className="flex items-baseline gap-2.5">
                          <span className="font-mono text-xs font-bold opacity-65">
                            {OPTION_LETTERS[oIdx] ?? oIdx + 1}.
                          </span>
                          <span>{opt}</span>
                        </span>
                        {answered && oIdx === question.correctIndex && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                        )}
                        {answered &&
                          oIdx === picked &&
                          oIdx !== question.correctIndex && (
                            <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                          )}
                      </button>
                    );
                  })}
                </div>

                {/* Post-Retry Explanation */}
                {answered && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`mt-3 rounded-xl border px-3.5 py-2.5 text-xs ${
                      isCorrect
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200"
                        : "border-line bg-bg text-ink-body"
                    }`}
                  >
                    <BiText
                      text={question.explanation}
                      bnClassName="mt-1 opacity-85"
                    />
                    <p className="mt-2 font-semibold">
                      {isCorrect
                        ? `Great recall! Streak is now ${record.clearStreak}/${STREAK_TARGET} — answer it right once more in a fresh pass to clear it permanently.`
                        : "Streak reset to 0/2 — review the explanation above and retry later."}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
      <FlashcardModal
        open={flashOpen}
        onClose={() => setFlashOpen(false)}
        title={lang === "bn" ? "SM-2 ফ্ল্যাশকার্ড রিভিউ" : "SM-2 Spaced Repetition Flashcards"}
        cards={flashCards}
        onRateSm2={(cardId: string, quality: Sm2Quality) => {
          const res = recordMistakeSm2Review(cardId, quality);
          recordStudyActivity(1);
          if (res.cleared) {
            setClearedBannerIds((prev) =>
              prev.includes(cardId) ? prev : [...prev, cardId]
            );
            showToast("Graduated via SM-2 mastery!", "success");
          } else if (quality === 1) {
            showToast("Reset to review again today");
          } else {
            showToast(`Scheduled next review in ${res.intervalDays}d`);
          }
        }}
      />
    </main>
  );
}

export function MistakeNotebook({ bank }: { bank: ExamBankData }) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-12">
          <div className="studio-bento h-48 animate-pulse rounded-2xl" />
        </main>
      }
    >
      <MistakeNotebookInner bank={bank} />
    </Suspense>
  );
}
