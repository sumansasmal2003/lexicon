"use client";

import Link from "next/link";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BookOpen,
  CheckCircle2,
  Circle,
  ClipboardList,
  Clock,
  Columns2,
  Eye,
  EyeOff,
  LayoutList,
  ListTree,
  Maximize2,
  PenTool,
  Printer,
  Rows3,
  Sparkles,
  Square,
  User,
  Volume2,
  X,
} from "lucide-react";
import type { SerializedChapter, SerializedUnit } from "@/lib/textbook-types";
import { useLanguage } from "../LanguageProvider";
import { TextbookActivityRenderer } from "./TextbookActivityRenderer";
import { TextbookWritingRenderer } from "./TextbookWritingRenderer";
import { ChapterAiAssistant } from "./ChapterAiAssistant";
import { SelectionToolbar } from "@/components/SelectionToolbar";

interface SiblingChapter {
  id: string;
  title: string;
  chapterNumber?: number;
}

interface Props {
  chapter: SerializedChapter;
  classChapters: SiblingChapter[];
  prevChapter: SiblingChapter | null;
  nextChapter: SiblingChapter | null;
}

type FontScale = "sm" | "base" | "lg";
type BilingualLayout = "stacked" | "split";
type SectionFilter = "all" | "reading" | "activities" | "writings";

import { USER_STATE_HYDRATED_EVENT, queueUserStatePatch } from "@/lib/user-sync";

const COMPLETED_KEY = "lexicon-textbook-completed-v1";
const FONT_KEY = "lexicon-textbook-font-v1";

const READING_SCALE_CLASS: Record<FontScale, { en: string; bn: string }> = {
  sm: { en: "text-[15px] leading-[1.75]", bn: "text-[13.5px] leading-[1.75]" },
  base: { en: "text-[16.5px] leading-[1.85]", bn: "text-[14.5px] leading-[1.8]" },
  lg: { en: "text-[18.5px] leading-[1.9]", bn: "text-[16px] leading-[1.85]" },
};

function estimateReadingMinutes(chapter: SerializedChapter): number {
  let words = 0;
  for (const u of chapter.units) {
    for (const p of u.paragraphs) {
      words += p.english.trim().split(/\s+/).filter(Boolean).length;
    }
    words += u.activities.length * 35 + u.writings.length * 60;
  }
  return Math.max(3, Math.ceil(words / 140));
}

