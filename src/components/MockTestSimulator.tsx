"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import React, {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookmarkCheck,
  CheckCircle2,
  Clock,
  Eraser,
  Flag,
  History,
  LayoutGrid,
  Pause,
  Play,
  RotateCcw,
  Send,
  Timer,
  Trash2,
  X,
  XCircle,
} from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { StudioCornerTicks, StudioPageGraphic } from "./StudioGraphics";
import { BiText } from "./BiText";
import { MockScoreSparkline } from "./MockScoreSparkline";
import { recordStudyActivity } from "@/lib/study-stats";
import { showToast } from "./StudioToast";
import type { ExamBankData, ExamQuestion } from "@/curriculum/exam-types";
import {
  MISTAKES_UPDATED_EVENT,
  MockAttemptSummary,
  clearMockHistory,
  getMistakeMap,
  getMockHistory,
  recordMistake,
  saveMockAttempt,
} from "@/lib/mistake-store";

type ExamPhase = "setup" | "running" | "results";
type ExamScope = "all" | "mistakes" | string;
type PaceMode = "fast" | "standard" | "relaxed" | "untimed";
type ReviewFilter = "all" | "wrong" | "correct" | "skipped";

const OPTION_LETTERS = ["A", "B", "C", "D", "E", "F"];
const QUESTION_COUNTS = [10, 15, 25, 30, 50] as const;

const PACE_OPTIONS: {
  key: PaceMode;
  en: string;
  bn: string;
  secPerQ: number;
}[] = [
  { key: "fast", en: "Fast (30s/Q)", bn: "দ্রুত (৩০ সে.)", secPerQ: 30 },
  { key: "standard", en: "Standard (45s/Q)", bn: "আদর্শ (৪৫ সে.)", secPerQ: 45 },
  { key: "relaxed", en: "Relaxed (60s/Q)", bn: "সহজ (৬০ সে.)", secPerQ: 60 },
  { key: "untimed", en: "Untimed", bn: "সময়সীমাহীন", secPerQ: 0 },
];

const NEGATIVE_MARK_OPTIONS: {
  value: number;
  label: string;
  desc: string;
}[] = [
  { value: 0, label: "No Negative (0)", desc: "Standard practice" },
  { value: 0.25, label: "−0.25 / wrong", desc: "SSC / RRB / Banking" },
  { value: 0.33, label: "−0.33 / wrong", desc: "WBCS / UPSC style" },
];

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function formatDateShort(ts: number): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(ts));
  } catch {
    return "";
  }
}

function MockTestParamsSync({
  validStageSlugs,
  onSync,
}: {
  validStageSlugs: string[];
  onSync: (scope: ExamScope) => void;
}) {
  const searchParams = useSearchParams();
  const mode = searchParams.get("mode");
  const stage = searchParams.get("stage");

  useEffect(() => {
    if (mode === "mistakes") {
      onSync("mistakes");
    } else if (stage && validStageSlugs.includes(stage)) {
      onSync(stage);
    }
  }, [mode, stage, validStageSlugs, onSync]);

  return null;
}

