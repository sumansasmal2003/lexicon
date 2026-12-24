"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BookA,
  BookDown,
  BookMarked,
  BookmarkCheck,
  CheckCircle2,
  Clock,
  FileDown,
  GraduationCap,
  Layers,
  Languages,
  PenTool,
  Search,
  Sparkles,
  Terminal,
  Timer,
  X,
} from "lucide-react";
import { MISTAKES_UPDATED_EVENT, getDueMistakesCount, getMistakeCount } from "@/lib/mistake-store";
import {
  LAST_LESSON_KEY,
  LAST_LESSON_UPDATED_EVENT,
  SAVED_VOCAB_KEY,
  SAVED_VOCAB_UPDATED_EVENT,
  USER_STATE_HYDRATED_EVENT,
  WRITING_EVALS_KEY,
  WRITING_EVALS_UPDATED_EVENT,
} from "@/lib/user-sync";
import type {
  LastVisitedLesson,
  WritingEvaluationRecord,
} from "@/lib/user-state-types";
import type { StageDefinition } from "@/curriculum/types";
import type { GrammarDataSource } from "@/lib/grammar-types";
import { useGrammarMeta } from "@/components/GrammarMetaProvider";
import { useLanguage } from "@/components/LanguageProvider";
import { BiText } from "@/components/BiText";
import { LexiconLogoMark } from "@/components/LexiconLogo";
import {
  HeroOrbitalGraphic,
  StudioCornerTicks,
  StudioPageGraphic,
  StudioSectionDivider,
  WorkspaceCardArt,
} from "@/components/StudioGraphics";
import { StudyHeatmap } from "@/components/StudyHeatmap";
import { StudyGoalsStrip } from "@/components/StudyGoalsStrip";
import {
  formatReadingTime,
  formatTotalStudyDuration,
} from "@/curriculum/reading-time";

type StatusFilter = "all" | "remaining" | "completed";

const WORKSPACE_HUBS = [
  {
    href: "/textbooks",
    art: "textbooks" as const,
    icon: BookMarked,
    tag: "MongoDB Live",
    title: { en: "Class Textbooks", bn: "শ্রেণিভিত্তিক পাঠ্যবই" },
    desc: {
      en: "Bilingual units, solved activities & printable exam papers",
      bn: "অধ্যায়, সমাধান ও প্রিন্টযোগ্য প্রশ্নপত্র",
    },
  },
  {
    href: "/writing",
    art: "writing" as const,
    icon: PenTool,
    tag: "16 Formats · 96 Models",
    title: { en: "Writing Studio", bn: "রাইটিং স্টুডিও" },
    desc: {
      en: "Exact blueprints, phrase banks & live practice editor",
      bn: "নিখুঁত ফরম্যাট, বাক্যাংশ ও ৯৬টি আদর্শ রচনা",
    },
  },
  {
    href: "/mock-test",
    art: "mock" as const,
    icon: Timer,
    tag: "678 Questions",
    title: { en: "Timed Mock Test", bn: "টাইমড মক টেস্ট" },
    desc: {
      en: "CBT simulator with negative marking & stage analytics",
      bn: "নেগেটিভ মার্কিং ও ফলাফল বিশ্লেষণসহ পরীক্ষা",
    },
  },
  {
    href: "/cheatsheet",
    art: "cheatsheet" as const,
    icon: Terminal,
    tag: "Rapid Revision",
    title: { en: "Formula Cheat Sheet", bn: "মাস্টার চিট-শিট" },
    desc: {
      en: "128 formulas, 177 common mistakes & 284 exam traps",
      bn: "১২৮টি সূত্র, সাধারণ ভুল ও পরীক্ষার ফাঁদ",
    },
  },
];

const INTERACTIVE_LABS = [
  {
    href: "/lessons/stage-2/verb-forms-and-conjugation",
    badge: "Ch. 14",
    title: { en: "Irregular Verbs Lab", bn: "Irregular Verbs ল্যাব" },
    desc: {
      en: "108 verbs grouped by AAA–ABC patterns with instant self-test",
      bn: "১০৮টি অনিয়মিত ক্রিয়া ও তাৎক্ষণিক অনুশীলন",
    },
  },
  {
    href: "/lessons/stage-3/present-tenses",
    badge: "Ch. 19–21",
    title: { en: "12-Tense Visual Matrix", bn: "১২-Tense টাইমলাইন ছক" },
    desc: {
      en: "Interactive timeline diagram, signal words & structure formulas",
      bn: "ইন্টারঅ্যাক্টিভ টাইমলাইন, সূত্র ও উদাহরণ",
    },
  },
  {
    href: "/lessons/stage-5/active-and-passive-voice",
    badge: "Ch. 41–42",
    title: { en: "Voice Transformer", bn: "Voice Transformer" },
    desc: {
      en: "Live animated Active ↔ Passive subject-object role swap",
      bn: "Active ↔ Passive অ্যানিমেটেড রূপান্তর",
    },
  },
  {
    href: "/lessons/stage-6/error-spotting-lab",
    badge: "Ch. 53",
    title: { en: "Error-Spotting Workbench", bn: "Error-Spotting ল্যাব" },
    desc: {
      en: "14 competitive exam cases + 7-point diagnostic scanner",
      bn: "১৪টি পরীক্ষার কেস ও ৭-দফা স্ক্যানার",
    },
  },
];