export function TextbookChapterReader({
  chapter,
  classChapters,
  prevChapter,
  nextChapter,
}: Props) {
  const { lang } = useLanguage();

  // Reader ergonomics state
  const [activeUnitIdx, setActiveUnitIdx] = useState(0);
  const [showAllUnits, setShowAllUnits] = useState(false);
  const [sectionFilter, setSectionFilter] = useState<SectionFilter>("all");
  const [fontScale, setFontScale] = useState<FontScale>("base");
  const [bilingualLayout, setBilingualLayout] =
    useState<BilingualLayout>("stacked");
  const [masterRevealAll, setMasterRevealAll] = useState(false);
  const [hiddenBengaliIds, setHiddenBengaliIds] = useState<
    Record<string, boolean>
  >({});

  // Progress, drawers, audio & lightbox
  const [isCompleted, setIsCompleted] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [showBackTop, setShowBackTop] = useState(false);
  const [mobileOutlineOpen, setMobileOutlineOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const speechSupportedRef = useRef(false);
  const readerRef = useRef<HTMLDivElement | null>(null);

  const readMins = useMemo(() => estimateReadingMinutes(chapter), [chapter]);

  // Hydrate persisted preferences & chapter completion
  useEffect(() => {
    speechSupportedRef.current =
      typeof window !== "undefined" && "speechSynthesis" in window;

    const syncChapterPrefs = () => {
      try {
        const savedDone: string[] = JSON.parse(
          localStorage.getItem(COMPLETED_KEY) || "[]"
        );
        setIsCompleted(savedDone.includes(chapter.id));

        const savedFont = localStorage.getItem(FONT_KEY);
        if (savedFont === "sm" || savedFont === "base" || savedFont === "lg") {
          setFontScale(savedFont);
        }
      } catch {
        // ignore
      }
    };
    const id = window.setTimeout(syncChapterPrefs, 0);
    window.addEventListener(USER_STATE_HYDRATED_EVENT, syncChapterPrefs);

    return () => {
      window.clearTimeout(id);
      window.removeEventListener(USER_STATE_HYDRATED_EVENT, syncChapterPrefs);
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [chapter.id]);

  // Reading scroll progress + Back to Top visibility
  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      setShowBackTop(top > 520);
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(total > 0 ? Math.min(100, Math.max(0, (top / total) * 100)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [chapter.id, activeUnitIdx, showAllUnits]);

  // Esc closes modals/drawers
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxImage(null);
        setMobileOutlineOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const updateFontScale = (scale: FontScale) => {
    setFontScale(scale);
    try {
      localStorage.setItem(FONT_KEY, scale);
    } catch {
      // ignore
    }
    queueUserStatePatch({ textbookFont: scale });
  };

  const toggleCompleted = () => {
    try {
      const saved: string[] = JSON.parse(
        localStorage.getItem(COMPLETED_KEY) || "[]"
      );
      const next = saved.includes(chapter.id)
        ? saved.filter((x) => x !== chapter.id)
        : [...saved, chapter.id];
      localStorage.setItem(COMPLETED_KEY, JSON.stringify(next));
      setIsCompleted(next.includes(chapter.id));
      queueUserStatePatch({ textbookCompleted: next });
    } catch {
      // ignore
    }
  };

  const stopSpeech = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingId(null);
  };

  const speakText = (id: string, text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (speakingId === id) {
      stopSpeech();
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find((v) => v.lang === "en-IN") ||
      voices.find((v) => v.lang === "en-GB") ||
      voices.find((v) => v.lang.startsWith("en"));
    if (preferred) utterance.voice = preferred;
    utterance.rate = 0.94;
    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);
    setSpeakingId(id);
    window.speechSynthesis.speak(utterance);
  };

  const visibleUnits: { unit: SerializedUnit; originalIdx: number }[] =
    showAllUnits
      ? chapter.units.map((unit, originalIdx) => ({ unit, originalIdx }))
      : chapter.units[activeUnitIdx]
        ? [{ unit: chapter.units[activeUnitIdx], originalIdx: activeUnitIdx }]
        : [];

  const activeUnit = chapter.units[activeUnitIdx] ?? chapter.units[0];
  const scaleStyles = READING_SCALE_CLASS[fontScale];

  const outlinePanel = (
    <div className="space-y-6">
      {/* Current Unit Jump Links */}
      {activeUnit && (
        <div>
          <p className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-ink-muted">
            {showAllUnits
              ? lang === "bn"
                ? "এই অধ্যায়ের ইউনিট"
                : "Chapter Units"
              : lang === "bn"
                ? "এই ইউনিটে যা আছে"
                : "In This Unit"}
          </p>

          {showAllUnits ? (
            <ul className="space-y-1 border-l border-line pl-3 text-xs">
              {chapter.units.map((u, idx) => (
                <li key={u.id}>
                  <a
                    href={`#unit-${idx}`}
                    onClick={() => setMobileOutlineOpen(false)}
                    className="block py-1 font-medium text-ink-body transition hover:text-accent-text"
                  >
                    {u.title || `Unit ${idx + 1}`}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="space-y-1 border-l border-line pl-3 text-xs">
              {activeUnit.paragraphs.length > 0 && (
                <li>
                  <a
                    href={`#unit-${activeUnitIdx}-reading`}
                    onClick={() => {
                      setSectionFilter("all");
                      setMobileOutlineOpen(false);
                    }}
                    className="flex items-center justify-between py-1 font-medium text-ink-body transition hover:text-accent-text"
                  >
                    <span>Reading Passage</span>
                    <span className="font-mono text-[10px] text-ink-muted">
                      {activeUnit.paragraphs.length}¶
                    </span>
                  </a>
                </li>
              )}
              {activeUnit.activities.map((act, ai) => (
                <li key={act.id}>
                  <a
                    href={`#unit-${activeUnitIdx}-act-${ai}`}
                    onClick={() => {
                      setSectionFilter("all");
                      setMobileOutlineOpen(false);
                    }}
                    className="flex items-center justify-between gap-2 py-1 text-ink-muted transition hover:text-accent-text"
                  >
                    <span className="truncate">
                      Activity {ai + 1} · {act.type.replace(/_/g, " ")}
                    </span>
                  </a>
                </li>
              ))}
              {activeUnit.writings.length > 0 && (
                <li>
                  <a
                    href={`#unit-${activeUnitIdx}-writing`}
                    onClick={() => {
                      setSectionFilter("all");
                      setMobileOutlineOpen(false);
                    }}
                    className="flex items-center justify-between py-1 font-medium text-ink-body transition hover:text-accent-text"
                  >
                    <span>Writing Tasks</span>
                    <span className="font-mono text-[10px] text-ink-muted">
                      {activeUnit.writings.length}
                    </span>
                  </a>
                </li>
              )}
            </ul>
          )}
        </div>
      )}

      {/* Sibling Chapters Switcher in Same Class */}
      {classChapters.length > 1 && (
        <div>
          <p className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-ink-muted">
            Class {chapter.classLevel} Chapters ({classChapters.length})
          </p>
          <ul className="max-h-72 space-y-1 overflow-y-auto pr-1 text-xs">
            {classChapters.map((c, idx) => {
              const isCurrent = c.id === chapter.id;
              return (
                <li key={c.id}>
                  <Link
                    href={`/textbooks/chapter/${c.id}`}
                    onClick={() => setMobileOutlineOpen(false)}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`flex items-start gap-2 rounded-lg px-2.5 py-1.5 transition ${
                      isCurrent
                        ? "bg-accent-soft font-semibold text-accent-text"
                        : "text-ink-body hover:bg-surface-subtle hover:text-ink"
                    }`}
                  >
                    <span className="mt-0.5 font-mono text-[10px] opacity-75">
                      {String(c.chapterNumber ?? idx + 1).padStart(2, "0")}
                    </span>
                    <span className="line-clamp-2">{c.title}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-8">
      {/* Sticky Chapter Ergonomics Control Bar */}
      <div className="print-hidden studio-dock sticky top-[4.75rem] z-30 mb-6 rounded-2xl px-3 py-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Left: Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex min-w-0 items-center gap-1.5 text-xs font-medium text-ink-muted"
          >
            <Link href="/textbooks" className="shrink-0 transition hover:text-ink">
              Textbooks
            </Link>
            <span className="opacity-45">/</span>
            <Link
              href={`/textbooks/class/${chapter.classLevel}`}
              className="shrink-0 font-semibold text-accent-text hover:underline"
            >
              Class {chapter.classLevel}
            </Link>
            <span className="hidden opacity-45 md:inline">/</span>
            <span className="hidden max-w-[220px] truncate text-ink md:inline">
              {chapter.title}
            </span>
          </nav>

          {/* Right: Text Size + Split/Stack + Master Answers + All Units + Outline + Print */}
          <div className="flex flex-wrap items-center gap-1.5">
            {/* A- / A / A+ Text Size */}
            <div
              role="group"
              aria-label="Reading font size"
              className="inline-flex h-8 items-center rounded-lg border border-line bg-bg p-0.5"
            >
              {(
                [
                  { key: "sm", label: "A-" },
                  { key: "base", label: "A" },
                  { key: "lg", label: "A+" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => updateFontScale(opt.key)}
                  aria-pressed={fontScale === opt.key}
                  className={`rounded-md px-2 py-0.5 text-[11px] font-semibold transition ${
                    fontScale === opt.key
                      ? "bg-accent text-accent-fg shadow-2xs"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Bilingual Side-by-Side vs. Stacked Toggle (only relevant in EN+বাং mode on md+) */}
            {lang === "both" && (
              <button
                type="button"
                onClick={() =>
                  setBilingualLayout((m) =>
                    m === "stacked" ? "split" : "stacked"
                  )
                }
                title={
                  bilingualLayout === "split"
                    ? "Switch to stacked EN / বাংলা paragraphs"
                    : "View English & বাংলা side by side"
                }
                aria-pressed={bilingualLayout === "split"}
                className={`hidden h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold transition md:inline-flex ${
                  bilingualLayout === "split"
                    ? "border-accent-border bg-accent-soft text-accent-text"
                    : "border-line bg-bg text-ink-body hover:border-line-strong hover:text-ink"
                }`}
              >
                {bilingualLayout === "split" ? (
                  <>
                    <Rows3 className="h-3.5 w-3.5" />
                    <span>Stacked</span>
                  </>
                ) : (
                  <>
                    <Columns2 className="h-3.5 w-3.5" />
                    <span>Side-by-Side</span>
                  </>
                )}
              </button>
            )}

            {/* Master Reveal All Answers */}
            {(chapter.activityCount > 0 || chapter.writingCount > 0) && (
              <button
                type="button"
                onClick={() => setMasterRevealAll((v) => !v)}
                aria-pressed={masterRevealAll}
                title="Toggle all activity & writing answers across the chapter"
                className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold transition ${
                  masterRevealAll
                    ? "border-emerald-500/40 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300"
                    : "border-line bg-bg text-ink-body hover:border-line-strong hover:text-ink"
                }`}
              >
                {masterRevealAll ? (
                  <EyeOff className="h-3.5 w-3.5" />
                ) : (
                  <Eye className="h-3.5 w-3.5" />
                )}
                <span className="hidden sm:inline">
                  {masterRevealAll ? "Hide All Keys" : "All Keys"}
                </span>
              </button>
            )}

            {/* Single Unit vs All Units */}
            {chapter.units.length > 1 && (
              <button
                type="button"
                onClick={() => setShowAllUnits((v) => !v)}
                aria-pressed={showAllUnits}
                className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold transition ${
                  showAllUnits
                    ? "border-accent-border bg-accent-soft text-accent-text"
                    : "border-line bg-bg text-ink-body hover:border-line-strong hover:text-ink"
                }`}
              >
                <LayoutList className="h-3.5 w-3.5" />
                <span className="hidden lg:inline">
                  {showAllUnits ? "Single Unit" : "All Units"}
                </span>
              </button>
            )}

            {/* Mobile Outline Drawer Button (< xl) */}
            <button
              type="button"
              onClick={() => setMobileOutlineOpen(true)}
              aria-label="Open chapter outline and lessons"
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-bg px-2.5 text-xs font-semibold text-ink-body transition hover:border-line-strong hover:text-ink xl:hidden"
            >
              <ListTree className="h-3.5 w-3.5 text-accent-text" />
              <span className="hidden sm:inline">Outline</span>
            </button>

            <button
              type="button"
              onClick={() => setAiOpen(true)}
              aria-label="Open Chapter AI Assistant"
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-accent-border bg-accent-soft px-2.5 text-xs font-semibold text-accent-text transition hover:bg-accent hover:text-accent-fg"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Ask AI</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              aria-label="Print chapter handout"
              className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-accent px-3 text-xs font-semibold text-accent-fg shadow-2xs transition hover:bg-accent-hover"
            >
              <Printer className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Print</span>
            </button>
          </div>
        </div>

        {/* Hairline Reading Progress Bar */}
        <div
          role="progressbar"
          aria-valuenow={Math.round(scrollPct)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Chapter reading progress"
          className="mt-2 h-0.5 w-full overflow-hidden rounded-full bg-surface-subtle"
        >
          <div
            style={{ width: `${scrollPct}%` }}
            className="h-full rounded-full bg-accent transition-[width] duration-150"
          />
        </div>
      </div>

      {/* Main 2-Column Editorial Workspace */}
      <div className="grid gap-8 xl:grid-cols-12">
        <div ref={readerRef} className="min-w-0 xl:col-span-9">
          {/* Editorial Chapter Hero Header */}
          <header className="chapter-print-card studio-bento rounded-2xl p-5 shadow-2xs sm:p-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              {chapter.coverImage && (
                <button
                  type="button"
                  onClick={() =>
                    setLightboxImage({
                      src: chapter.coverImage!,
                      alt: chapter.title,
                    })
                  }
                  aria-label={`Zoom cover for ${chapter.title}`}
                  className="group relative shrink-0 self-start overflow-hidden rounded-xl border border-line bg-surface-subtle shadow-xs transition hover:border-accent-border"
                  style={{ width: 92, height: 122, minWidth: 92 }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={chapter.coverImage}
                    alt={chapter.title}
                    width={92}
                    height={122}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                  <span className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1 bg-black/55 py-1 text-[10px] font-semibold text-white opacity-0 transition group-hover:opacity-100">
                    <Maximize2 className="h-2.5 w-2.5" />
                    Zoom
                  </span>
                </button>
              )}

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-md border border-accent-border bg-accent-soft px-2.5 py-0.5 font-mono font-bold text-accent-text">
                      CLASS {chapter.classLevel}
                    </span>
                    {chapter.chapterNumber !== undefined && (
                      <span className="rounded-md border border-line bg-bg px-2.5 py-0.5 font-mono font-medium text-ink-muted">
                        Lesson {chapter.chapterNumber}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 rounded-md border border-line bg-bg px-2.5 py-0.5 font-mono text-ink-muted">
                      <Clock className="h-3 w-3 text-accent-text" />~{readMins}{" "}
                      min
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={toggleCompleted}
                    aria-pressed={isCompleted}
                    className={`print-hidden inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                      isCompleted
                        ? "border-emerald-500/40 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300"
                        : "border-line bg-bg text-ink-muted hover:border-line-strong hover:text-ink"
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

                <h1 className="mt-3 text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-4xl">
                  {chapter.title}
                </h1>

                {chapter.author && (
                  <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted">
                    <User className="h-4 w-4 text-accent-text" />
                    <span>By {chapter.author}</span>
                  </p>
                )}

                {/* Chapter Scope Pills */}
                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-3.5 font-mono text-[11px] text-ink-muted">
                  <span className="rounded-md bg-bg px-2.5 py-1">
                    {chapter.unitCount} Units
                  </span>
                  <span className="rounded-md bg-bg px-2.5 py-1">
                    {chapter.paragraphCount} Reading Blocks
                  </span>
                  <span className="rounded-md bg-bg px-2.5 py-1">
                    {chapter.activityCount} Activities
                  </span>
                  {chapter.writingCount > 0 && (
                    <span className="rounded-md bg-bg px-2.5 py-1">
                      {chapter.writingCount} Writing Tasks
                    </span>
                  )}
                </div>
              </div>
            </div>
          </header>

          {/* Unit Tabs + Quick Section Filter Strip */}
          <div className="print-hidden mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {chapter.units.length > 1 && !showAllUnits ? (
              <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
                {chapter.units.map((u, idx) => {
                  const active = activeUnitIdx === idx;
                  return (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => {
                        stopSpeech();
                        setActiveUnitIdx(idx);
                      }}
                      aria-pressed={active}
                      className={`shrink-0 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                        active
                          ? "border-accent bg-accent text-accent-fg shadow-2xs"
                          : "border-line bg-surface text-ink-body hover:border-line-strong hover:text-ink"
                      }`}
                    >
                      {u.title || `Unit ${idx + 1}`}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div />
            )}

            {/* Quick Section Filter (All / Reading / Activities / Writing) */}
            <div
              role="group"
              aria-label="Filter chapter content"
              className="inline-flex shrink-0 self-start rounded-xl border border-line bg-surface p-0.5 sm:self-auto"
            >
              {(
                [
                  { key: "all", en: "All", bn: "সব" },
                  { key: "reading", en: "Reading", bn: "পাঠ্যাংশ" },
                  { key: "activities", en: "Activities", bn: "অনুশীলনী" },
                  { key: "writings", en: "Writing", bn: "রাইটিং" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setSectionFilter(tab.key)}
                  aria-pressed={sectionFilter === tab.key}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    sectionFilter === tab.key
                      ? "bg-accent text-accent-fg shadow-2xs"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {lang === "bn" ? tab.bn : tab.en}
                </button>
              ))}
            </div>
          </div>

          {/* Units Workspace */}
          <div className="mt-7 space-y-12">
            {visibleUnits.map(({ unit, originalIdx }) => {
              const showReading =
                (sectionFilter === "all" || sectionFilter === "reading") &&
                unit.paragraphs.length > 0;
              const showActivities =
                (sectionFilter === "all" || sectionFilter === "activities") &&
                unit.activities.length > 0;
              const showWritings =
                (sectionFilter === "all" || sectionFilter === "writings") &&
                unit.writings.length > 0;

              const unitFullEnglish = unit.paragraphs
                .map((p) => p.english)
                .filter(Boolean)
                .join(" ");
              const unitSpeechKey = `unit-speech-${unit.id}`;

              return (
                <section
                  key={unit.id}
                  id={`unit-${originalIdx}`}
                  className="scroll-mt-32 space-y-8"
                >
                  {/* Unit Title Header */}
                  <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-3">
                    <div>
                      <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-accent-text">
                        Unit {originalIdx + 1} of {chapter.units.length}
                      </span>
                      <h2 className="mt-0.5 text-xl font-bold text-ink sm:text-2xl">
                        {unit.title}
                      </h2>
                    </div>

                    {showReading && unitFullEnglish && (
                      <button
                        type="button"
                        onClick={() =>
                          speakText(unitSpeechKey, unitFullEnglish)
                        }
                        className={`print-hidden inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition ${
                          speakingId === unitSpeechKey
                            ? "border-accent bg-accent text-accent-fg"
                            : "border-line bg-surface text-ink-body hover:border-accent-border hover:bg-accent-soft hover:text-accent-text"
                        }`}
                      >
                        {speakingId === unitSpeechKey ? (
                          <>
                            <Square className="h-3 w-3 fill-current" />
                            <span>Stop Audio</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="h-3.5 w-3.5 text-accent-text" />
                            <span>Listen to Unit</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  {/* =========================================================
                      1. EDITORIAL BILINGUAL READING PASSAGE SHEET
                     ========================================================= */}
                  {showReading && (
                    <div
                      id={`unit-${originalIdx}-reading`}
                      className="scroll-mt-32 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent-text">
                          <BookOpen className="h-4 w-4" />
                          {lang === "bn"
                            ? "পাঠ্যাংশ ও বাংলা অনুবাদ"
                            : "Reading Passage & Bilingual Translation"}
                        </h3>
                        {lang === "both" && (
                          <span className="hidden font-mono text-[10.5px] text-ink-muted md:inline">
                            {bilingualLayout === "split"
                              ? "Side-by-Side EN | বাংলা"
                              : "Stacked EN + বাংলা"}
                          </span>
                        )}
                      </div>

                      <div className="overflow-hidden studio-bento rounded-2xl">
                        {/* Side-by-Side Column Header */}
                        {lang === "both" && bilingualLayout === "split" && (
                          <div className="hidden grid-cols-2 border-b border-line bg-surface-subtle/60 text-[11px] font-bold uppercase tracking-wider text-ink-muted md:grid">
                            <div className="border-r border-line px-6 py-2.5 text-ink">
                              English Text
                            </div>
                            <div className="px-6 py-2.5 text-accent-text">
                              বাংলা অনুবাদ (Bengali Meaning)
                            </div>
                          </div>
                        )}

                        <div className="divide-y divide-line">
                          {unit.paragraphs.map((block, bi) => {
                            const paraSpeechKey = `para-${block.id}`;
                            const isSpeaking = speakingId === paraSpeechKey;
                            const bnHidden = Boolean(hiddenBengaliIds[block.id]);

                            return (
                              <div
                                key={block.id}
                                className={`transition ${
                                  isSpeaking ? "bg-accent-soft/35" : ""
                                }`}
                              >
                                {/* Optional Illustration with Zoom Lightbox */}
                                {block.image && (
                                  <div className="border-b border-line bg-bg/75 p-4 text-center">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setLightboxImage({
                                          src: block.image!,
                                          alt: `${unit.title} illustration ${bi + 1}`,
                                        })
                                      }
                                      aria-label={`Zoom illustration ${bi + 1}`}
                                      className="group relative mx-auto inline-block overflow-hidden rounded-xl border border-line bg-surface p-1 shadow-2xs transition hover:border-accent-border"
                                    >
                                      {/* eslint-disable-next-line @next/next/no-img-element */}
                                      <img
                                        src={block.image}
                                        alt={`${unit.title} illustration ${bi + 1}`}
                                        className="mx-auto rounded-lg"
                                        style={{
                                          maxHeight: 300,
                                          maxWidth: "100%",
                                          width: "auto",
                                          objectFit: "contain",
                                          display: "block",
                                        }}
                                      />
                                      <span className="print-hidden absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-md bg-black/65 px-2 py-1 text-[10px] font-semibold text-white opacity-0 transition group-hover:opacity-100">
                                        <Maximize2 className="h-2.5 w-2.5" />
                                        Zoom
                                      </span>
                                    </button>
                                  </div>
                                )}

                                {/* Side-by-Side 2-Column Layout (md+ when EN+বাং & split) */}
                                {lang === "both" &&
                                bilingualLayout === "split" ? (
                                  <div className="grid md:grid-cols-2 md:divide-x md:divide-line">
                                    <div className="p-5 sm:p-6">
                                      <div className="mb-2 flex items-center justify-between gap-2">
                                        <span className="font-mono text-[10.5px] font-bold text-ink-muted">
                                          ¶{String(bi + 1).padStart(2, "0")}
                                        </span>
                                        {block.english && (
                                          <button
                                            type="button"
                                            onClick={() =>
                                              speakText(
                                                paraSpeechKey,
                                                block.english
                                              )
                                            }
                                            aria-label={`Listen to paragraph ${bi + 1}`}
                                            className={`print-hidden inline-flex h-6 items-center gap-1 rounded-md px-2 text-[10.5px] font-semibold transition ${
                                              isSpeaking
                                                ? "bg-accent text-accent-fg"
                                                : "text-ink-muted hover:bg-surface-subtle hover:text-ink"
                                            }`}
                                          >
                                            {isSpeaking ? (
                                              <Square className="h-2.5 w-2.5 fill-current" />
                                            ) : (
                                              <Volume2 className="h-3 w-3" />
                                            )}
                                            <span>
                                              {isSpeaking ? "Stop" : "Listen"}
                                            </span>
                                          </button>
                                        )}
                                      </div>
                                      <p
                                        className={`whitespace-pre-line text-ink ${scaleStyles.en}`}
                                      >
                                        {block.english}
                                      </p>
                                    </div>

                                    <div className="border-t border-line bg-bg/45 p-5 sm:p-6 md:border-t-0">
                                      <p
                                        className={`whitespace-pre-line text-ink-body ${scaleStyles.bn}`}
                                      >
                                        {block.bengali}
                                      </p>
                                    </div>
                                  </div>
                                ) : (
                                  /* Stacked Editorial Layout */
                                  <div className="space-y-3 p-5 sm:p-6">
                                    <div className="flex items-center justify-between gap-2">
                                      <span className="font-mono text-[10.5px] font-bold text-ink-muted">
                                        ¶{String(bi + 1).padStart(2, "0")}
                                      </span>
                                      <div className="print-hidden flex items-center gap-1.5">
                                        {lang !== "bn" && block.english && (
                                          <button
                                            type="button"
                                            onClick={() =>
                                              speakText(
                                                paraSpeechKey,
                                                block.english
                                              )
                                            }
                                            aria-label={`Listen to paragraph ${bi + 1}`}
                                            className={`inline-flex h-6 items-center gap-1 rounded-md px-2 text-[10.5px] font-semibold transition ${
                                              isSpeaking
                                                ? "bg-accent text-accent-fg"
                                                : "text-ink-muted hover:bg-surface-subtle hover:text-ink"
                                            }`}
                                          >
                                            {isSpeaking ? (
                                              <Square className="h-2.5 w-2.5 fill-current" />
                                            ) : (
                                              <Volume2 className="h-3 w-3" />
                                            )}
                                            <span>
                                              {isSpeaking ? "Stop" : "Listen"}
                                            </span>
                                          </button>
                                        )}

                                        {lang === "both" && block.bengali && (
                                          <button
                                            type="button"
                                            onClick={() =>
                                              setHiddenBengaliIds((prev) => ({
                                                ...prev,
                                                [block.id]: !prev[block.id],
                                              }))
                                            }
                                            className="inline-flex h-6 items-center gap-1 rounded-md px-2 text-[10.5px] font-medium text-ink-muted transition hover:bg-surface-subtle hover:text-ink"
                                          >
                                            {bnHidden ? "Show বাংলা" : "Hide বাংলা"}
                                          </button>
                                        )}
                                      </div>
                                    </div>

                                    {lang !== "bn" && block.english && (
                                      <p
                                        className={`whitespace-pre-line text-ink ${scaleStyles.en}`}
                                      >
                                        {block.english}
                                      </p>
                                    )}

                                    {lang !== "en" &&
                                      block.bengali &&
                                      !bnHidden && (
                                        <p
                                          className={`whitespace-pre-line ${
                                            lang === "both"
                                              ? `rounded-xl border-l-3 border-l-accent-border bg-bg/70 px-4 py-3 text-ink-body ${scaleStyles.bn}`
                                              : `text-ink ${scaleStyles.en}`
                                          }`}
                                        >
                                          {block.bengali}
                                        </p>
                                      )}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* =========================================================
                      2. INTERACTIVE UNIT ACTIVITIES
                     ========================================================= */}
                  {showActivities && (
                    <div className="space-y-4">
                      <h3 className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent-text">
                        <ClipboardList className="h-4 w-4" />
                        {lang === "bn"
                          ? `অনুশীলনী ও অ্যাক্টিভিটি (${unit.activities.length})`
                          : `Textbook Activities (${unit.activities.length})`}
                      </h3>

                      {unit.activities.map((act, ai) => (
                        <TextbookActivityRenderer
                          key={act.id}
                          activity={act}
                          index={ai}
                          forceRevealAll={masterRevealAll}
                          anchorId={`unit-${originalIdx}-act-${ai}`}
                        />
                      ))}
                    </div>
                  )}

                  {/* =========================================================
                      3. UNIT WRITING ACTIVITIES
                     ========================================================= */}
                  {showWritings && (
                    <div
                      id={`unit-${originalIdx}-writing`}
                      className="scroll-mt-32 space-y-4"
                    >
                      <h3 className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent-text">
                        <PenTool className="h-4 w-4" />
                        {lang === "bn"
                          ? `রাইটিং স্কিল (${unit.writings.length})`
                          : `Unit Writing Activities (${unit.writings.length})`}
                      </h3>

                      {unit.writings.map((w, wi) => (
                        <TextbookWritingRenderer
                          key={w.id}
                          writing={w}
                          forceRevealAll={masterRevealAll}
                          anchorId={`unit-${originalIdx}-writing-${wi}`}
                        />
                      ))}
                    </div>
                  )}

                  {/* Empty state if filtered section has 0 items in this unit */}
                  {!showReading && !showActivities && !showWritings && (
                    <div className="studio-bento rounded-2xl p-8 text-center text-xs text-ink-muted">
                      No{" "}
                      <strong className="text-ink">{sectionFilter}</strong>{" "}
                      content in this unit.{" "}
                      <button
                        type="button"
                        onClick={() => setSectionFilter("all")}
                        className="font-semibold text-accent-text hover:underline"
                      >
                        Show all sections
                      </button>
                    </div>
                  )}

                  {/* In-Chapter Next/Prev Unit Stepper (Single Unit View) */}
                  {!showAllUnits && chapter.units.length > 1 && (
                    <div className="print-hidden flex items-center justify-between gap-2 rounded-xl border border-line bg-surface px-4 py-3 text-xs">
                      <button
                        type="button"
                        disabled={activeUnitIdx === 0}
                        onClick={() => {
                          stopSpeech();
                          setActiveUnitIdx((i) => Math.max(0, i - 1));
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-bg px-3 py-1.5 font-semibold text-ink transition hover:border-line-strong disabled:opacity-40"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        Previous Unit
                      </button>
                      <span className="font-mono font-semibold text-ink-muted">
                        Unit {activeUnitIdx + 1} / {chapter.units.length}
                      </span>
                      <button
                        type="button"
                        disabled={activeUnitIdx >= chapter.units.length - 1}
                        onClick={() => {
                          stopSpeech();
                          setActiveUnitIdx((i) =>
                            Math.min(chapter.units.length - 1, i + 1)
                          );
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 font-semibold text-accent-fg transition hover:bg-accent-hover disabled:opacity-40"
                      >
                        Next Unit
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </section>
              );
            })}
          </div>

          {/* Prev / Next Chapter Pagination */}
          <nav
            aria-label="Chapter pagination"
            className="print-hidden mt-12 grid gap-3 border-t border-line pt-6 sm:grid-cols-2"
          >
            {prevChapter ? (
              <Link
                href={`/textbooks/chapter/${prevChapter.id}`}
                className="group flex min-h-[68px] items-center gap-3 studio-bento rounded-2xl p-4 shadow-2xs transition hover:border-accent-border hover:bg-accent-soft/40"
              >
                <ArrowLeft className="h-4 w-4 shrink-0 text-accent-text transition-transform group-hover:-translate-x-0.5" />
                <div className="min-w-0">
                  <p className="text-xs text-ink-muted">
                    Previous Chapter
                    {prevChapter.chapterNumber !== undefined
                      ? ` · Lesson ${prevChapter.chapterNumber}`
                      : ""}
                  </p>
                  <p className="truncate text-sm font-semibold text-ink">
                    {prevChapter.title}
                  </p>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {nextChapter && (
              <Link
                href={`/textbooks/chapter/${nextChapter.id}`}
                className="group flex min-h-[68px] items-center justify-end gap-3 studio-bento rounded-2xl p-4 text-right shadow-2xs transition hover:border-accent-border hover:bg-accent-soft/40"
              >
                <div className="min-w-0">
                  <p className="text-xs text-ink-muted">
                    Next Chapter
                    {nextChapter.chapterNumber !== undefined
                      ? ` · Lesson ${nextChapter.chapterNumber}`
                      : ""}
                  </p>
                  <p className="truncate text-sm font-semibold text-ink">
                    {nextChapter.title}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-accent-text transition-transform group-hover:translate-x-0.5" />
              </Link>
            )}
          </nav>
        </div>

        {/* Desktop Sticky Right Outline & Class Chapter Switcher (xl+) */}
        <aside className="print-hidden hidden xl:col-span-3 xl:block">
          <div className="studio-bento sticky top-[9rem] max-h-[calc(100vh-10rem)] overflow-y-auto rounded-2xl p-4">
            {outlinePanel}
          </div>
        </aside>
      </div>

      {/* Mobile / Tablet Outline Drawer */}
      {mobileOutlineOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Chapter outline and class chapters"
          className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs xl:hidden"
          onClick={() => setMobileOutlineOpen(false)}
        >
          <div
            className="flex h-full w-80 max-w-[88vw] flex-col border-l border-line bg-bg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-line px-4 py-3.5">
              <span className="text-xs font-bold uppercase tracking-wider text-ink">
                Chapter Outline
              </span>
              <button
                type="button"
                onClick={() => setMobileOutlineOpen(false)}
                aria-label="Close outline"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface text-ink-muted hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">{outlinePanel}</div>
          </div>
        </div>
      )}

      {/* Illustration & Cover Zoom Lightbox */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.alt}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-3xl overflow-hidden studio-bento rounded-2xl p-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Close image preview"
              className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/65 text-white transition hover:bg-black/85"
            >
              <X className="h-4 w-4" />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              style={{
                maxHeight: "84vh",
                maxWidth: "100%",
                width: "auto",
                objectFit: "contain",
                borderRadius: "0.75rem",
                display: "block",
              }}
            />
          </div>
        </div>
      )}

      {/* Floating Back-to-Top Button */}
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

      {/* Highlight-to-Define Bilingual Dictionary Toolbar */}
      <SelectionToolbar containerRef={readerRef} />

      {/* Chapter AI Tutor & Custom Question Generator Drawer */}
      <ChapterAiAssistant
        chapter={chapter}
        open={aiOpen}
        onOpenChange={setAiOpen}
        hasBackTopButton={showBackTop}
      />
    </div>
  );
}