export function MockTestSimulator({ bank }: { bank: ExamBankData }) {
  const { lang } = useLanguage();

  // Setup state
  const [phase, setPhase] = useState<ExamPhase>("setup");
  const [scope, setScope] = useState<ExamScope>("all");
  const stageSlugs = useMemo(
    () => bank.stages.map((s) => s.slug),
    [bank.stages]
  );
  const [questionCount, setQuestionCount] = useState<number>(25);
  const [pace, setPace] = useState<PaceMode>("standard");
  const [negativeMark, setNegativeMark] = useState<number>(0.25);

  // Stored data hydrated on client
  const [mistakeIds, setMistakeIds] = useState<string[]>([]);
  const [history, setHistory] = useState<MockAttemptSummary[]>([]);

  // Active exam state
  const [examQuestions, setExamQuestions] = useState<ExamQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [marked, setMarked] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [paused, setPaused] = useState(false);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);
  const [mobilePaletteOpen, setMobilePaletteOpen] = useState(false);

  // Post-exam review state
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>("all");
  const [lastSummary, setLastSummary] = useState<MockAttemptSummary | null>(
    null
  );

  // Refs for clean timer auto-submit without redundant effect churn
  const submittedRef = useRef(false);
  const latestAnswersRef = useRef(answers);
  const latestElapsedRef = useRef(elapsedSec);

  useEffect(() => {
    latestAnswersRef.current = answers;
  }, [answers]);

  useEffect(() => {
    latestElapsedRef.current = elapsedSec;
  }, [elapsedSec]);

  const syncStorage = useCallback(() => {
    setMistakeIds(Object.keys(getMistakeMap()));
    setHistory(getMockHistory());
  }, []);

  useEffect(() => {
    const id = window.setTimeout(syncStorage, 0);
    window.addEventListener(MISTAKES_UPDATED_EVENT, syncStorage);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener(MISTAKES_UPDATED_EVENT, syncStorage);
    };
  }, [syncStorage]);

  // Pool of available questions for the currently selected scope
  const availablePool = useMemo(() => {
    if (scope === "mistakes") {
      const idSet = new Set(mistakeIds);
      return bank.questions.filter((q) => idSet.has(q.id));
    }
    if (scope === "all") {
      return bank.questions;
    }
    return bank.questions.filter((q) => q.stageSlug === scope);
  }, [bank.questions, scope, mistakeIds]);

  const effectiveCount = Math.min(questionCount, availablePool.length);
  const selectedPace =
    PACE_OPTIONS.find((p) => p.key === pace) ?? PACE_OPTIONS[1];
  const plannedSeconds = selectedPace.secPerQ * effectiveCount;

  const scopeDisplayLabel = useMemo(() => {
    if (scope === "all") return "Full Syllabus (Stages 1–7)";
    if (scope === "mistakes") return "Mistake Notebook Drill";
    const st = bank.stages.find((s) => s.slug === scope);
    return st ? `Stage ${st.number}: ${st.title.en}` : "Custom Exam";
  }, [scope, bank.stages]);

  const finalizeExam = useCallback(
    (
      questions: ExamQuestion[],
      finalAnswers: Record<string, number>,
      durationSeconds: number
    ) => {
      if (submittedRef.current) return;
      submittedRef.current = true;

      let correct = 0;
      let wrong = 0;
      let skipped = 0;

      for (const q of questions) {
        const picked = finalAnswers[q.id];
        if (picked === undefined) {
          skipped++;
        } else if (picked === q.correctIndex) {
          correct++;
        } else {
          wrong++;
          recordMistake(q.id, q.lessonKey, picked, "mock");
        }
      }

      const attempted = correct + wrong;
      const rawNet = correct - wrong * negativeMark;
      const netScore = Math.round(rawNet * 100) / 100;
      const accuracyPct =
        attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

      const summary: MockAttemptSummary = {
        id: `mock-${Date.now()}`,
        timestamp: Date.now(),
        scopeLabel: scopeDisplayLabel,
        totalQuestions: questions.length,
        attempted,
        correct,
        wrong,
        skipped,
        negativeMark,
        netScore,
        maxScore: questions.length,
        accuracyPct,
        durationSec: durationSeconds,
      };

      saveMockAttempt(summary);
      recordStudyActivity(2);
      showToast(`Mock graded: ${summary.netScore}/${summary.maxScore} (${summary.accuracyPct}%)`, "success");
      setLastSummary(summary);
      setHistory(getMockHistory());
      setMistakeIds(Object.keys(getMistakeMap()));
      setConfirmSubmitOpen(false);
      setMobilePaletteOpen(false);
      setReviewFilter(wrong > 0 ? "wrong" : "all");
      setPhase("results");
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [negativeMark, scopeDisplayLabel]
  );

  // Start Exam Handler
  const startExam = () => {
    if (availablePool.length === 0) return;

    let selected: ExamQuestion[];
    if (scope === "all" && effectiveCount >= 14) {
      // Stratified sampling across all 7 stages so every full mock feels balanced
      const perStageTarget = Math.max(1, Math.floor(effectiveCount / 7));
      const picked: ExamQuestion[] = [];
      const pickedIds = new Set<string>();

      for (const st of bank.stages) {
        const stPool = shuffleArray(
          availablePool.filter((q) => q.stageSlug === st.slug)
        );
        for (const q of stPool.slice(0, perStageTarget)) {
          picked.push(q);
          pickedIds.add(q.id);
        }
      }

      const remaining = shuffleArray(
        availablePool.filter((q) => !pickedIds.has(q.id))
      );
      while (picked.length < effectiveCount && remaining.length > 0) {
        picked.push(remaining.pop()!);
      }
      selected = shuffleArray(picked);
    } else {
      selected = shuffleArray(availablePool).slice(0, effectiveCount);
    }

    submittedRef.current = false;
    latestAnswersRef.current = {};
    latestElapsedRef.current = 0;

    setExamQuestions(selected);
    setCurrentIdx(0);
    setAnswers({});
    setMarked({});
    setPaused(false);
    setElapsedSec(0);
    setSecondsLeft(selectedPace.secPerQ * selected.length);
    setConfirmSubmitOpen(false);
    setMobilePaletteOpen(false);
    setPhase("running");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Countdown + elapsed ticker during active exam
  useEffect(() => {
    if (phase !== "running" || paused) return;
    const timer = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
      if (pace !== "untimed") {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            window.clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, [phase, paused, pace]);

  // Auto-submit when timer hits zero
  useEffect(() => {
    if (
      phase === "running" &&
      pace !== "untimed" &&
      secondsLeft === 0 &&
      examQuestions.length > 0
    ) {
      finalizeExam(
        examQuestions,
        latestAnswersRef.current,
        latestElapsedRef.current
      );
    }
  }, [phase, pace, secondsLeft, examQuestions, finalizeExam]);

  const activeQuestion = examQuestions[currentIdx];

  // Keyboard shortcuts during running exam: 1-4 pick option, Left/Right nav, M mark for review
  useEffect(() => {
    if (phase !== "running" || paused || confirmSubmitOpen || !activeQuestion)
      return;

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey
      ) {
        return;
      }

      if (e.key === "ArrowRight") {
        e.preventDefault();
        setCurrentIdx((i) => Math.min(examQuestions.length - 1, i + 1));
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setCurrentIdx((i) => Math.max(0, i - 1));
      } else if (e.key.toLowerCase() === "m") {
        e.preventDefault();
        setMarked((prev) => ({
          ...prev,
          [activeQuestion.id]: !prev[activeQuestion.id],
        }));
      } else if (["1", "2", "3", "4"].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < activeQuestion.options.length) {
          setAnswers((prev) => ({ ...prev, [activeQuestion.id]: idx }));
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [phase, paused, confirmSubmitOpen, activeQuestion, examQuestions.length]);

  // Stage-by-stage breakdown for results
  const stageBreakdown = useMemo(() => {
    if (phase !== "results") return [];
    const stats = new Map<
      string,
      {
        stageNumber: string;
        stageSlug: string;
        titleEn: string;
        total: number;
        correct: number;
        wrong: number;
      }
    >();

    for (const q of examQuestions) {
      const entry = stats.get(q.stageSlug) ?? {
        stageNumber: q.stageNumber,
        stageSlug: q.stageSlug,
        titleEn: q.stageTitle.en,
        total: 0,
        correct: 0,
        wrong: 0,
      };
      entry.total++;
      const picked = answers[q.id];
      if (picked === q.correctIndex) entry.correct++;
      else if (picked !== undefined) entry.wrong++;
      stats.set(q.stageSlug, entry);
    }

    return Array.from(stats.values()).sort((a, b) =>
      a.stageNumber.localeCompare(b.stageNumber)
    );
  }, [phase, examQuestions, answers]);

  const filteredReview = useMemo(() => {
    return examQuestions.filter((q) => {
      const picked = answers[q.id];
      if (reviewFilter === "correct") return picked === q.correctIndex;
      if (reviewFilter === "wrong")
        return picked !== undefined && picked !== q.correctIndex;
      if (reviewFilter === "skipped") return picked === undefined;
      return true;
    });
  }, [examQuestions, answers, reviewFilter]);

  const answeredCount = Object.keys(answers).length;
  const markedCount = Object.values(marked).filter(Boolean).length;
  const unansweredCount = examQuestions.length - answeredCount;

  // =========================================================================
  // PHASE 1: EXAM CONFIGURATION LOBBY
  // =========================================================================
  if (phase === "setup") {
    return (
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
        <Suspense fallback={null}>
          <MockTestParamsSync validStageSlugs={stageSlugs} onSync={setScope} />
        </Suspense>

        <header className="studio-bento relative overflow-hidden rounded-3xl p-6 shadow-2xs sm:p-8">
          <StudioCornerTicks />
          <StudioPageGraphic
            variant="mock"
            className="pointer-events-none absolute -right-4 top-2 hidden h-48 w-68 opacity-60 lg:block"
          />
          <div className="relative z-10 mb-3 inline-flex items-center gap-2 rounded-full border border-accent-border bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-text">
            <Timer className="h-3.5 w-3.5" />
            <span>
              {lang === "bn"
                ? `CBT মক টেস্ট সিমুলেটর · ${bank.totalQuestions}টি প্রশ্ন`
                : `CBT Timed Mock Test Simulator · ${bank.totalQuestions}-Question Bank`}
            </span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-4xl">
            <BiText
              text={{
                en: "Timed English Grammar Mock Test",
                bn: "সময়ভিত্তিক ইংরেজি গ্রামার মক টেস্ট",
              }}
              bnClassName="mt-2 text-lg sm:text-xl font-semibold text-ink-body"
            />
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-body">
            {lang === "bn"
              ? "SSC, RRB, WBCS বা IELTS-এর আদলে সময়সীমা ও নেগেটিভ মার্কিংসহ পূর্ণাঙ্গ পরীক্ষা দিন। প্রতিটি ভুল উত্তর স্বয়ংক্রিয়ভাবে আপনার Mistake Notebook-এ যুক্ত হবে।"
              : "Simulate real competitive exams (SSC, RRB, WBCS, Banking, IELTS) with a live countdown timer, optional negative marking, and a CBT question palette. Every missed question auto-saves to your Mistake Notebook."}
          </p>
        </header>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Left Configuration Panel */}
          <section className="space-y-6 studio-bento rounded-2xl p-5 shadow-2xs sm:p-6 lg:col-span-8">
            {/* 1. Syllabus Scope */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                1.{" "}
                {lang === "bn"
                  ? "সিলেবাস নির্বাচন করুন"
                  : "Select Syllabus Scope"}
              </h2>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setScope("all")}
                  aria-pressed={scope === "all"}
                  className={`flex items-center justify-between rounded-xl border p-3 text-left transition ${
                    scope === "all"
                      ? "border-accent-border bg-accent-soft text-ink"
                      : "border-line bg-bg text-ink-body hover:border-line-strong"
                  }`}
                >
                  <div>
                    <p className="text-xs font-bold text-ink">
                      {lang === "bn"
                        ? "সম্পূর্ণ সিলেবাস (সব ৭ ধাপ)"
                        : "Full Syllabus (All 7 Stages)"}
                    </p>
                    <p className="mt-0.5 text-[11px] text-ink-muted">
                      Balanced mix across Pre-A1 → C2
                    </p>
                  </div>
                  <span className="rounded-md bg-surface px-2 py-0.5 font-mono text-[11px] font-bold text-accent-text">
                    {bank.totalQuestions} Q
                  </span>
                </button>

                <button
                  type="button"
                  disabled={mistakeIds.length === 0}
                  onClick={() => setScope("mistakes")}
                  aria-pressed={scope === "mistakes"}
                  className={`flex items-center justify-between rounded-xl border p-3 text-left transition disabled:cursor-not-allowed disabled:opacity-50 ${
                    scope === "mistakes"
                      ? "border-amber-500/50 bg-amber-500/10 text-ink"
                      : "border-line bg-bg text-ink-body hover:border-line-strong"
                  }`}
                >
                  <div>
                    <p className="text-xs font-bold text-ink">
                      {lang === "bn"
                        ? "Mistake Notebook রিটেস্ট"
                        : "Mistake Notebook Retest"}
                    </p>
                    <p className="mt-0.5 text-[11px] text-ink-muted">
                      {mistakeIds.length > 0
                        ? "Drill only questions you missed"
                        : "No missed questions yet"}
                    </p>
                  </div>
                  <span className="rounded-md bg-surface px-2 py-0.5 font-mono text-[11px] font-bold text-amber-700 dark:text-amber-300">
                    {mistakeIds.length} Q
                  </span>
                </button>

                {bank.stages.map((st) => {
                  const active = scope === st.slug;
                  return (
                    <button
                      key={st.slug}
                      type="button"
                      onClick={() => setScope(st.slug)}
                      aria-pressed={active}
                      className={`flex items-center justify-between gap-2 rounded-xl border p-3 text-left transition ${
                        active
                          ? "border-accent-border bg-accent-soft text-ink"
                          : "border-line bg-bg text-ink-body hover:border-line-strong"
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-ink">
                          <span className="font-mono text-accent-text">
                            S{st.number}
                          </span>{" "}
                          · {lang === "bn" ? st.title.bn : st.title.en}
                        </p>
                        <p className="mt-0.5 font-mono text-[10.5px] text-ink-muted">
                          CEFR {st.levelLabel}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-md bg-surface px-2 py-0.5 font-mono text-[11px] font-semibold text-ink-muted">
                        {st.questionCount} Q
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Question Count */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                2. {lang === "bn" ? "প্রশ্নসংখ্যা" : "Number of Questions"}
              </h2>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {QUESTION_COUNTS.map((cnt) => {
                  const active = questionCount === cnt;
                  const exceeds =
                    cnt > availablePool.length && availablePool.length > 0;
                  return (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => setQuestionCount(cnt)}
                      aria-pressed={active}
                      className={`min-h-[40px] rounded-xl border px-4 py-2 font-mono text-xs font-bold transition ${
                        active
                          ? "border-accent bg-accent text-accent-fg shadow-2xs"
                          : "border-line bg-bg text-ink-body hover:border-line-strong hover:text-ink"
                      }`}
                    >
                      {cnt} Q
                      {exceeds && (
                        <span className="ml-1 font-sans text-[10px] opacity-75">
                          (max {availablePool.length})
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Timer Pace */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                3. {lang === "bn" ? "সময়ের গতি" : "Timer Pace"}
              </h2>
              <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {PACE_OPTIONS.map((opt) => {
                  const active = pace === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setPace(opt.key)}
                      aria-pressed={active}
                      className={`rounded-xl border px-3 py-2.5 text-center text-xs font-semibold transition ${
                        active
                          ? "border-accent-border bg-accent-soft text-accent-text"
                          : "border-line bg-bg text-ink-body hover:border-line-strong hover:text-ink"
                      }`}
                    >
                      {lang === "bn" ? opt.bn : opt.en}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Negative Marking */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                4.{" "}
                {lang === "bn"
                  ? "নেগেটিভ মার্কিং (প্রতিযোগিতামূলক পরীক্ষা)"
                  : "Negative Marking"}
              </h2>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
                {NEGATIVE_MARK_OPTIONS.map((opt) => {
                  const active = negativeMark === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setNegativeMark(opt.value)}
                      aria-pressed={active}
                      className={`rounded-xl border p-3 text-left transition ${
                        active
                          ? "border-accent-border bg-accent-soft text-ink"
                          : "border-line bg-bg text-ink-body hover:border-line-strong"
                      }`}
                    >
                      <div className="font-mono text-xs font-bold text-ink">
                        {opt.label}
                      </div>
                      <div className="mt-0.5 text-[11px] text-ink-muted">
                        {opt.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Start Exam CTA */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
              <div className="text-xs text-ink-muted">
                <p className="font-semibold text-ink">
                  {effectiveCount} Questions ·{" "}
                  {pace === "untimed"
                    ? "Untimed"
                    : `${formatClock(plannedSeconds)} Timer`}{" "}
                  ·{" "}
                  {negativeMark > 0
                    ? `−${negativeMark} negative`
                    : "No negative"}
                </p>
                <p className="mt-0.5">
                  Shortcuts inside exam: <kbd className="font-mono">1–4</kbd>{" "}
                  select · <kbd className="font-mono">←/→</kbd> navigate ·{" "}
                  <kbd className="font-mono">M</kbd> mark for review
                </p>
              </div>

              <button
                type="button"
                disabled={effectiveCount === 0}
                onClick={startExam}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-accent px-6 py-2.5 text-sm font-semibold text-accent-fg shadow-xs transition hover:bg-accent-hover disabled:opacity-50"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>
                  {lang === "bn" ? "মক টেস্ট শুরু করুন" : "Start Mock Test"}
                </span>
              </button>
            </div>
          </section>

          {/* Right Sidebar: Mistake Notebook Card + Recent Exam History */}
          <aside className="space-y-5 lg:col-span-4">
            <div className="studio-bento rounded-2xl p-5 shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ink-muted">
                  <BookmarkCheck className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                  Mistake Notebook
                </span>
                <span className="rounded-md border border-line bg-bg px-2 py-0.5 font-mono text-xs font-bold text-ink">
                  {mistakeIds.length}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                {mistakeIds.length > 0
                  ? `You have ${mistakeIds.length} missed question${mistakeIds.length > 1 ? "s" : ""} waiting for active-recall review.`
                  : "Wrong answers from lesson drills and mock tests appear here automatically."}
              </p>
              <Link
                href="/mistakes"
                className="mt-3.5 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-line bg-bg px-3.5 py-2 text-xs font-semibold text-ink transition hover:border-accent-border hover:bg-accent-soft hover:text-accent-text"
              >
                <span>Open Mistake Notebook</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="studio-bento rounded-2xl p-5 shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ink-muted">
                  <History className="h-4 w-4 text-accent-text" />
                  Recent Attempts
                </span>
                {history.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      clearMockHistory();
                      setHistory([]);
                    }}
                    className="inline-flex items-center gap-1 text-[11px] text-ink-muted hover:text-ink"
                  >
                    <Trash2 className="h-3 w-3" />
                    Clear
                  </button>
                )}
              </div>

              {history.length === 0 ? (
                <p className="mt-3 text-xs text-ink-muted">
                  Complete your first mock test to track score trends and
                  accuracy history.
                </p>
              ) : (
                <>
                  <MockScoreSparkline history={history} />
                  <ul className="mt-3 space-y-2">
                  {history.slice(0, 5).map((item) => (
                    <li
                      key={item.id}
                      className="rounded-xl border border-line bg-bg p-3 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate font-semibold text-ink">
                          {item.scopeLabel}
                        </span>
                        <span className="shrink-0 font-mono font-bold text-accent-text">
                          {item.netScore}/{item.maxScore}
                        </span>
                      </div>
                      <div className="mt-1 flex items-center justify-between text-[11px] text-ink-muted">
                        <span>
                          {item.accuracyPct}% acc · {item.correct}✓ {item.wrong}
                          ✗
                        </span>
                        <span>{formatDateShort(item.timestamp)}</span>
                      </div>
                    </li>
                  ))}
                  </ul>
                </>
              )}
            </div>
          </aside>
        </div>
      </main>
    );
  }

  // =========================================================================
  // PHASE 2: LIVE TIMED CBT EXAM INTERFACE
  // =========================================================================
  if (phase === "running" && activeQuestion) {
    const picked = answers[activeQuestion.id];
    const isMarked = Boolean(marked[activeQuestion.id]);
    const isUrgent = pace !== "untimed" && secondsLeft <= 30;
    const isWarning =
      pace !== "untimed" && secondsLeft > 30 && secondsLeft <= 120;

    const paletteGrid = (
      <div className="space-y-4">
        <div className="grid grid-cols-5 gap-1.5">
          {examQuestions.map((q, idx) => {
            const qAnswered = answers[q.id] !== undefined;
            const qMarked = Boolean(marked[q.id]);
            const isCurrent = idx === currentIdx;

            let tileStyle =
              "border-line bg-bg text-ink-muted hover:border-line-strong";
            if (qAnswered && qMarked) {
              tileStyle =
                "border-amber-500 bg-emerald-500/15 text-emerald-900 dark:text-emerald-200 ring-1 ring-amber-500/60";
            } else if (qAnswered) {
              tileStyle =
                "border-emerald-500/50 bg-emerald-500/15 text-emerald-900 dark:text-emerald-200";
            } else if (qMarked) {
              tileStyle =
                "border-amber-500/60 bg-amber-500/15 text-amber-900 dark:text-amber-200";
            }

            return (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  setCurrentIdx(idx);
                  setMobilePaletteOpen(false);
                }}
                aria-label={`Jump to question ${idx + 1}`}
                aria-current={isCurrent ? "step" : undefined}
                className={`relative flex h-9 items-center justify-center rounded-lg border font-mono text-xs font-bold transition ${tileStyle} ${
                  isCurrent
                    ? "ring-2 ring-accent ring-offset-1 ring-offset-surface"
                    : ""
                }`}
              >
                {idx + 1}
                {qMarked && (
                  <span
                    aria-hidden="true"
                    className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-amber-500"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Palette Legend */}
        <div className="grid grid-cols-2 gap-2 border-t border-line pt-3 text-[11px] text-ink-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-emerald-500/40" />
            Answered ({answeredCount})
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-amber-500/50" />
            Marked ({markedCount})
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs border border-line-strong bg-bg" />
            Unanswered ({unansweredCount})
          </span>
        </div>
      </div>
    );

    return (
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        {/* Sticky CBT Top Control Bar */}
        <div className="studio-dock sticky top-[4.75rem] z-30 mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="rounded-lg border border-accent-border bg-accent-soft px-2.5 py-1 font-mono text-xs font-bold text-accent-text">
              Q {currentIdx + 1} / {examQuestions.length}
            </span>
            <span className="hidden text-xs font-medium text-ink-muted sm:inline">
              {scopeDisplayLabel}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Live Timer */}
            <div
              role="timer"
              aria-live="off"
              className={`inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 font-mono text-xs font-bold ${
                isUrgent
                  ? "border-rose-500/60 bg-rose-500/12 text-rose-700 dark:text-rose-300"
                  : isWarning
                    ? "border-amber-500/60 bg-amber-500/12 text-amber-700 dark:text-amber-300"
                    : "border-line bg-bg text-ink"
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              <span>
                {pace === "untimed"
                  ? formatClock(elapsedSec)
                  : formatClock(secondsLeft)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Resume timer" : "Pause timer"}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-line bg-bg px-3 text-xs font-semibold text-ink-body transition hover:border-line-strong hover:text-ink"
            >
              {paused ? (
                <>
                  <Play className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Resume</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Pause</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobilePaletteOpen(true)}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-line bg-bg px-3 text-xs font-semibold text-ink-body lg:hidden"
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>
                {answeredCount}/{examQuestions.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setConfirmSubmitOpen(true)}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-accent px-3.5 text-xs font-semibold text-accent-fg shadow-xs transition hover:bg-accent-hover"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Submit</span>
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Question Workspace */}
          <section className="studio-bento rounded-2xl p-5 shadow-2xs sm:p-7 lg:col-span-8">
            {paused ? (
              <div className="py-16 text-center">
                <p className="text-lg font-bold text-ink">Exam Paused</p>
                <p className="mt-1 text-xs text-ink-muted">
                  The timer is frozen and options are hidden until you resume.
                </p>
                <button
                  type="button"
                  onClick={() => setPaused(false)}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-fg transition hover:bg-accent-hover"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Resume Exam
                </button>
              </div>
            ) : (
              <>
                {/* Question Meta */}
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3 text-xs">
                  <div className="flex flex-wrap items-center gap-1.5 text-ink-muted">
                    <span className="rounded-md bg-accent-soft px-2 py-0.5 font-mono text-[11px] font-bold text-accent-text">
                      Stage {activeQuestion.stageNumber} · Ch.{" "}
                      {activeQuestion.lessonNumber}
                    </span>
                    <span className="rounded-md border border-line bg-bg px-2 py-0.5 font-mono text-[11px]">
                      CEFR {activeQuestion.cefr}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setMarked((prev) => ({
                        ...prev,
                        [activeQuestion.id]: !prev[activeQuestion.id],
                      }))
                    }
                    aria-pressed={isMarked}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                      isMarked
                        ? "border-amber-500/50 bg-amber-500/12 text-amber-700 dark:text-amber-300"
                        : "border-line bg-bg text-ink-muted hover:border-line-strong hover:text-ink"
                    }`}
                  >
                    <Flag
                      className={`h-3.5 w-3.5 ${isMarked ? "fill-current" : ""}`}
                    />
                    <span>{isMarked ? "Marked" : "Mark for Review"}</span>
                  </button>
                </div>

                {/* Question Prompt */}
                <div className="text-base font-semibold leading-relaxed text-ink sm:text-lg">
                  <BiText
                    text={{
                      en: `${currentIdx + 1}. ${activeQuestion.prompt.en}`,
                      bn: `${currentIdx + 1}. ${activeQuestion.prompt.bn}`,
                    }}
                    bnClassName="mt-1.5 text-sm font-normal text-ink-muted"
                  />
                </div>

                {/* Options */}
                <div className="mt-6 space-y-2.5">
                  {activeQuestion.options.map((opt, idx) => {
                    const selected = picked === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() =>
                          setAnswers((prev) => ({
                            ...prev,
                            [activeQuestion.id]: idx,
                          }))
                        }
                        aria-pressed={selected}
                        className={`flex min-h-[48px] w-full items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${
                          selected
                            ? "border-accent bg-accent-soft font-semibold text-ink ring-1 ring-accent/40"
                            : "border-line bg-bg text-ink-body hover:border-line-strong hover:text-ink"
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold ${
                            selected
                              ? "bg-accent text-accent-fg"
                              : "border border-line-strong bg-surface text-ink-muted"
                          }`}
                        >
                          {OPTION_LETTERS[idx] ?? idx + 1}
                        </span>
                        <span className="leading-relaxed">{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Footer Controls */}
                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={currentIdx === 0}
                      onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                      className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-line bg-bg px-3.5 text-xs font-semibold text-ink transition hover:border-line-strong disabled:opacity-40"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      Previous
                    </button>

                    {picked !== undefined && (
                      <button
                        type="button"
                        onClick={() =>
                          setAnswers((prev) => {
                            const next = { ...prev };
                            delete next[activeQuestion.id];
                            return next;
                          })
                        }
                        className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-line bg-bg px-3 text-xs font-medium text-ink-muted transition hover:border-line-strong hover:text-ink"
                      >
                        <Eraser className="h-3.5 w-3.5" />
                        Clear
                      </button>
                    )}
                  </div>

                  {currentIdx < examQuestions.length - 1 ? (
                    <button
                      type="button"
                      onClick={() =>
                        setCurrentIdx((i) =>
                          Math.min(examQuestions.length - 1, i + 1)
                        )
                      }
                      className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-accent px-5 text-xs font-semibold text-accent-fg shadow-xs transition hover:bg-accent-hover"
                    >
                      Save &amp; Next
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmSubmitOpen(true)}
                      className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-accent px-5 text-xs font-semibold text-accent-fg shadow-xs transition hover:bg-accent-hover"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Finish &amp; Submit
                    </button>
                  )}
                </div>
              </>
            )}
          </section>

          {/* Desktop Question Palette */}
          <aside className="hidden studio-bento rounded-2xl p-5 shadow-2xs lg:col-span-4 lg:block">
            <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-ink-muted">
              Question Palette
            </h2>
            {paletteGrid}
          </aside>
        </div>

        {/* Mobile Question Palette Drawer */}
        {mobilePaletteOpen && (
          <div
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-3 backdrop-blur-xs lg:hidden"
            onClick={() => setMobilePaletteOpen(false)}
          >
            <div
              className="max-h-[75vh] w-full max-w-md overflow-y-auto studio-bento rounded-2xl p-5 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-ink">
                  Question Palette
                </span>
                <button
                  type="button"
                  onClick={() => setMobilePaletteOpen(false)}
                  className="rounded-lg p-1 text-ink-muted hover:text-ink"
                  aria-label="Close palette"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              {paletteGrid}
            </div>
          </div>
        )}

        {/* Submit Confirmation Modal */}
        {confirmSubmitOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Confirm exam submission"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
            onClick={() => setConfirmSubmitOpen(false)}
          >
            <div
              className="w-full max-w-md studio-bento rounded-2xl p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start gap-3">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent-text" />
                <div>
                  <h3 className="text-base font-bold text-ink">
                    Submit Mock Test?
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    You have answered{" "}
                    <strong className="text-ink">{answeredCount}</strong> of{" "}
                    <strong className="text-ink">{examQuestions.length}</strong>{" "}
                    questions ({unansweredCount} skipped, {markedCount} marked
                    for review).
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmSubmitOpen(false)}
                  className="rounded-xl border border-line bg-bg px-4 py-2 text-xs font-semibold text-ink transition hover:border-line-strong"
                >
                  Continue Exam
                </button>
                <button
                  type="button"
                  onClick={() => finalizeExam(examQuestions, answers, elapsedSec)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-accent-fg shadow-xs transition hover:bg-accent-hover"
                >
                  <Send className="h-3.5 w-3.5" />
                  Submit &amp; Grade
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    );
  }

  // =========================================================================
  // PHASE 3: DIAGNOSTIC RESULTS & FULL SOLUTION REVIEW
  // =========================================================================
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      {lastSummary && (
        <header className="studio-bento rounded-2xl p-6 shadow-2xs sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-accent-border bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-text">
                <Award className="h-3.5 w-3.5" />
                <span>Exam Report · {lastSummary.scopeLabel}</span>
              </div>
              <h1 className="text-2xl font-bold text-ink sm:text-3xl">
                Net Score:{" "}
                <span className="font-mono text-accent-text">
                  {lastSummary.netScore} / {lastSummary.maxScore}
                </span>
              </h1>
              <p className="mt-1 text-xs text-ink-muted sm:text-sm">
                Completed in {formatClock(lastSummary.durationSec)}
                {lastSummary.negativeMark > 0
                  ? ` · Negative marking: −${lastSummary.negativeMark} per wrong answer`
                  : " · No negative marking"}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setPhase("setup")}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-line bg-bg px-4 text-xs font-semibold text-ink transition hover:border-line-strong"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                New Mock Test
              </button>
              {lastSummary.wrong > 0 && (
                <Link
                  href="/mistakes"
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-accent px-4 text-xs font-semibold text-accent-fg shadow-xs transition hover:bg-accent-hover"
                >
                  <BookmarkCheck className="h-4 w-4" />
                  Review Mistakes ({mistakeIds.length})
                </Link>
              )}
            </div>
          </div>

          {/* 4 Metric Tiles */}
          <div className="mt-6 grid grid-cols-2 gap-3 border-t border-line pt-5 sm:grid-cols-4">
            <div className="rounded-xl border border-line bg-bg p-3.5">
              <div className="font-mono text-2xl font-bold text-accent-text">
                {lastSummary.accuracyPct}%
              </div>
              <div className="text-[11px] text-ink-muted">Accuracy</div>
            </div>
            <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] p-3.5">
              <div className="font-mono text-2xl font-bold text-emerald-700 dark:text-emerald-300">
                {lastSummary.correct}
              </div>
              <div className="text-[11px] text-ink-muted">Correct</div>
            </div>
            <div className="rounded-xl border border-rose-500/25 bg-rose-500/[0.06] p-3.5">
              <div className="font-mono text-2xl font-bold text-rose-600 dark:text-rose-400">
                {lastSummary.wrong}
              </div>
              <div className="text-[11px] text-ink-muted">
                Wrong (Auto-Saved)
              </div>
            </div>
            <div className="rounded-xl border border-line bg-bg p-3.5">
              <div className="font-mono text-2xl font-bold text-ink">
                {lastSummary.skipped}
              </div>
              <div className="text-[11px] text-ink-muted">Skipped</div>
            </div>
          </div>

          {lastSummary.wrong > 0 && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-500/30 bg-amber-500/[0.08] px-4 py-2.5 text-xs text-amber-900 dark:text-amber-200">
              <span className="inline-flex items-center gap-2 font-medium">
                <BookmarkCheck className="h-4 w-4 shrink-0" />
                {lastSummary.wrong} incorrect question
                {lastSummary.wrong > 1 ? "s were" : " was"} automatically added
                to your Mistake Notebook for spaced active recall.
              </span>
              <Link
                href="/mistakes"
                className="font-bold underline hover:opacity-80"
              >
                Open Notebook →
              </Link>
            </div>
          )}
        </header>
      )}

      {/* Stage-by-Stage Performance Breakdown */}
      {stageBreakdown.length > 0 && (
        <section className="mt-6 studio-bento rounded-2xl p-5 shadow-2xs sm:p-6">
          <h2 className="text-sm font-bold text-ink">
            Topic Breakdown by Stage
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {stageBreakdown.map((st) => {
              const pct = Math.round((st.correct / Math.max(1, st.total)) * 100);
              return (
                <div
                  key={st.stageSlug}
                  className="rounded-xl border border-line bg-bg p-3.5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="truncate font-semibold text-ink">
                      <span className="font-mono text-accent-text">
                        S{st.stageNumber}
                      </span>{" "}
                      · {st.titleEn}
                    </span>
                    <span className="shrink-0 font-mono font-bold text-ink">
                      {st.correct}/{st.total}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-subtle">
                    <div
                      style={{ width: `${pct}%` }}
                      className={`h-full rounded-full ${
                        pct >= 75
                          ? "bg-emerald-500"
                          : pct >= 50
                            ? "bg-amber-500"
                            : "bg-rose-500"
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Detailed Solution Review */}
      <section className="mt-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-ink">
            Detailed Solution Review
          </h2>

          <div className="inline-flex rounded-xl border border-line bg-surface p-1">
            {(
              [
                { key: "all", label: `All (${examQuestions.length})` },
                { key: "wrong", label: `Wrong (${lastSummary?.wrong ?? 0})` },
                {
                  key: "correct",
                  label: `Correct (${lastSummary?.correct ?? 0})`,
                },
                {
                  key: "skipped",
                  label: `Skipped (${lastSummary?.skipped ?? 0})`,
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setReviewFilter(tab.key)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  reviewFilter === tab.key
                    ? "bg-accent text-accent-fg shadow-2xs"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {filteredReview.map((q) => {
            const qNum = examQuestions.findIndex((x) => x.id === q.id) + 1;
            const picked = answers[q.id];
            const isCorrect = picked === q.correctIndex;
            const isSkipped = picked === undefined;

            return (
              <article
                key={q.id}
                className="studio-bento rounded-2xl p-5 shadow-2xs"
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono font-bold text-ink">
                      Q{qNum}
                    </span>
                    <span
                      className={`rounded-md px-2 py-0.5 font-semibold ${
                        isCorrect
                          ? "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300"
                          : isSkipped
                            ? "bg-surface-subtle text-ink-muted"
                            : "bg-rose-500/12 text-rose-600 dark:text-rose-400"
                      }`}
                    >
                      {isCorrect
                        ? "Correct (+1)"
                        : isSkipped
                          ? "Skipped (0)"
                          : `Wrong (${negativeMark > 0 ? `−${negativeMark}` : "0"})`}
                    </span>
                    <span className="font-mono text-ink-muted">
                      Ch. {q.lessonNumber} · {q.cefr}
                    </span>
                  </div>

                  <Link
                    href={`/lessons/${q.stageSlug}/${q.lessonSlug}`}
                    className="inline-flex items-center gap-1 font-semibold text-accent-text hover:underline"
                  >
                    <span>
                      {lang === "bn" ? q.lessonTitle.bn : q.lessonTitle.en}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="text-sm font-semibold text-ink">
                  <BiText
                    text={q.prompt}
                    bnClassName="mt-1 text-xs font-normal text-ink-muted"
                  />
                </div>

                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {q.options.map((opt, oIdx) => {
                    let cls = "border-line bg-bg text-ink-muted";
                    if (oIdx === q.correctIndex) {
                      cls =
                        "border-emerald-500/70 bg-emerald-500/12 text-emerald-900 dark:text-emerald-200 font-medium bg-emerald-500/12 text-emerald-900 dark:text-emerald-200";
                    } else if (oIdx === picked) {
                      cls =
                        "border-rose-500/70 bg-rose-500/12 text-rose-900 dark:text-rose-200";
                    }
                    return (
                      <div
                        key={oIdx}
                        className={`flex items-start justify-between gap-2 rounded-xl border px-3 py-2 text-xs ${cls}`}
                      >
                        <span>
                          <strong className="mr-1.5 font-mono">
                            ({OPTION_LETTERS[oIdx]})
                          </strong>
                          {opt}
                        </span>
                        {oIdx === q.correctIndex && (
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                        )}
                        {oIdx === picked && oIdx !== q.correctIndex && (
                          <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-500" />
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-3 rounded-xl border border-line bg-bg px-3.5 py-2.5 text-xs leading-relaxed text-ink-body">
                  <BiText
                    text={q.explanation}
                    bnClassName="mt-1 text-ink-muted"
                  />
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
