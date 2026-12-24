"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Clock,
  Info,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
  Maximize2,
  Minimize2,
  Copy,
  Check,
  CheckCircle2,
  Circle,
  BookOpen,
  Terminal,
  FileDown,
  Hash,
  NotebookPen,
} from "lucide-react";
import { LessonContent, LessonMeta, LocalizedText } from "@/curriculum/types";
import { calculateLessonReadingTime } from "@/curriculum/reading-time";
import { useLanguage } from "./LanguageProvider";
import { BiText } from "./BiText";
import { StudioCornerTicks, StudioPageGraphic } from "./StudioGraphics";
import { ComparisonCard } from "./ComparisonCard";
import { LessonDrill } from "./LessonDrill";
import { TenseMatrix } from "./TenseMatrix";
import { IrregularVerbsLab } from "./IrregularVerbsLab";
import { VoiceTransformer } from "./VoiceTransformer";
import { ErrorLab } from "./ErrorLab";
import { FontScale, useReaderLayout } from "./ReaderLayoutProvider";
import { SpeakButton } from "./SpeakButton";
import { PronunciationCheckButton } from "./PronunciationCheckButton";
import { FocusTimerPill } from "./FocusTimerPill";
import { ChapterNotesDrawer } from "./ChapterNotesDrawer";
import { SelectionToolbar } from "./SelectionToolbar";
import {
  LAST_LESSON_KEY,
  LAST_LESSON_UPDATED_EVENT,
  queueUserStatePatch,
} from "@/lib/user-sync";
import type { LastVisitedLesson } from "@/lib/user-state-types";
import { GrammarAiAssistant } from "./GrammarAiAssistant";
import { showToast } from "./StudioToast";
import { getChapterNote, recordStudyActivity, STUDY_STATS_UPDATED_EVENT } from "@/lib/study-stats";

function persistLastVisitedLesson(entry: Omit<LastVisitedLesson, "visitedAt">) {
  if (typeof window === "undefined") return;
  const full: LastVisitedLesson = {
    ...entry,
    visitedAt: new Date().getTime(),
  };
  try {
    localStorage.setItem(LAST_LESSON_KEY, JSON.stringify(full));
  } catch {
    // ignore storage errors
  }
  queueUserStatePatch({ lastVisitedLesson: full });
  window.dispatchEvent(new Event(LAST_LESSON_UPDATED_EVENT));
}

interface Props {
  stageSlug: string;
  stageNumber: string;
  stageTitle: LocalizedText;
  slug: string;
  lesson: LessonContent | null;
  meta: LessonMeta | null;
  prev: (LessonMeta & { stageTitle: LocalizedText }) | null;
  next: (LessonMeta & { stageTitle: LocalizedText }) | null;
}

const FONT_SCALE_CLASSES: Record<FontScale, string> = {
  sm: "text-[14.5px] leading-[1.72]",
  base: "text-[16px] leading-[1.8]",
  lg: "text-[18px] leading-[1.86]",
};