export function HomePageClient({
  initialStages,
  initialSource,
}: {
  initialStages: StageDefinition[];
  initialSource: GrammarDataSource;
}) {
  const { lang } = useLanguage();
  const grammarCtx = useGrammarMeta();
  const stages = grammarCtx.hydratedFromApi ? grammarCtx.stages : initialStages;
  const dataSource = grammarCtx.hydratedFromApi
    ? grammarCtx.source
    : initialSource;

  const [completed, setCompleted] = useState<string[]>([]);
  const [mistakeCount, setMistakeCount] = useState<number>(0);
  const [dueMistakeCount, setDueMistakeCount] = useState<number>(0);
  const [writingMasteredCount, setWritingMasteredCount] = useState<number>(0);
  const [textbookReadCount, setTextbookReadCount] = useState<number>(0);
  const [vocabCount, setVocabCount] = useState<number>(0);
  const [writingAvgScore, setWritingAvgScore] = useState<number | null>(null);
  const [lastVisited, setLastVisited] = useState<LastVisitedLesson | null>(null);
  const [activeStage, setActiveStage] = useState<string>("stage-1");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [stageTouched, setStageTouched] = useState(false);

  const allLessons = useMemo(
    () =>
      stages.flatMap((stage) =>
        stage.lessons.map((lesson) => ({
          ...lesson,
          stageTitle: stage.title,
          levelLabel: stage.levelLabel,
        }))
      ),
    [stages]
  );
  const stageCount = stages.length;

  useEffect(() => {
    const syncAll = () => {
      try {
        const saved = JSON.parse(
          localStorage.getItem("grammar-completed") || "[]"
        );
        setCompleted(Array.isArray(saved) ? saved : []);
      } catch {
        setCompleted([]);
      }
      try {
        const wDone = JSON.parse(
          localStorage.getItem("lexicon-writing-completed-v1") || "[]"
        );
        setWritingMasteredCount(Array.isArray(wDone) ? wDone.length : 0);
      } catch {
        setWritingMasteredCount(0);
      }
      try {
        const tbDone = JSON.parse(
          localStorage.getItem("lexicon-textbook-completed-v1") || "[]"
        );
        setTextbookReadCount(Array.isArray(tbDone) ? tbDone.length : 0);
      } catch {
        setTextbookReadCount(0);
      }
      try {
        const savedV = JSON.parse(localStorage.getItem(SAVED_VOCAB_KEY) || "[]");
        setVocabCount(Array.isArray(savedV) ? savedV.length : 0);
      } catch {
        setVocabCount(0);
      }
      try {
        const evals = JSON.parse(
          localStorage.getItem(WRITING_EVALS_KEY) || "[]"
        ) as WritingEvaluationRecord[];
        if (Array.isArray(evals) && evals.length > 0) {
          const avg = Math.round(
            evals.reduce((sum, e) => sum + (Number(e.overallScore) || 0), 0) /
              evals.length
          );
          setWritingAvgScore(avg);
        } else {
          setWritingAvgScore(null);
        }
      } catch {
        setWritingAvgScore(null);
      }
      try {
        const lastRaw = localStorage.getItem(LAST_LESSON_KEY);
        const parsed = lastRaw ? (JSON.parse(lastRaw) as LastVisitedLesson) : null;
        setLastVisited(parsed?.stage && parsed?.slug ? parsed : null);
      } catch {
        setLastVisited(null);
      }
      setMistakeCount(getMistakeCount());
      setDueMistakeCount(getDueMistakesCount());
    };

    const id = window.setTimeout(syncAll, 0);
    window.addEventListener("grammar-progress-updated", syncAll);
    window.addEventListener("lexicon-writing-progress-updated", syncAll);
    window.addEventListener(MISTAKES_UPDATED_EVENT, syncAll);
    window.addEventListener(LAST_LESSON_UPDATED_EVENT, syncAll);
    window.addEventListener(WRITING_EVALS_UPDATED_EVENT, syncAll);
    window.addEventListener(SAVED_VOCAB_UPDATED_EVENT, syncAll);
    window.addEventListener(USER_STATE_HYDRATED_EVENT, syncAll);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("grammar-progress-updated", syncAll);
      window.removeEventListener("lexicon-writing-progress-updated", syncAll);
      window.removeEventListener(MISTAKES_UPDATED_EVENT, syncAll);
      window.removeEventListener(LAST_LESSON_UPDATED_EVENT, syncAll);
      window.removeEventListener(WRITING_EVALS_UPDATED_EVENT, syncAll);
      window.removeEventListener(SAVED_VOCAB_UPDATED_EVENT, syncAll);
      window.removeEventListener(USER_STATE_HYDRATED_EVENT, syncAll);
    };
  }, []);

  const nextLesson =
    allLessons.find((l) => !completed.includes(`${l.stage}/${l.slug}`)) ??
    allLessons[0];

  // Automatically focus the stage containing the learner's current chapter until they pick another tab
  const currentActiveStage = stageTouched
    ? activeStage
    : (nextLesson?.stage ?? "stage-1");

  const completionPct =
    allLessons.length > 0
      ? Math.round((completed.length / allLessons.length) * 100)
      : 0;

  const totalRemainingMinutes = useMemo(() => {
    return allLessons.reduce((sum, l) => {
      if (completed.includes(`${l.stage}/${l.slug}`)) return sum;
      const mins = l.readTimes
        ? l.readTimes[lang]
        : parseInt(l.readTime, 10) || 15;
      return sum + mins;
    }, 0);
  }, [allLessons, completed, lang]);

  const q = searchQuery.trim().toLowerCase();

  // When searching, scan across ALL stages automatically so learners never miss a chapter
  const effectiveStageFilter = q ? "all" : currentActiveStage;

  const visibleStages = useMemo(() => {
    return stages.filter(
      (st) => effectiveStageFilter === "all" || st.slug === effectiveStageFilter
    )
      .map((stage) => {
        const lessons = stage.lessons.filter((lesson) => {
          const isDone = completed.includes(`${stage.slug}/${lesson.slug}`);
          if (statusFilter === "completed" && !isDone) return false;
          if (statusFilter === "remaining" && isDone) return false;
          if (q) {
            return (
              lesson.title.en.toLowerCase().includes(q) ||
              lesson.title.bn.toLowerCase().includes(q) ||
              lesson.number.includes(q) ||
              stage.title.en.toLowerCase().includes(q)
            );
          }
          return true;
        });
        return { ...stage, visibleLessons: lessons };
      })
      .filter((s) => s.visibleLessons.length > 0);
  }, [stages, effectiveStageFilter, statusFilter, q, completed]);

  const openGlobalSearch = () => {
    window.dispatchEvent(new Event("lexicon-open-search"));
  };

  return (
    <main className="relative overflow-x-clip">
      {/* Architectural Monochrome Dot Matrix + Orbital Vector Backdrop */}
      <div
        aria-hidden="true"
        className="studio-hero-grid pointer-events-none absolute inset-x-0 top-0 h-[520px]"
      />
      <HeroOrbitalGraphic className="pointer-events-none absolute inset-x-0 top-0 hidden h-[520px] md:block" />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:pt-20">
        {/* =======================================================
            1. CENTERED EDITORIAL SPOTLIGHT HERO
            ======================================================= */}
        <section className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface/90 px-4 py-1.5 text-xs font-medium text-ink-body shadow-sm">
            <LexiconLogoMark className="h-3.5 w-3.5 shrink-0 text-ink" />
            <span>
              {stageCount} Stages · {allLessons.length} Chapters · CEFR Pre-A1 →
              C2 · {dataSource === "mongodb" ? "MongoDB Live" : "Local Mode"}
            </span>
          </div>

          <h1 className="text-4xl font-bold tracking-[-0.04em] text-ink sm:text-6xl sm:leading-[1.04]">
            <BiText
              text={{
                en: "English grammar, engineered from first principles.",
                bn: "ইংরেজি গ্রামার শিখুন একদম শুরু থেকে নিখুঁত ধাপে ধাপে।",
              }}
              bnClassName="mt-4 text-xl sm:text-2xl font-medium tracking-normal text-ink-body"
            />
          </h1>

          <div className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-[17px]">
            <BiText
              text={{
                en: "A structured bilingual mastery studio moving cleanly from sounds and parts of speech to tenses, clauses, voice, narration, and C2 precision.",
                bn: "প্রতিটি পাঠ এমনভাবে সাজানো যাতে আগের পাঠ শেষ করেই পরের পাঠটি সহজভাবে বোঝা যায়—বর্ণ থেকে শুরু করে Tense, Voice, Narration ও C2 মানের ইংরেজি পর্যন্ত।",
              }}
              bnClassName="mt-2 text-sm text-ink-muted"
            />
          </div>

          {/* Embedded Quick-Jump Command Bar + Focused CTA Pair */}
          <div className="mx-auto mt-8 flex max-w-xl flex-col items-center gap-4">
            <button
              type="button"
              onClick={openGlobalSearch}
              className="group flex h-12 w-full items-center justify-between gap-3 rounded-full border border-line-strong bg-surface/90 px-4 text-left shadow-lg transition hover:border-accent-border hover:bg-surface-elevated"
            >
              <span className="flex min-w-0 items-center gap-3">
                <Search className="h-4 w-4 shrink-0 text-ink-muted transition group-hover:text-ink" />
                <span className="truncate text-xs text-ink-muted transition group-hover:text-ink-body sm:text-sm">
                  {lang === "bn"
                    ? "অধ্যায়, সূত্র বা গ্রামার নিয়ম খুঁজুন (যেমন: Tense, Voice, Preposition)..."
                    : "Jump to any chapter, formula, or rule (Tense, Voice, Clauses)..."}
                </span>
              </span>
              <kbd className="shrink-0 rounded-full border border-line-strong bg-surface-inset px-2.5 py-1 font-mono text-[11px] font-semibold text-ink-body">
                ⌘K
              </kbd>
            </button>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href={`/lessons/${nextLesson.stage}/${nextLesson.slug}`}
                className="studio-btn-primary inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition"
              >
                {completed.length > 0
                  ? lang === "bn"
                    ? `চালিয়ে যান · পাঠ ${nextLesson.number}`
                    : `Continue · Lesson ${nextLesson.number}`
                  : lang === "bn"
                    ? "পাঠ ০১ থেকে শুরু করুন"
                    : "Start at Lesson 01"}
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href="#curriculum"
                className="studio-btn-secondary inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition"
              >
                {lang === "bn"
                  ? `পাঠ্যক্রম দেখুন (${allLessons.length})`
                  : `Explore All ${allLessons.length} Chapters`}
              </a>
            </div>
          </div>
        </section>

        {/* =======================================================
            2. ASYMMETRIC STUDIO BENTO DASHBOARD
            ======================================================= */}
        <section
          aria-label="Learning Dashboard"
          className="mt-14 grid gap-4 lg:grid-cols-12"
        >
          {/* Left Primary Mission Bento (7 cols) */}
          <div className="studio-bento relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-7 lg:col-span-7">
            <StudioCornerTicks />
            <StudioPageGraphic
              variant="grammar"
              className="pointer-events-none absolute -right-8 -top-4 hidden h-48 w-64 opacity-55 sm:block"
            />
            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted">
                  <GraduationCap className="h-4 w-4 text-ink" />
                  {lang === "bn" ? "বর্তমান পাঠ্যক্রম" : "Active Learning Path"}
                </span>
                <span className="rounded-full border border-line-strong bg-surface-inset px-2.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-ink">
                  {completionPct}% {lang === "bn" ? "সম্পন্ন" : "Mastered"}
                </span>
              </div>

              <div className="mt-5">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  {lang === "bn"
                    ? `পরবর্তী অধ্যায় · পাঠ ${nextLesson.number}`
                    : `Up Next · Chapter ${nextLesson.number}`}
                </span>
                <h2 className="mt-1.5 text-xl font-bold tracking-[-0.02em] text-ink sm:text-2xl">
                  {lang === "bn" ? nextLesson.title.bn : nextLesson.title.en}
                </h2>
                {lang === "both" && (
                  <p className="mt-1 text-sm text-ink-muted">
                    {nextLesson.title.bn}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {/* Sleek Monochrome Mastery Bar */}
              <div>
                <div className="mb-2 flex items-center justify-between text-xs text-ink-muted">
                  <span>
                    {completed.length} / {allLessons.length}{" "}
                    {lang === "bn" ? "অধ্যায় সম্পন্ন" : "chapters completed"}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono tabular-nums text-ink-body">
                    <Clock className="h-3.5 w-3.5 text-ink-muted" />
                    {formatTotalStudyDuration(totalRemainingMinutes, lang)}{" "}
                    {lang === "bn" ? "বাকি" : "left"}
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-valuenow={completionPct}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Overall curriculum completion"
                  className="h-2 w-full overflow-hidden rounded-full bg-surface-inset"
                >
                  <div
                    style={{ width: `${Math.max(completionPct, 2)}%` }}
                    className="h-full rounded-full bg-accent transition-all duration-500"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                <span className="font-mono text-xs text-ink-muted">
                  {nextLesson.stageTitle
                    ? lang === "bn"
                      ? nextLesson.stageTitle.bn
                      : nextLesson.stageTitle.en
                    : nextLesson.stage}
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  {lastVisited &&
                    `${lastVisited.stage}/${lastVisited.slug}` !==
                      `${nextLesson.stage}/${nextLesson.slug}` && (
                      <Link
                        href={`/lessons/${lastVisited.stage}/${lastVisited.slug}`}
                        className="inline-flex items-center gap-1 rounded-full border border-line-strong bg-surface-inset px-2.5 py-1 text-[11px] font-semibold text-ink-body transition hover:border-accent-border hover:text-ink"
                      >
                        <span>
                          {lang === "bn"
                            ? `শেষ পঠিত · পাঠ ${lastVisited.number}`
                            : `Resume Ch. ${lastVisited.number}`}
                        </span>
                      </Link>
                    )}
                  <Link
                    href={`/lessons/${nextLesson.stage}/${nextLesson.slug}`}
                    className="group inline-flex items-center gap-1.5 text-xs font-semibold text-ink transition hover:opacity-85"
                  >
                    <span>
                      {lang === "bn" ? "পাঠ খুলুন" : "Open Chapter"}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>

              {/* Cross-Studio Progress Pills (Writing + Textbooks + AI Writing Avg) */}
              <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px]">
                <Link
                  href="/writing"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-inset px-2.5 py-1 font-medium text-ink-body transition hover:border-line-strong hover:text-ink"
                >
                  <PenTool className="h-3 w-3 text-ink-muted" />
                  <span>
                    {lang === "bn" ? "রাইটিং" : "Writing"}{" "}
                    <strong className="font-mono text-ink">
                      {writingMasteredCount}/16
                    </strong>
                  </span>
                </Link>
                <Link
                  href="/textbooks"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-inset px-2.5 py-1 font-medium text-ink-body transition hover:border-line-strong hover:text-ink"
                >
                  <BookMarked className="h-3 w-3 text-ink-muted" />
                  <span>
                    {lang === "bn" ? "পাঠ্যবই" : "Textbooks"}{" "}
                    <strong className="font-mono text-ink">
                      {textbookReadCount}
                    </strong>
                  </span>
                </Link>
                <Link
                  href="/dictionary"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-inset px-2.5 py-1 font-medium text-ink-body transition hover:border-line-strong hover:text-ink"
                >
                  <BookA className="h-3 w-3 text-ink-muted" />
                  <span>
                    {lang === "bn" ? "অভিধান" : "Dictionary"}
                    {vocabCount > 0 && (
                      <>
                        {" "}
                        <strong className="font-mono text-ink">
                          {vocabCount}
                        </strong>
                      </>
                    )}
                  </span>
                </Link>
                {writingAvgScore !== null && (
                  <Link
                    href="/writing"
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-inset px-2.5 py-1 font-medium text-ink-body transition hover:border-line-strong hover:text-ink"
                  >
                    <Sparkles className="h-3 w-3 text-ink-muted" />
                    <span>
                      {lang === "bn" ? "AI রাইটিং গড়" : "AI Writing Avg"}{" "}
                      <strong className="font-mono text-ink">
                        {writingAvgScore}/100
                      </strong>
                    </span>
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Right Stacked Telemetry & Quick Utilities (5 cols) */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-2">
            {/* Metric 1: Completed */}
            <div className="studio-bento flex flex-col justify-between rounded-3xl p-5">
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink-muted">
                {lang === "bn" ? "সম্পন্ন অধ্যায়" : "Completed"}
              </span>
              <div className="mt-4">
                <p className="font-mono text-3xl font-bold tracking-tight tabular-nums text-ink">
                  {completed.length}
                  <span className="text-base font-normal text-ink-muted">
                    /{allLessons.length}
                  </span>
                </p>
                <p className="mt-1 text-xs text-ink-muted">
                  {lang === "bn" ? "ধারাবাহিক অগ্রগতি" : "Sequential mastery"}
                </p>
              </div>
            </div>

            {/* Metric 2: Study Time */}
            <div className="studio-bento flex flex-col justify-between rounded-3xl p-5">
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink-muted">
                {lang === "bn" ? "বাকি সময়" : "Study Left"}
              </span>
              <div className="mt-4">
                <p className="font-mono text-3xl font-bold tracking-tight tabular-nums text-ink">
                  {formatTotalStudyDuration(totalRemainingMinutes, lang)}
                </p>
                <p className="mt-1 text-xs text-ink-muted">
                  {lang === "bn" ? "আনুমানিক অধ্যয়নকাল" : "Estimated reading"}
                </p>
              </div>
            </div>

            {/* Mistake Notebook Card */}
            <Link
              href="/mistakes"
              className="studio-bento-interactive group flex flex-col justify-between rounded-3xl p-5"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300">
                  <BookmarkCheck className="h-4 w-4" />
                </span>
                <div className="flex items-center gap-1.5">
                  {dueMistakeCount > 0 && (
                    <span className="rounded-full border border-amber-500/35 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] font-bold tabular-nums text-amber-700 dark:text-amber-300">
                      {dueMistakeCount} due
                    </span>
                  )}
                  <span className="rounded-full border border-line-strong bg-surface-inset px-2.5 py-0.5 font-mono text-xs font-bold tabular-nums text-ink">
                    {mistakeCount}
                  </span>
                </div>
              </div>
              <div className="mt-4">
                <p className="flex items-center justify-between text-sm font-semibold text-ink">
                  <span>
                    {lang === "bn" ? "ভুলের খাতা" : "Mistake Notebook"}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted transition group-hover:text-ink" />
                </p>
                <p className="mt-0.5 text-xs text-ink-muted">
                  {lang === "bn" ? "সক্রিয় পুনরাবৃত্তি" : "Active recall queue"}
                </p>
              </div>
            </Link>

            {/* Full Vector PDF Compendium Card */}
            <Link
              href="/book"
              target="_blank"
              rel="noopener noreferrer"
              className="studio-bento-interactive group flex flex-col justify-between rounded-3xl p-5"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-line-strong bg-surface-inset text-ink transition group-hover:bg-accent group-hover:text-accent-fg">
                  <BookDown className="h-4 w-4" />
                </span>
                <span className="rounded-full border border-line bg-surface-inset px-2 py-0.5 font-mono text-[10px] font-semibold text-ink-muted">
                  A4 PDF
                </span>
              </div>
              <div className="mt-4">
                <p className="flex items-center justify-between text-sm font-semibold text-ink">
                  <span>{lang === "bn" ? "সম্পূর্ণ PDF বই" : "Full PDF Book"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted transition group-hover:text-ink" />
                </p>
                <p className="mt-0.5 text-xs text-ink-muted">
                  {lang === "bn" ? "৬০ অধ্যায়ের ভেক্টর বই" : "Vector compendium"}
                </p>
              </div>
            </Link>
          </div>
        </section>

        {/* Daily Goal Ring, Exam Countdown & SM-2 Due Review Strip */}
        <StudyGoalsStrip dueCount={dueMistakeCount} />

        {/* 53-Week Monochrome Study Consistency Heatmap */}
        <StudyHeatmap />

        <StudioSectionDivider label={lang === "bn" ? "স্টুডিও" : "Workspaces"} className="mt-12" />

        {/* =======================================================
            3. WORKSPACE HUBS (4-COLUMN STUDIO GRID)
            ======================================================= */}
        <section aria-label="Study Workspaces" className="mt-14">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted">
              {lang === "bn" ? "স্টাডি ওয়ার্কস্পেস" : "Study Workspaces"}
            </span>
          </div>
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {WORKSPACE_HUBS.map(({ href, art, icon: Icon, tag, title, desc }) => (
              <Link
                key={href}
                href={href}
                className="studio-bento-interactive group relative flex flex-col justify-between overflow-hidden rounded-2xl p-5"
              >
                <WorkspaceCardArt kind={art} />
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface-inset text-ink transition group-hover:border-accent group-hover:bg-accent group-hover:text-accent-fg">
                      <Icon className="h-4 w-4" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-ink-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                  </div>
                  <p className="mt-4 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                    {tag}
                  </p>
                  <h2 className="mt-1 text-base font-bold tracking-[-0.015em] text-ink">
                    {lang === "bn" ? title.bn : title.en}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                    {lang === "bn" ? desc.bn : desc.en}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* =======================================================
            4. INTERACTIVE GRAMMAR LABS STRIP
            ======================================================= */}
        <section aria-label="Interactive Grammar Labs" className="mt-12">
          <div className="mb-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted">
              <Sparkles className="h-3.5 w-3.5 text-ink" />
              <span>
                {lang === "bn"
                  ? "ইন্টারঅ্যাক্টিভ গ্রামার ল্যাব"
                  : "Interactive Practice Labs"}
              </span>
            </div>
            <Link
              href="/labs"
              className="inline-flex items-center gap-1 text-xs font-semibold text-ink-muted transition hover:text-ink"
            >
              <span>{lang === "bn" ? "সব ল্যাব খুলুন" : "Open Playground"}</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {INTERACTIVE_LABS.map((lab) => (
              <Link
                key={lab.title.en}
                href={lab.href}
                className="studio-card-interactive group flex flex-col justify-between rounded-2xl p-4"
              >
                <div>
                  <span className="inline-block rounded-md border border-line bg-surface-inset px-2 py-0.5 font-mono text-[10px] font-semibold text-ink-body">
                    {lab.badge}
                  </span>
                  <h2 className="mt-3 text-sm font-bold text-ink">
                    {lang === "bn" ? lab.title.bn : lab.title.en}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    {lang === "bn" ? lab.desc.bn : lab.desc.en}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-[11px] font-semibold text-ink-body transition group-hover:text-ink">
                  {lang === "bn" ? "ল্যাব খুলুন" : "Launch Lab"}
                  <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* =======================================================
            5. SINGLE-FOCUS INTERACTIVE STAGE EXPLORER (NEW PARADIGM)
            ======================================================= */}
        <section id="curriculum" className="mt-16 scroll-mt-24">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted">
                {lang === "bn" ? "ধারাবাহিক সূচিপত্র" : "Sequential Index"}
              </span>
              <h2 className="mt-1 text-2xl font-bold tracking-[-0.025em] text-ink sm:text-3xl">
                {lang === "bn"
                  ? `সম্পূর্ণ ${stageCount}-ধাপের পাঠ্যক্রম`
                  : `Complete ${stageCount}-Stage Curriculum`}
              </h2>
            </div>
            <span className="rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-xs font-semibold tabular-nums text-ink-body">
              {completed.length} / {allLessons.length}{" "}
              {lang === "bn" ? "সম্পন্ন" : "completed"}
            </span>
          </div>

          {/* Unified Stage Tab Switcher + Search/Status Bar */}
          <div className="studio-bento overflow-hidden rounded-3xl">
            {/* Top Bar: Horizontal Stage Switcher Tabs */}
            <div className="border-b border-line bg-surface-inset/75 p-3">
              <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
                {stages.map((st) => {
                  const isSelected = !q && currentActiveStage === st.slug;
                  const stageDoneCount = st.lessons.filter((l) =>
                    completed.includes(`${st.slug}/${l.slug}`)
                  ).length;

                  return (
                    <button
                      key={st.slug}
                      type="button"
                      onClick={() => {
                        setStageTouched(true);
                        setSearchQuery("");
                        setActiveStage(st.slug);
                      }}
                      aria-pressed={isSelected}
                      className={`group relative flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                        isSelected
                          ? "border-transparent text-accent-fg"
                          : "border-line bg-surface text-ink-muted hover:border-line-strong hover:text-ink"
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="home-stage-pill"
                          transition={{
                            type: "spring",
                            stiffness: 460,
                            damping: 36,
                          }}
                          className="studio-btn-primary absolute inset-0 rounded-xl"
                        />
                      )}
                      <span className="relative z-10 font-mono font-bold">
                        S{st.number}
                      </span>
                      <span className="relative z-10 hidden sm:inline">
                        {st.levelLabel}
                      </span>
                      <span
                        className={`relative z-10 rounded-md px-1.5 py-0.5 font-mono text-[10px] tabular-nums ${
                          isSelected
                            ? "bg-accent-fg/15 text-accent-fg"
                            : "bg-surface-inset text-ink-muted"
                        }`}
                      >
                        {stageDoneCount}/{st.lessons.length}
                      </span>
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => {
                    setStageTouched(true);
                    setActiveStage("all");
                  }}
                  aria-pressed={!q && currentActiveStage === "all"}
                  className={`relative shrink-0 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    !q && currentActiveStage === "all"
                      ? "border-transparent text-accent-fg"
                      : "border-line bg-surface text-ink-muted hover:border-line-strong hover:text-ink"
                  }`}
                >
                  {!q && currentActiveStage === "all" && (
                    <motion.span
                      layoutId="home-stage-pill"
                      transition={{
                        type: "spring",
                        stiffness: 460,
                        damping: 36,
                      }}
                      className="studio-btn-primary absolute inset-0 rounded-xl"
                    />
                  )}
                  <span className="relative z-10">
                    {lang === "bn" ? "সব ধাপ (৬০)" : "All 60"}
                  </span>
                </button>
              </div>

              {/* Second Row: Inline Chapter Filter + Status Segmented Pill */}
              <div className="mt-3 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                  <input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      lang === "bn"
                        ? "৬০টি অধ্যায়ের যেকোনোটি খুঁজুন (যেমন: Tense, Narration, 31)..."
                        : "Filter across all 60 chapters (e.g. Tense, Voice, 31, বাংলা)..."
                    }
                    aria-label="Filter curriculum chapters"
                    className="w-full rounded-xl border border-line bg-bg py-2 pl-10 pr-9 text-xs text-ink outline-none transition placeholder:text-ink-muted focus:border-line-strong sm:text-sm"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear filter"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-ink-muted transition hover:text-ink"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                <div
                  role="group"
                  aria-label="Filter by completion status"
                  className="inline-flex shrink-0 rounded-xl border border-line bg-bg p-1"
                >
                  {(
                    [
                      { key: "all", en: "All", bn: "সব" },
                      { key: "remaining", en: "Remaining", bn: "বাকি" },
                      { key: "completed", en: "Completed", bn: "সম্পন্ন" },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setStatusFilter(tab.key)}
                      aria-pressed={statusFilter === tab.key}
                      className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                        statusFilter === tab.key
                          ? "bg-tint-active text-ink"
                          : "text-ink-muted hover:text-ink"
                      }`}
                    >
                      {lang === "bn" ? tab.bn : tab.en}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Active Stage / Search Results Body */}
            {visibleStages.length === 0 ? (
              <div className="p-12 text-center">
                <p className="text-sm font-medium text-ink">
                  {lang === "bn"
                    ? "এই ফিল্টারে কোনো পাঠ পাওয়া যায়নি।"
                    : "No chapters match your current filters."}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStageTouched(true);
                    setActiveStage("all");
                    setStatusFilter("all");
                    setSearchQuery("");
                  }}
                  className="studio-btn-primary mt-4 rounded-full px-5 py-2 text-xs font-semibold transition"
                >
                  {lang === "bn" ? "ফিল্টার রিসেট করুন" : "Reset Filters"}
                </button>
              </div>
            ) : (
              <div className="divide-y divide-line">
                {visibleStages.map((stage) => {
                  const stageDone = stage.lessons.filter((l) =>
                    completed.includes(`${stage.slug}/${l.slug}`)
                  ).length;
                  const stagePct = Math.round(
                    (stageDone / Math.max(1, stage.lessons.length)) * 100
                  );

                  return (
                    <div key={stage.slug} className="p-5 sm:p-6">
                      {/* Stage Info Strip */}
                      <div className="flex flex-wrap items-start justify-between gap-4 pb-5">
                        <div className="max-w-2xl">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-md border border-line-strong bg-surface-elevated px-2 py-0.5 font-mono text-[11px] font-bold text-ink">
                              STAGE {stage.number}
                            </span>
                            <span className="rounded-md border border-line bg-surface-inset px-2 py-0.5 font-mono text-[11px] font-medium text-ink-muted">
                              {stage.levelLabel}
                            </span>
                            <span className="font-mono text-xs tabular-nums text-ink-muted">
                              {stageDone}/{stage.lessons.length}{" "}
                              {lang === "bn" ? "সম্পন্ন" : "done"} ({stagePct}%)
                            </span>
                          </div>
                          <h3 className="mt-2.5 text-xl font-bold tracking-[-0.02em] text-ink">
                            <BiText
                              text={stage.title}
                              bnClassName="mt-0.5 text-sm font-medium tracking-normal text-ink-muted"
                            />
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-ink-body sm:text-sm">
                            {lang === "bn"
                              ? stage.description.bn
                              : stage.description.en}
                          </p>
                        </div>

                        <a
                          href={`/book?stage=${stage.slug}&lang=${lang === "en" ? "en" : "bilingual"}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-9 shrink-0 items-center gap-2 rounded-xl border border-line bg-surface-inset px-3.5 text-xs font-semibold text-ink-body transition hover:border-line-strong hover:bg-surface-hover hover:text-ink"
                        >
                          <FileDown className="h-3.5 w-3.5" />
                          <span>
                            {lang === "bn"
                              ? `ধাপ ${stage.number} PDF`
                              : `Stage ${stage.number} PDF`}
                          </span>
                        </a>
                      </div>

                      {/* Hairline Stage Progress */}
                      <div className="mb-4 h-1 w-full overflow-hidden rounded-full bg-surface-inset">
                        <div
                          style={{ width: `${stagePct}%` }}
                          className="h-full rounded-full bg-accent transition-all duration-300"
                        />
                      </div>

                      {/* Crisp 2-Column Architectural Chapter Index */}
                      <ul className="grid gap-1.5 md:grid-cols-2 md:gap-x-4">
                        {stage.visibleLessons.map((lesson) => {
                          const isDone = completed.includes(
                            `${stage.slug}/${lesson.slug}`
                          );
                          const ready = true;

                          return (
                            <li key={lesson.slug}>
                              <Link
                                href={`/lessons/${stage.slug}/${lesson.slug}`}
                                className="group flex min-h-[52px] items-center justify-between gap-3 rounded-xl border border-transparent px-3 py-2.5 transition hover:border-line hover:bg-tint-hover"
                              >
                                <div className="flex min-w-0 items-center gap-3">
                                  <span
                                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-bold tabular-nums transition ${
                                      isDone
                                        ? "border-emerald-500/35 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300"
                                        : "border-line bg-surface-inset text-ink-muted group-hover:border-line-strong group-hover:text-ink"
                                    }`}
                                  >
                                    {lesson.number}
                                  </span>
                                  <div className="min-w-0">
                                    <div className="flex items-center gap-2">
                                      <span className="truncate text-sm font-medium text-ink-body transition group-hover:text-ink">
                                        {lang === "bn"
                                          ? lesson.title.bn
                                          : lesson.title.en}
                                      </span>
                                      {!ready && (
                                        <span className="rounded border border-line bg-surface-subtle px-1.5 py-0.5 text-[10px] font-medium text-ink-muted">
                                          Soon
                                        </span>
                                      )}
                                    </div>
                                    {lang === "both" && (
                                      <span className="block truncate text-xs text-ink-muted">
                                        {lesson.title.bn}
                                      </span>
                                    )}
                                  </div>
                                </div>

                                <div className="flex shrink-0 items-center gap-2.5">
                                  <span className="font-mono text-[11px] tabular-nums text-ink-muted">
                                    {lesson.readTimes
                                      ? formatReadingTime(
                                          lesson.readTimes[lang],
                                          lang,
                                          true
                                        )
                                      : lesson.readTime}
                                  </span>
                                  {isDone ? (
                                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                                  ) : (
                                    <ArrowRight className="h-3.5 w-3.5 text-ink-muted opacity-0 transition group-hover:translate-x-0.5 group-hover:text-ink group-hover:opacity-100" />
                                  )}
                                </div>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* =======================================================
            6. ARCHITECTURAL 3-PILLAR FOOTER STRIP
            ======================================================= */}
        <section className="mt-14 grid divide-y divide-line overflow-hidden rounded-3xl border border-line bg-surface/60 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[
            {
              icon: Layers,
              title: {
                en: "Strict Prerequisite Order",
                bn: "ধারাবাহিক পাঠ্যক্রম",
              },
              desc: {
                en: "Each chapter builds cleanly on the last—no unexplained jumps.",
                bn: "একটি বিষয় না জেনে পরের কঠিন বিষয়ে যেতে হয় না।",
              },
            },
            {
              icon: Languages,
              title: {
                en: "Bilingual EN + বাংলা Mode",
                bn: "ইংরেজি ও বাংলা মাধ্যম",
              },
              desc: {
                en: "Switch anytime between English, Bengali, or side-by-side bilingual.",
                bn: "যেকোনো সময় শুধু ইংরেজি, শুধু বাংলা বা দুটো একসাথে পড়ুন।",
              },
            },
            {
              icon: CheckCircle2,
              title: {
                en: "Comparisons & Instant Drills",
                bn: "সঠিক-ভুল তুলনা ও অনুশীলনী",
              },
              desc: {
                en: "Exam mistakes dissected clearly, backed by active-recall checks.",
                bn: "সাধারণ ভুলের ব্যাখ্যা ও প্রতিটি পাঠের শেষে যাচাই পরীক্ষা।",
              },
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title.en} className="flex items-start gap-3.5 p-6">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-inset text-ink">
                <Icon className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-ink">
                  {lang === "bn" ? title.bn : title.en}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                  {lang === "bn" ? desc.bn : desc.en}
                </p>
              </div>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