export function LessonReader({
  stageSlug,
  stageNumber,
  stageTitle,
  slug,
  lesson,
  meta,
  prev,
  next,
}: Props) {
  const { lang } = useLanguage();
  const {
    leftOpen,
    rightOpen,
    focusMode,
    fontScale,
    toggleLeft,
    toggleRight,
    toggleFocusMode,
    setFontScale,
  } = useReaderLayout();

  const lessonKey = `${stageSlug}/${slug}`;
  const [progress, setProgress] = useState(0);
  const [showBackTop, setShowBackTop] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [hasNote, setHasNote] = useState(false);
  const articleRef = useRef<HTMLElement | null>(null);

  const readingStats = lesson
    ? calculateLessonReadingTime(lesson, { mode: lang })
    : null;

  useEffect(() => {
    const syncCompleted = () => {
      try {
        const saved: string[] = JSON.parse(
          localStorage.getItem("grammar-completed") || "[]"
        );
        setIsCompleted(saved.includes(lessonKey));
      } catch {
        // ignore
      }
    };
    syncCompleted();
    const syncNote = () => setHasNote(getChapterNote(lessonKey).trim().length > 0);
    syncNote();
    window.addEventListener("grammar-progress-updated", syncCompleted);
    window.addEventListener(STUDY_STATS_UPDATED_EVENT, syncNote);
    return () => {
      window.removeEventListener("grammar-progress-updated", syncCompleted);
      window.removeEventListener(STUDY_STATS_UPDATED_EVENT, syncNote);
    };
  }, [lessonKey]);

  // Persist last visited grammar lesson for smart resume in MobileTabBar & Home
  useEffect(() => {
    if (!lesson) return;
    persistLastVisitedLesson({
      stage: stageSlug,
      slug,
      number: lesson.number,
      titleEn: lesson.title.en,
      titleBn: lesson.title.bn,
    });
  }, [lesson, stageSlug, slug]);

  const toggleCompleted = () => {
    try {
      const saved: string[] = JSON.parse(
        localStorage.getItem("grammar-completed") || "[]"
      );
      const nextList = saved.includes(lessonKey)
        ? saved.filter((k) => k !== lessonKey)
        : [...saved, lessonKey];
      const nowDone = nextList.includes(lessonKey);
      localStorage.setItem("grammar-completed", JSON.stringify(nextList));
      queueUserStatePatch({ grammarCompleted: nextList });
      setIsCompleted(nowDone);
      if (nowDone) {
        recordStudyActivity(1);
        showToast(lang === "bn" ? "পাঠটি সম্পন্ন চিহ্নিত হয়েছে!" : "Chapter marked complete!", "success");
      } else {
        showToast(lang === "bn" ? "সম্পন্ন চিহ্ন সরানো হয়েছে" : "Marked incomplete");
      }
      window.dispatchEvent(new Event("grammar-progress-updated"));
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      setShowBackTop(scrollTop > 550);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, [slug]);

  const handleCopyFormula = async (id: string, formula: string) => {
    try {
      await navigator.clipboard.writeText(formula);
      setCopiedId(id);
      showToast(lang === "bn" ? "সূত্র কপি হয়েছে" : "Formula copied", "success");
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleCopySectionLink = async (sectionId: string) => {
    try {
      const url = `${window.location.origin}${window.location.pathname}#${sectionId}`;
      await navigator.clipboard.writeText(url);
      window.history.replaceState(null, "", `#${sectionId}`);
      showToast(
        lang === "bn" ? "সেকশন লিংক কপি হয়েছে" : "Section link copied",
        "success"
      );
    } catch {
      showToast("Clipboard unavailable", "warn");
    }
  };

  const containerMaxWidth = focusMode
    ? "max-w-4xl"
    : !leftOpen || !rightOpen
      ? "max-w-[52rem]"
      : "max-w-3xl";

  return (
    <div
      className={`mx-auto w-full transition-[max-width] duration-300 ease-out ${containerMaxWidth}`}
    >
      {/* Sticky Obsidian Reader Control Bar */}
      <div className="studio-dock sticky top-[4.75rem] z-30 -mx-1 mb-7 overflow-hidden rounded-2xl px-2.5 pt-2 pb-2 sm:-mx-2 sm:px-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Left: Sidebar Toggle + Breadcrumb */}
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              onClick={toggleLeft}
              title={
                leftOpen
                  ? "Hide left sidebar (Shortcut: [)"
                  : "Show left sidebar (Shortcut: [)"
              }
              aria-label={leftOpen ? "Close left sidebar" : "Open left sidebar"}
              className={`inline-flex h-8 items-center gap-1.5 rounded-xl border px-2.5 text-xs font-medium transition ${
                leftOpen
                  ? "border-line-strong bg-tint-active text-ink"
                  : "border-line bg-surface-inset text-ink-muted hover:border-line-strong hover:text-ink"
              }`}
            >
              {leftOpen ? (
                <PanelLeftClose className="h-3.5 w-3.5" />
              ) : (
                <PanelLeftOpen className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">
                {lang === "bn" ? "পাঠ্যক্রম" : "Menu"}
              </span>
            </button>

            <nav
              aria-label="Breadcrumb"
              className="hidden items-center gap-1.5 truncate text-xs font-medium text-ink-muted md:flex"
            >
              <Link href="/" className="transition hover:text-ink">
                {lang === "bn" ? "হোম" : "Home"}
              </Link>
              <span className="opacity-40">/</span>
              <span className="truncate text-ink-body">
                Stage {stageNumber} ·{" "}
                {lang === "bn" ? stageTitle.bn : stageTitle.en}
              </span>
            </nav>
          </div>

          {/* Right: Font Scale + Focus Mode + Chapter PDF + Outline */}
          <div className="flex items-center gap-1.5">
            <div
              role="group"
              aria-label="Reading text size"
              className="inline-flex h-8 items-center rounded-xl border border-line bg-surface-inset p-0.5"
            >
              {(
                [
                  { key: "sm", label: "A-" },
                  { key: "base", label: "A" },
                  { key: "lg", label: "A+" },
                ] as const
              ).map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setFontScale(item.key)}
                  aria-pressed={fontScale === item.key}
                  aria-label={`Set text size ${item.key}`}
                  className={`rounded-lg px-2 py-0.5 text-[11px] font-semibold transition ${
                    fontScale === item.key
                      ? "bg-accent text-accent-fg"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {lesson && <FocusTimerPill />}

            {lesson && (
              <button
                type="button"
                onClick={() => setNotesOpen(true)}
                title="Open personal chapter notes"
                aria-label="Open chapter notes"
                className="relative inline-flex h-8 items-center gap-1.5 rounded-xl border border-line bg-surface-inset px-2.5 text-xs font-medium text-ink-muted transition hover:border-line-strong hover:text-ink"
              >
                <NotebookPen className="h-3.5 w-3.5" />
                <span className="hidden lg:inline">
                  {lang === "bn" ? "নোটস" : "Notes"}
                </span>
                {hasNote && (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-ink"
                  />
                )}
              </button>
            )}

            <button
              type="button"
              onClick={toggleFocusMode}
              title={
                focusMode
                  ? "Exit Focus Mode (Shortcut: F)"
                  : "Focus Mode — hide both sidebars (Shortcut: F)"
              }
              aria-pressed={focusMode}
              className={`hidden h-8 items-center gap-1.5 rounded-xl border px-2.5 text-xs font-medium transition sm:inline-flex ${
                focusMode
                  ? "border-line-strong bg-tint-active text-ink"
                  : "border-line bg-surface-inset text-ink-muted hover:border-line-strong hover:text-ink"
              }`}
            >
              {focusMode ? (
                <Minimize2 className="h-3.5 w-3.5" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" />
              )}
              <span>{focusMode ? "Exit Focus" : "Focus"}</span>
            </button>

            {lesson && (
              <a
                href={`/book?chapter=${lesson.number}&lang=${lang === "en" ? "en" : "bilingual"}&autoprint=1`}
                target="_blank"
                rel="noopener noreferrer"
                title={
                  lang === "bn"
                    ? `অধ্যায় ${lesson.number} PDF ডাউনলোড করুন`
                    : `Export Chapter ${lesson.number} as Vector PDF`
                }
                aria-label={`Export Chapter ${lesson.number} as PDF`}
                className="inline-flex h-8 items-center gap-1.5 rounded-xl border border-line bg-surface-inset px-2.5 text-xs font-medium text-ink-muted transition hover:border-line-strong hover:bg-surface-hover hover:text-ink"
              >
                <FileDown className="h-3.5 w-3.5" />
                <span className="hidden md:inline">
                  {lang === "bn" ? "PDF" : "Chapter PDF"}
                </span>
              </a>
            )}

            {lesson && (
              <button
                type="button"
                onClick={toggleRight}
                title={
                  rightOpen
                    ? "Hide right sidebar (Shortcut: ])"
                    : "Show right sidebar (Shortcut: ])"
                }
                aria-label={
                  rightOpen ? "Close right sidebar" : "Open right sidebar"
                }
                className={`inline-flex h-8 items-center gap-1.5 rounded-xl border px-2.5 text-xs font-medium transition ${
                  rightOpen
                    ? "border-line-strong bg-tint-active text-ink"
                    : "border-line bg-surface-inset text-ink-muted hover:border-line-strong hover:text-ink"
                }`}
              >
                <span className="hidden sm:inline">
                  {lang === "bn" ? "সূচি" : "Outline"}
                </span>
                {rightOpen ? (
                  <PanelRightClose className="h-3.5 w-3.5" />
                ) : (
                  <PanelRightOpen className="h-3.5 w-3.5" />
                )}
              </button>
            )}
          </div>
        </div>

        {/* Hairline Reading Progress Bar */}
        {lesson && (
          <div
            role="progressbar"
            aria-valuenow={Math.round(progress)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Lesson reading progress"
            className="mt-2 h-0.5 w-full overflow-hidden rounded-full bg-surface-inset"
          >
            <div
              className="h-full rounded-full bg-accent transition-[width] duration-150 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
      </div>

      {/* Mobile Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-4 flex flex-wrap items-center gap-1.5 text-xs font-medium text-ink-muted md:hidden"
      >
        <Link href="/" className="transition hover:text-ink">
          {lang === "bn" ? "হোম" : "Home"}
        </Link>
        <span className="opacity-45">/</span>
        <span>
          Stage {stageNumber} · {lang === "bn" ? stageTitle.bn : stageTitle.en}
        </span>
      </nav>

      {!lesson ? (
        <div className="studio-card rounded-2xl p-8">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-surface-elevated px-2.5 py-1 font-mono text-xs font-semibold text-ink">
            <BookOpen className="h-3.5 w-3.5" />
            LESSON {meta?.number ?? "--"}
          </span>
          <h1 className="mt-3 text-2xl font-bold text-ink">
            {meta ? (
              <BiText
                text={meta.title}
                bnClassName="mt-1 text-lg font-medium text-ink-muted"
              />
            ) : (
              slug.replace(/-/g, " ")
            )}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-ink-body">
            {lang === "bn"
              ? "এই পাঠটি পাঠ্যক্রমে যুক্ত করা হয়েছে এবং শীঘ্রই পূর্ণাঙ্গ বাংলা-ইংরেজি ব্যাখ্যাসহ প্রকাশ করা হবে।"
              : "This sequential lesson is mapped in the curriculum and ready to be populated."}
          </p>
        </div>
      ) : (
        <>
          {/* Editorial Lesson Header Card */}
          <header className="studio-card relative overflow-hidden rounded-3xl p-5 sm:p-8">
            <StudioCornerTicks className="print-hidden" />
            <StudioPageGraphic
              variant="grammar"
              className="print-hidden pointer-events-none absolute -right-6 -bottom-4 hidden h-44 w-60 opacity-45 md:block"
            />
            <div className="relative z-10 mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-md border border-line-strong bg-surface-elevated px-2.5 py-1 font-mono font-bold text-ink">
                  LESSON {lesson.number}
                </span>
                <span className="rounded-md border border-line bg-surface-inset px-2.5 py-1 font-mono font-medium text-ink-muted">
                  CEFR {lesson.cefr}
                </span>
                <span
                  title={
                    readingStats
                      ? `~${readingStats.wordCount.toLocaleString()} words · ${lesson.drill.length} practice questions`
                      : undefined
                  }
                  className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface-inset px-2.5 py-1 text-ink-muted"
                >
                  <Clock className="h-3.5 w-3.5 text-ink-body" />
                  {readingStats?.label ?? lesson.readTime}
                </span>
                <span className="inline-flex items-center gap-1 rounded-md border border-line bg-surface-inset px-2.5 py-1 text-ink-muted">
                  <BookOpen className="h-3.5 w-3.5 text-ink-body" />
                  {lesson.sections.length}{" "}
                  {lang === "bn" ? "অংশ" : "Sections"}
                </span>
              </div>

              <button
                type="button"
                onClick={toggleCompleted}
                aria-pressed={isCompleted}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                  isCompleted
                    ? "border-emerald-500/40 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300"
                    : "border-line bg-surface-inset text-ink-muted hover:border-line-strong hover:text-ink"
                }`}
              >
                {isCompleted ? (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                ) : (
                  <Circle className="h-3.5 w-3.5" />
                )}
                <span>
                  {isCompleted
                    ? lang === "bn"
                      ? "সম্পন্ন"
                      : "Completed"
                    : lang === "bn"
                      ? "সম্পন্ন চিহ্নিত করুন"
                      : "Mark Complete"}
                </span>
              </button>
            </div>

            <h1 className="text-2xl font-bold tracking-[-0.025em] text-ink sm:text-4xl">
              <BiText
                text={lesson.title}
                bnClassName="mt-2 text-lg sm:text-2xl font-medium tracking-normal text-ink-body"
              />
            </h1>

            <div className="mt-4 border-t border-line pt-4 text-sm leading-relaxed text-ink-body sm:text-base">
              <BiText
                text={lesson.subtitle}
                bnClassName="mt-1.5 text-sm leading-relaxed text-ink-muted"
              />
            </div>
          </header>

          {/* Lesson Sections */}
          <article
            ref={articleRef}
            className={`mt-10 space-y-12 ${FONT_SCALE_CLASSES[fontScale]}`}
          >
            {lesson.sections.map((section, sectionIndex) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-32 space-y-5 border-b border-line pb-10 last:border-b-0 last:pb-0"
              >
                {/* Section Heading with Number Badge + Hover # Deep-Link Copy */}
                <div className="group/heading flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-start gap-3">
                    <span className="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-line-strong bg-surface-elevated font-mono text-xs font-bold text-ink">
                      {String(sectionIndex + 1).padStart(2, "0")}
                    </span>
                    <h2 className="text-xl font-bold tracking-[-0.02em] text-ink sm:text-2xl">
                      <BiText
                        text={section.heading}
                        bnClassName="mt-1 text-sm sm:text-base font-medium tracking-normal text-ink-muted"
                      />
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopySectionLink(section.id)}
                    title={lang === "bn" ? "এই অংশের লিংক কপি করুন" : "Copy link to this section"}
                    aria-label={`Copy direct link to section ${sectionIndex + 1}`}
                    className="print-hidden mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-transparent text-ink-muted opacity-40 transition hover:border-line-strong hover:bg-surface-elevated hover:text-ink group-hover/heading:opacity-100 focus-visible:opacity-100"
                  >
                    <Hash className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Section Body */}
                <div className="text-ink-body">
                  <BiText
                    text={section.body}
                    bnClassName="mt-2.5 text-ink-muted"
                  />
                </div>

                {/* Copyable Terminal-Grade Formula Card */}
                {section.formula && (
                  <div className="studio-card overflow-hidden rounded-xl">
                    <div className="flex items-center justify-between border-b border-line bg-surface-elevated px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                      <span className="inline-flex items-center gap-2 text-ink">
                        <span aria-hidden="true" className="flex items-center gap-1">
                          <span className="h-2 w-2 rounded-full bg-ink/20" />
                          <span className="h-2 w-2 rounded-full bg-ink/15" />
                          <span className="h-2 w-2 rounded-full bg-ink/10" />
                        </span>
                        <Terminal className="h-3.5 w-3.5 text-ink-muted" />
                        {lang === "bn" ? "মূল সূত্র" : "Core Formula"}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopyFormula(section.id, section.formula!)
                        }
                        aria-label="Copy grammar formula"
                        className="inline-flex items-center gap-1 rounded-md border border-transparent px-2 py-0.5 text-[11px] font-medium text-ink-muted transition hover:border-line hover:bg-surface-inset hover:text-ink"
                      >
                        {copiedId === section.id ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                            <span className="text-emerald-700 dark:text-emerald-300">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <div className="overflow-x-auto border-l-2 border-l-ink bg-surface-inset px-4 py-3.5 font-mono text-xs leading-relaxed text-ink sm:text-sm">
                      {section.formula}
                    </div>
                  </div>
                )}

                {section.widget === "tense-matrix" && <TenseMatrix />}
                {section.widget === "irregular-verbs" && <IrregularVerbsLab />}
                {section.widget === "voice-transformer" && (
                  <VoiceTransformer
                    defaultCategory={
                      lesson.number === "42" ? "advanced" : "core"
                    }
                  />
                )}
                {section.widget === "error-lab" && <ErrorLab />}

                {/* Dual Responsive Table (Desktop Table + Mobile Stacked Cards) */}
                {section.table && (
                  <div className="studio-card overflow-hidden rounded-2xl">
                    {section.table.caption && (
                      <div className="border-b border-line bg-surface-elevated/70 px-4 py-2.5 text-xs font-semibold text-ink">
                        <BiText text={section.table.caption} inline />
                      </div>
                    )}

                    {/* Desktop Table */}
                    <div className="hidden overflow-x-auto sm:block">
                      <table className="w-full border-collapse text-left text-xs sm:text-sm">
                        <thead>
                          <tr className="border-b border-line bg-surface-subtle/60">
                            {section.table.headers.map((h, i) => (
                              <th
                                key={i}
                                scope="col"
                                className="px-4 py-3 font-semibold text-ink"
                              >
                                {lang === "bn" ? h.bn : h.en}
                                {lang === "both" && h.bn !== h.en && (
                                  <span className="mt-0.5 block text-[11px] font-normal text-ink-muted">
                                    {h.bn}
                                  </span>
                                )}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-line">
                          {section.table.rows.map((row, rIdx) => (
                            <tr
                              key={rIdx}
                              className="transition hover:bg-tint-hover even:bg-tint-subtle"
                            >
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`px-4 py-3 align-top ${
                                    cIdx === 0
                                      ? "font-medium text-ink"
                                      : "text-ink-body"
                                  }`}
                                >
                                  {typeof cell === "string" ? (
                                    cell
                                  ) : (
                                    <BiText
                                      text={cell}
                                      bnClassName="mt-0.5 text-xs font-normal text-ink-muted"
                                    />
                                  )}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Mobile Stacked Cards */}
                    <div className="divide-y divide-line sm:hidden">
                      {section.table.rows.map((row, rIdx) => (
                        <div key={rIdx} className="space-y-2.5 p-4">
                          {row.map((cell, cIdx) => {
                            const header = section.table!.headers[cIdx];
                            return (
                              <div key={cIdx}>
                                {header && (
                                  <div className="text-[10.5px] font-bold uppercase tracking-wider text-ink-muted">
                                    {lang === "bn" ? header.bn : header.en}
                                  </div>
                                )}
                                <div
                                  className={`mt-0.5 text-sm leading-relaxed ${
                                    cIdx === 0
                                      ? "font-semibold text-ink"
                                      : "text-ink-body"
                                  }`}
                                >
                                  {typeof cell === "string" ? (
                                    cell
                                  ) : (
                                    <BiText
                                      text={cell}
                                      bnClassName="mt-0.5 text-xs font-normal text-ink-muted"
                                    />
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Worked Examples */}
                {section.examples && (
                  <ul className="studio-card space-y-3 rounded-2xl p-5 text-sm">
                    {section.examples.map((ex, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink/70"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="font-medium leading-relaxed text-ink">
                            {ex.en}
                          </p>
                          {ex.bn && lang !== "en" && (
                            <div className="mt-1 flex items-start gap-1.5">
                              <p className="flex-1 text-xs leading-relaxed text-ink-muted">
                                {ex.bn}
                              </p>
                              <SpeakButton
                                text={ex.bn}
                                speechLang="bn"
                                size="xs"
                              />
                            </div>
                          )}
                        </div>
                        <div className="flex shrink-0 items-center gap-1">
                          <SpeakButton text={ex.en} size="xs" />
                          <PronunciationCheckButton
                            targetText={ex.en}
                            size="xs"
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Incorrect vs. Correct Comparisons */}
                {section.comparisons && (
                  <div className="space-y-3">
                    {section.comparisons.map((comp, i) => (
                      <ComparisonCard key={i} item={comp} />
                    ))}
                  </div>
                )}

                {/* Contextual Note Callout (Dark-Native Amber) */}
                {section.note && (
                  <div className="flex items-start gap-3 rounded-2xl border border-amber-500/25 bg-amber-500/[0.07] p-4 text-sm text-amber-950 dark:text-amber-100">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                    <BiText
                      text={section.note}
                      bnClassName="mt-1.5 text-xs sm:text-sm text-amber-900/85 dark:text-amber-200/80"
                    />
                  </div>
                )}
              </section>
            ))}
          </article>

          {/* Practice Drill */}
          <div className="mt-12">
            <LessonDrill lessonKey={lessonKey} questions={lesson.drill} />
          </div>
        </>
      )}

      {/* Sequential Previous / Next Navigation */}
      <nav
        aria-label="Lesson Pagination"
        className="mt-12 grid gap-3 border-t border-line pt-6 sm:grid-cols-2"
      >
        {prev ? (
          <Link
            href={`/lessons/${prev.stage}/${prev.slug}`}
            className="studio-card-interactive group flex min-h-[68px] items-center gap-3 rounded-2xl p-4"
          >
            <ArrowLeft className="h-4 w-4 shrink-0 text-ink-muted transition-all group-hover:-translate-x-0.5 group-hover:text-ink" />
            <div className="min-w-0">
              <p className="text-xs text-ink-muted">
                {lang === "bn"
                  ? `পূর্ববর্তী · পাঠ ${prev.number}`
                  : `Previous · Lesson ${prev.number}`}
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
            href={`/lessons/${next.stage}/${next.slug}`}
            className="studio-card-interactive group flex min-h-[68px] items-center justify-end gap-3 rounded-2xl p-4 text-right"
          >
            <div className="min-w-0">
              <p className="text-xs text-ink-muted">
                {lang === "bn"
                  ? `পরবর্তী · পাঠ ${next.number}`
                  : `Up Next · Lesson ${next.number}`}
              </p>
              <p className="truncate text-sm font-semibold text-ink">
                {lang === "bn" ? next.title.bn : next.title.en}
              </p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-ink-muted transition-all group-hover:translate-x-0.5 group-hover:text-ink" />
          </Link>
        )}
      </nav>

      {lesson && (
        <>
          <SelectionToolbar
            containerRef={articleRef}
            lessonKey={lessonKey}
            onSaved={() => setHasNote(true)}
          />
          <ChapterNotesDrawer
            open={notesOpen}
            onClose={() => setNotesOpen(false)}
            lessonKey={lessonKey}
            chapterTitle={`${lesson.number}. ${lang === "bn" ? lesson.title.bn : lesson.title.en}`}
          />
          <GrammarAiAssistant
            stageSlug={stageSlug}
            slug={slug}
            chapterTitle={`${lesson.number}. ${lang === "bn" ? lesson.title.bn : lesson.title.en}`}
            hasBackTopButton={showBackTop}
          />
        </>
      )}

      {/* Floating Back to Top Button */}
      {showBackTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll back to top"
          title="Back to top"
          className="print-hidden fixed bottom-20 right-4 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-surface-elevated text-ink shadow-xl transition hover:border-accent hover:bg-accent hover:text-accent-fg md:bottom-6 md:right-6"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
