"use client";

import Link from "next/link";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowUpRight,
  Bookmark,
  Check,
  ChevronDown,
  Copy,
  Eye,
  EyeOff,
  Layers,
  Printer,
  Search,
  ShieldAlert,
  Terminal,
  X,
} from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { BiText } from "./BiText";
import { StudioCornerTicks, StudioPageGraphic } from "./StudioGraphics";
import { FlashcardModal, FlashcardItem } from "./FlashcardModal";
import { showToast } from "./StudioToast";
import { USER_STATE_HYDRATED_EVENT, queueUserStatePatch } from "@/lib/user-sync";
import type {
  CheatSheetFormula,
  CheatSheetMistake,
  CheatSheetTab,
  CheatSheetTrap,
  CheatSheetVaultData,
} from "@/curriculum/cheatsheet-types";

const BOOKMARKS_KEY = "lexicon-cheatsheet-bookmarks-v1";

function cleanHeading(text: string): string {
  return text.replace(/^\d+[a-z]?\.\s*/i, "").replace(/^[০-৯]+[কখগ]?\.\s*/, "").trim();
}

export function CheatSheetVault({ data }: { data: CheatSheetVaultData }) {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<CheatSheetTab>("formulas");
  const [stageFilter, setStageFilter] = useState<string>("all");
  const [chapterFilter, setChapterFilter] = useState<string>("all");
  const [chapterMenuOpen, setChapterMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [savedOnly, setSavedOnly] = useState(false);
  const [selfTest, setSelfTest] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [flashOpen, setFlashOpen] = useState(false);
  const chapterMenuRef = useRef<HTMLDivElement>(null);

  // Hydrate bookmarks from localStorage & cloud sync
  useEffect(() => {
    const syncBookmarks = () => {
      try {
        const raw = localStorage.getItem(BOOKMARKS_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) setBookmarks(parsed);
        } else {
          setBookmarks([]);
        }
      } catch {
        // ignore
      }
    };
    const id = window.setTimeout(syncBookmarks, 0);
    window.addEventListener(USER_STATE_HYDRATED_EVENT, syncBookmarks);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener(USER_STATE_HYDRATED_EVENT, syncBookmarks);
    };
  }, []);

  // Close custom chapter dropdown on click outside / Esc
  useEffect(() => {
    if (!chapterMenuOpen) return;
    const onDown = (e: MouseEvent) => {
      if (
        chapterMenuRef.current &&
        !chapterMenuRef.current.contains(e.target as Node)
      ) {
        setChapterMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setChapterMenuOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [chapterMenuOpen]);

  const bookmarkSet = useMemo(() => new Set(bookmarks), [bookmarks]);

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      queueUserStatePatch({ cheatsheetBookmarks: next });
      return next;
    });
    showToast("Bookmark updated");
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // ignore
    }
  };

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const selectedStageObj =
    stageFilter === "all"
      ? null
      : data.stages.find((s) => s.slug === stageFilter) ?? null;

  const q = query.trim().toLowerCase();

  const filteredFormulas = useMemo(() => {
    return data.formulas.filter((item) => {
      if (stageFilter !== "all" && item.stageSlug !== stageFilter) return false;
      if (chapterFilter !== "all" && item.lessonNumber !== chapterFilter)
        return false;
      if (savedOnly && !bookmarkSet.has(item.id)) return false;
      if (!q) return true;
      return (
        item.formula.toLowerCase().includes(q) ||
        item.sectionHeading.en.toLowerCase().includes(q) ||
        item.sectionHeading.bn.toLowerCase().includes(q) ||
        item.lessonTitle.en.toLowerCase().includes(q) ||
        item.lessonTitle.bn.toLowerCase().includes(q) ||
        item.lessonNumber.includes(q)
      );
    });
  }, [data.formulas, stageFilter, chapterFilter, savedOnly, bookmarkSet, q]);

  const filteredMistakes = useMemo(() => {
    return data.mistakes.filter((item) => {
      if (stageFilter !== "all" && item.stageSlug !== stageFilter) return false;
      if (chapterFilter !== "all" && item.lessonNumber !== chapterFilter)
        return false;
      if (savedOnly && !bookmarkSet.has(item.id)) return false;
      if (!q) return true;
      return (
        item.incorrect.toLowerCase().includes(q) ||
        item.correct.toLowerCase().includes(q) ||
        item.explanation.en.toLowerCase().includes(q) ||
        item.explanation.bn.toLowerCase().includes(q) ||
        item.lessonTitle.en.toLowerCase().includes(q) ||
        item.lessonTitle.bn.toLowerCase().includes(q) ||
        item.lessonNumber.includes(q)
      );
    });
  }, [data.mistakes, stageFilter, chapterFilter, savedOnly, bookmarkSet, q]);

  const filteredTraps = useMemo(() => {
    return data.traps.filter((item) => {
      if (stageFilter !== "all" && item.stageSlug !== stageFilter) return false;
      if (chapterFilter !== "all" && item.lessonNumber !== chapterFilter)
        return false;
      if (savedOnly && !bookmarkSet.has(item.id)) return false;
      if (!q) return true;
      return (
        item.label.toLowerCase().includes(q) ||
        item.wrong.toLowerCase().includes(q) ||
        item.right.toLowerCase().includes(q) ||
        item.lessonTitle.en.toLowerCase().includes(q) ||
        item.lessonTitle.bn.toLowerCase().includes(q) ||
        item.lessonNumber.includes(q)
      );
    });
  }, [data.traps, stageFilter, chapterFilter, savedOnly, bookmarkSet, q]);

  // Group currently visible tab items by Stage for scannable revision
  const groupedFormulas = useMemo(() => {
    const map = new Map<string, CheatSheetFormula[]>();
    for (const item of filteredFormulas) {
      const list = map.get(item.stageSlug) ?? [];
      list.push(item);
      map.set(item.stageSlug, list);
    }
    return data.stages
      .filter((s) => map.has(s.slug))
      .map((stage) => ({ stage, items: map.get(stage.slug)! }));
  }, [filteredFormulas, data.stages]);

  const groupedMistakes = useMemo(() => {
    const map = new Map<string, CheatSheetMistake[]>();
    for (const item of filteredMistakes) {
      const list = map.get(item.stageSlug) ?? [];
      list.push(item);
      map.set(item.stageSlug, list);
    }
    return data.stages
      .filter((s) => map.has(s.slug))
      .map((stage) => ({ stage, items: map.get(stage.slug)! }));
  }, [filteredMistakes, data.stages]);

  const groupedTraps = useMemo(() => {
    const map = new Map<string, CheatSheetTrap[]>();
    for (const item of filteredTraps) {
      const list = map.get(item.stageSlug) ?? [];
      list.push(item);
      map.set(item.stageSlug, list);
    }
    return data.stages
      .filter((s) => map.has(s.slug))
      .map((stage) => ({ stage, items: map.get(stage.slug)! }));
  }, [filteredTraps, data.stages]);

  const flashCards = useMemo<FlashcardItem[]>(() => {
    if (activeTab === "formulas") {
      return filteredFormulas.map((f) => ({
        id: f.id,
        badge: `Ch. ${f.lessonNumber} · Formula`,
        front: cleanHeading(lang === "bn" ? f.sectionHeading.bn : f.sectionHeading.en),
        frontSub: lang === "bn" ? f.lessonTitle.bn : f.lessonTitle.en,
        backTitle: f.formula,
        backDetail: `CEFR ${f.cefr}`,
        speakText: f.formula,
      }));
    }
    if (activeTab === "mistakes") {
      return filteredMistakes.map((m) => ({
        id: m.id,
        badge: `Ch. ${m.lessonNumber} · Mistake`,
        front: `Avoid: ${m.incorrect}`,
        frontSub: lang === "bn" ? m.lessonTitle.bn : m.lessonTitle.en,
        backTitle: m.correct,
        backDetail: lang === "bn" ? m.explanation.bn : m.explanation.en,
        speakText: m.correct,
      }));
    }
    return filteredTraps.map((t) => ({
      id: t.id,
      badge: `Ch. ${t.lessonNumber} · Trap`,
      front: t.label,
      frontSub: `Trap: ${t.wrong}`,
      backTitle: t.right,
      backDetail: lang === "bn" ? t.lessonTitle.bn : t.lessonTitle.en,
      speakText: t.right,
    }));
  }, [activeTab, filteredFormulas, filteredMistakes, filteredTraps, lang]);

  const currentCount =
    activeTab === "formulas"
      ? filteredFormulas.length
      : activeTab === "mistakes"
        ? filteredMistakes.length
        : filteredTraps.length;

  const hasActiveFilters =
    stageFilter !== "all" ||
    chapterFilter !== "all" ||
    savedOnly ||
    q.length > 0;

  const resetAllFilters = () => {
    setStageFilter("all");
    setChapterFilter("all");
    setSavedOnly(false);
    setQuery("");
  };

  const handlePrintSheet = () => {
    window.print();
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      {/* Editorial Hero Header */}
      <header className="cs-print-surface studio-bento relative overflow-hidden rounded-3xl p-6 shadow-2xs sm:p-8">
        <StudioCornerTicks className="print-hidden" />
        <StudioPageGraphic
          variant="cheatsheet"
          className="print-hidden pointer-events-none absolute -right-4 top-2 hidden h-48 w-68 opacity-55 lg:block"
        />
        <div className="relative z-10 flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-accent-border bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-text">
              <Terminal className="h-3.5 w-3.5" />
              <span>
                {lang === "bn"
                  ? "দ্রুত রিভিশন ভাণ্ডার · ৬০টি অধ্যায়"
                  : "Rapid Pre-Exam Revision Vault · All 60 Chapters"}
              </span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-4xl">
              <BiText
                text={{
                  en: "Master Formula & Common-Mistakes Cheat Sheet",
                  bn: "মাস্টার সূত্র ও সাধারণ ভুল সংশোধন চিট-শিট",
                }}
                bnClassName="mt-2 text-lg sm:text-xl font-semibold text-ink-body"
              />
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-ink-body">
              {lang === "bn"
                ? `সম্পূর্ণ ৬০টি অধ্যায় থেকে স্বয়ংক্রিয়ভাবে সংকলিত ${data.formulas.length}টি মূল সূত্র, ${data.mistakes.length}টি ভুল-সঠিক তুলনা এবং ${data.traps.length}টি পরীক্ষার ফাঁদ—খুঁজুন, বুকমার্ক করে সংরক্ষণ করুন এবং এক ক্লিকে প্রিন্ট করুন।`
                : `Dynamically compiled from all 60 chapters: ${data.formulas.length} structural formulas, ${data.mistakes.length} side-by-side Avoid vs. Correct comparisons, and ${data.traps.length} rapid-fire exam traps. Filter, bookmark your weak spots, self-test, or print a custom revision PDF.`}
            </p>
          </div>

          <div className="print-hidden flex shrink-0 flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setFlashOpen(true)}
              disabled={flashCards.length === 0}
              className="studio-btn-secondary inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs font-semibold transition disabled:opacity-40"
            >
              <Layers className="h-4 w-4" />
              <span>{lang === "bn" ? "ফ্ল্যাশকার্ড" : `Flashcards (${flashCards.length})`}</span>
            </button>
            <button
              type="button"
              onClick={handlePrintSheet}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-accent px-4 text-xs font-semibold text-accent-fg shadow-xs transition hover:bg-accent-hover"
            >
              <Printer className="h-4 w-4" />
              <span>
                {lang === "bn"
                  ? "এই শিটটি প্রিন্ট / PDF করুন"
                  : "Print / Save Filtered PDF"}
              </span>
            </button>
          </div>
        </div>

        {/* Summary Stat Strip */}
        <div className="mt-6 grid grid-cols-3 gap-3 border-t border-line pt-5 sm:max-w-xl">
          <div className="rounded-xl border border-line bg-bg px-3.5 py-2.5">
            <div className="font-mono text-xl font-bold text-ink">
              {data.formulas.length}
            </div>
            <div className="text-[11px] font-medium text-ink-muted">
              {lang === "bn" ? "মূল সূত্র" : "Core Formulas"}
            </div>
          </div>
          <div className="rounded-xl border border-line bg-bg px-3.5 py-2.5">
            <div className="font-mono text-xl font-bold text-ink">
              {data.mistakes.length}
            </div>
            <div className="text-[11px] font-medium text-ink-muted">
              {lang === "bn" ? "ভুল-সঠিক কার্ড" : "Avoid vs. Correct"}
            </div>
          </div>
          <div className="rounded-xl border border-line bg-bg px-3.5 py-2.5">
            <div className="font-mono text-xl font-bold text-ink">
              {data.traps.length}
            </div>
            <div className="text-[11px] font-medium text-ink-muted">
              {lang === "bn" ? "পরীক্ষার ফাঁদ" : "Exam Trap Audits"}
            </div>
          </div>
        </div>
      </header>

      {/* Sticky Filter & Mode Toolbar (Screen Only) */}
      <section
        aria-label="Cheat sheet filters"
        className="print-hidden studio-dock sticky top-[4.75rem] z-30 mt-6 space-y-3 rounded-2xl p-3.5 sm:p-4"
      >
        {/* Row 1: 3 Primary Tabs + Self-Test & Saved Toggles */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div
            role="tablist"
            aria-label="Cheat sheet category"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-line bg-bg p-1"
          >
            {(
              [
                {
                  key: "formulas" as const,
                  en: "Master Formulas",
                  bn: "মূল সূত্র",
                  count: filteredFormulas.length,
                  Icon: Terminal,
                },
                {
                  key: "mistakes" as const,
                  en: "Common Mistakes",
                  bn: "সাধারণ ভুল",
                  count: filteredMistakes.length,
                  Icon: AlertTriangle,
                },
                {
                  key: "traps" as const,
                  en: "Exam Traps",
                  bn: "পরীক্ষার ফাঁদ",
                  count: filteredTraps.length,
                  Icon: ShieldAlert,
                },
              ] as const
            ).map(({ key, en, bn, count, Icon }) => {
              const active = activeTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(key)}
                  className={`relative inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "text-accent-fg"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="cheatsheet-tab-pill"
                      transition={{
                        type: "spring",
                        stiffness: 480,
                        damping: 36,
                      }}
                      className="studio-btn-primary absolute inset-0 rounded-lg"
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5" />
                  <span className="relative z-10">{lang === "bn" ? bn : en}</span>
                  <span
                    className={`relative z-10 rounded px-1.5 py-0.2 font-mono text-[10px] ${
                      active
                        ? "bg-accent-fg/15 text-accent-fg"
                        : "bg-surface-subtle text-ink-muted"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Mode Pills: Saved Only + Active Recall Self-Test */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSavedOnly((v) => !v)}
              aria-pressed={savedOnly}
              className={`inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition ${
                savedOnly
                  ? "border-amber-500/40 bg-amber-500/12 text-amber-700 dark:text-amber-300"
                  : "border-line bg-bg text-ink-body hover:border-line-strong hover:text-ink"
              }`}
            >
              <Bookmark
                className={`h-3.5 w-3.5 ${savedOnly ? "fill-current" : ""}`}
              />
              <span>
                {lang === "bn" ? "সংরক্ষিত" : "Saved"} ({bookmarks.length})
              </span>
            </button>

            {activeTab !== "formulas" && (
              <button
                type="button"
                onClick={() => {
                  setSelfTest((v) => !v);
                  setRevealedIds({});
                }}
                aria-pressed={selfTest}
                className={`inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition ${
                  selfTest
                    ? "border-accent-border bg-accent-soft text-accent-text"
                    : "border-line bg-bg text-ink-body hover:border-line-strong hover:text-ink"
                }`}
              >
                {selfTest ? (
                  <Eye className="h-3.5 w-3.5" />
                ) : (
                  <EyeOff className="h-3.5 w-3.5" />
                )}
                <span>
                  {selfTest
                    ? lang === "bn"
                      ? "সব উত্তর দেখান"
                      : "Show All Fixes"
                    : lang === "bn"
                      ? "নিজেকে যাচাই করুন"
                      : "Self-Test (Hide Fixes)"}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Row 2: Search + Custom Chapter Dropdown */}
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === "bn"
                  ? "সূত্র, ভুল বাক্য বা অধ্যায় খুঁজুন (যেমন: Passive, since, unless, 41)..."
                  : "Filter formulas, mistakes, or chapters (e.g. Passive, since, comma splice, 41)..."
              }
              aria-label="Filter cheat sheet entries"
              className="w-full rounded-xl border border-line bg-bg py-2 pl-9 pr-9 text-xs text-ink outline-none transition placeholder:text-ink-muted focus:border-accent-border sm:text-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-ink-muted hover:text-ink"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Custom Chapter Picker Menu */}
          {selectedStageObj && (
            <div className="relative sm:w-64" ref={chapterMenuRef}>
              <button
                type="button"
                aria-expanded={chapterMenuOpen}
                onClick={() => setChapterMenuOpen((o) => !o)}
                className="flex h-10 w-full items-center justify-between gap-2 rounded-xl border border-line bg-bg px-3 text-left text-xs font-semibold text-ink transition hover:border-line-strong"
              >
                <span className="truncate">
                  {chapterFilter === "all"
                    ? `All Stage ${selectedStageObj.number} Chapters (${selectedStageObj.chapters.length})`
                    : `Ch. ${chapterFilter} · ${
                        selectedStageObj.chapters.find(
                          (c) => c.number === chapterFilter
                        )?.title.en ?? ""
                      }`}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-ink-muted transition-transform ${
                    chapterMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {chapterMenuOpen && (
                <div className="absolute left-0 right-0 z-30 mt-1.5 max-h-64 overflow-y-auto rounded-xl border border-line bg-surface p-1.5 shadow-xl">
                  <button
                    type="button"
                    onClick={() => {
                      setChapterFilter("all");
                      setChapterMenuOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition ${
                      chapterFilter === "all"
                        ? "bg-accent-soft font-semibold text-accent-text"
                        : "text-ink-body hover:bg-surface-subtle hover:text-ink"
                    }`}
                  >
                    <span>All Stage {selectedStageObj.number} Chapters</span>
                    {chapterFilter === "all" && <Check className="h-3.5 w-3.5" />}
                  </button>
                  <div className="my-1 border-t border-line" />
                  {selectedStageObj.chapters.map((ch) => {
                    const active = chapterFilter === ch.number;
                    return (
                      <button
                        key={ch.slug}
                        type="button"
                        onClick={() => {
                          setChapterFilter(ch.number);
                          setChapterMenuOpen(false);
                        }}
                        className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition ${
                          active
                            ? "bg-accent-soft font-semibold text-accent-text"
                            : "text-ink-body hover:bg-surface-subtle hover:text-ink"
                        }`}
                      >
                        <span className="truncate">
                          <span className="font-mono font-bold">
                            {ch.number}
                          </span>{" "}
                          · {lang === "bn" ? ch.title.bn : ch.title.en}
                        </span>
                        {active && <Check className="h-3.5 w-3.5 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Row 3: Scrollable Stage Filter Pills */}
        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
          <button
            type="button"
            onClick={() => {
              setStageFilter("all");
              setChapterFilter("all");
            }}
            aria-pressed={stageFilter === "all"}
            className={`shrink-0 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
              stageFilter === "all"
                ? "border-accent-border bg-accent-soft text-accent-text"
                : "border-line bg-bg text-ink-muted hover:border-line-strong hover:text-ink"
            }`}
          >
            {lang === "bn" ? "সব ধাপ (৭)" : "All Stages (7)"}
          </button>

          {data.stages.map((st) => {
            const active = stageFilter === st.slug;
            const stCount =
              activeTab === "formulas"
                ? st.formulaCount
                : activeTab === "mistakes"
                  ? st.mistakeCount
                  : st.trapCount;
            return (
              <button
                key={st.slug}
                type="button"
                onClick={() => {
                  setStageFilter(st.slug);
                  setChapterFilter("all");
                }}
                aria-pressed={active}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                  active
                    ? "border-accent-border bg-accent-soft font-semibold text-accent-text"
                    : "border-line bg-bg text-ink-muted hover:border-line-strong hover:text-ink"
                }`}
              >
                <span className="font-mono font-bold">S{st.number}</span>
                <span className="hidden md:inline">· {st.levelLabel}</span>
                <span className="rounded bg-surface-subtle px-1 py-0.2 font-mono text-[10px] text-ink-muted">
                  {stCount}
                </span>
              </button>
            );
          })}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="ml-auto shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-accent-text transition hover:bg-accent-soft"
            >
              Reset
            </button>
          )}
        </div>
      </section>

      {/* Active Result Count Banner */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
        <p>
          Showing{" "}
          <strong className="font-mono text-ink">{currentCount}</strong>{" "}
          {activeTab === "formulas"
            ? "grammar formulas"
            : activeTab === "mistakes"
              ? "Avoid vs. Correct cards"
              : "exam trap audits"}
          {selectedStageObj ? ` in Stage ${selectedStageObj.number}` : " across all 7 stages"}
          {savedOnly ? " (Saved Only)" : ""}.
        </p>
        {selfTest && activeTab !== "formulas" && (
          <p className="print-hidden font-medium text-accent-text">
            {lang === "bn"
              ? "সঠিক উত্তর দেখতে যেকোনো কার্ডে ক্লিক করুন।"
              : "Self-Test Active: Tap any card to reveal the exact fix."}
          </p>
        )}
      </div>

      {/* Empty State */}
      {currentCount === 0 && (
        <div className="mt-6 studio-bento rounded-2xl p-12 text-center">
          <p className="text-sm font-semibold text-ink">
            {savedOnly && bookmarks.length === 0
              ? lang === "bn"
                ? "এখনো কোনো সূত্র বা ভুল বুকমার্ক করা হয়নি।"
                : "No bookmarked items yet."
              : lang === "bn"
                ? "এই ফিল্টারে কোনো তথ্য পাওয়া যায়নি।"
                : "No cheat sheet entries match your current filter."}
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            {savedOnly && bookmarks.length === 0
              ? "Click the bookmark icon on any formula, comparison, or exam trap to build your personal pre-exam sheet."
              : "Try clearing the search box or switching to All Stages."}
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="mt-4 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-accent-fg transition hover:bg-accent-hover"
          >
            {lang === "bn" ? "সব ফিল্টার রিসেট করুন" : "Reset Filters"}
          </button>
        </div>
      )}

      {/* =================================================================
          TAB 1: MASTER FORMULAS (128 Copyable Structural Blueprints)
         ================================================================= */}
      {activeTab === "formulas" && groupedFormulas.length > 0 && (
        <div className="mt-6 space-y-10">
          {groupedFormulas.map(({ stage, items }) => (
            <section key={stage.slug} aria-labelledby={`f-stage-${stage.slug}`}>
              <div className="cs-stage-heading mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-2.5">
                <h2
                  id={`f-stage-${stage.slug}`}
                  className="flex flex-wrap items-baseline gap-2 text-base font-bold text-ink sm:text-lg"
                >
                  <span className="rounded-md border border-accent-border bg-accent-soft px-2 py-0.5 font-mono text-xs font-bold text-accent-text">
                    STAGE {stage.number}
                  </span>
                  <span>
                    {lang === "bn" ? stage.title.bn : stage.title.en}
                  </span>
                </h2>
                <span className="font-mono text-xs text-ink-muted">
                  {stage.levelLabel} · {items.length} formulas
                </span>
              </div>

              <div className="grid gap-3.5 md:grid-cols-2">
                {items.map((item) => {
                  const isSaved = bookmarkSet.has(item.id);
                  return (
                    <article
                      key={item.id}
                      className="cs-card cs-print-surface flex flex-col justify-between overflow-hidden studio-bento rounded-2xl transition hover:border-line-strong"
                    >
                      <div className="border-b border-line bg-surface-subtle/45 px-4 py-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                              <span className="font-mono font-bold text-accent-text">
                                Ch. {item.lessonNumber}
                              </span>
                              <span className="text-ink-muted">·</span>
                              <span className="truncate font-medium text-ink-muted">
                                {lang === "bn"
                                  ? item.lessonTitle.bn
                                  : item.lessonTitle.en}
                              </span>
                            </div>
                            <h3 className="mt-0.5 text-xs font-bold text-ink sm:text-sm">
                              {cleanHeading(
                                lang === "bn"
                                  ? item.sectionHeading.bn
                                  : item.sectionHeading.en
                              )}
                            </h3>
                          </div>

                          <div className="print-hidden flex shrink-0 items-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleCopy(item.id, item.formula)}
                              aria-label="Copy formula"
                              title="Copy formula"
                              className="flex h-7 w-7 items-center justify-center rounded-lg border border-line bg-bg text-ink-muted transition hover:border-line-strong hover:text-ink"
                            >
                              {copiedId === item.id ? (
                                <Check className="h-3.5 w-3.5 text-emerald-500" />
                              ) : (
                                <Copy className="h-3.5 w-3.5" />
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleBookmark(item.id)}
                              aria-pressed={isSaved}
                              aria-label={
                                isSaved ? "Remove bookmark" : "Bookmark formula"
                              }
                              title={isSaved ? "Saved" : "Save for revision"}
                              className={`flex h-7 w-7 items-center justify-center rounded-lg border transition ${
                                isSaved
                                  ? "border-amber-500/40 bg-amber-500/12 text-amber-700 dark:text-amber-300"
                                  : "border-line bg-bg text-ink-muted hover:border-line-strong hover:text-ink"
                              }`}
                            >
                              <Bookmark
                                className={`h-3.5 w-3.5 ${
                                  isSaved ? "fill-current" : ""
                                }`}
                              />
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="border-l-3 border-l-accent px-4 py-3.5 font-mono text-xs leading-relaxed text-ink sm:text-[13px]">
                        {item.formula}
                      </div>

                      <div className="print-hidden flex items-center justify-between border-t border-line bg-bg/50 px-4 py-2 text-[11px]">
                        <span className="font-mono text-ink-muted">
                          CEFR {item.cefr}
                        </span>
                        <Link
                          href={item.href}
                          className="inline-flex items-center gap-1 font-semibold text-accent-text hover:underline"
                        >
                          <span>
                            {lang === "bn" ? "পাঠে যান" : "Open Section"}
                          </span>
                          <ArrowUpRight className="h-3 w-3" />
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* =================================================================
          TAB 2: COMMON MISTAKES (177 Avoid vs. Correct Comparison Cards)
         ================================================================= */}
      {activeTab === "mistakes" && groupedMistakes.length > 0 && (
        <div className="mt-6 space-y-10">
          {groupedMistakes.map(({ stage, items }) => (
            <section key={stage.slug} aria-labelledby={`m-stage-${stage.slug}`}>
              <div className="cs-stage-heading mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-2.5">
                <h2
                  id={`m-stage-${stage.slug}`}
                  className="flex flex-wrap items-baseline gap-2 text-base font-bold text-ink sm:text-lg"
                >
                  <span className="rounded-md border border-accent-border bg-accent-soft px-2 py-0.5 font-mono text-xs font-bold text-accent-text">
                    STAGE {stage.number}
                  </span>
                  <span>
                    {lang === "bn" ? stage.title.bn : stage.title.en}
                  </span>
                </h2>
                <span className="font-mono text-xs text-ink-muted">
                  {stage.levelLabel} · {items.length} comparisons
                </span>
              </div>

              <div className="space-y-3.5">
                {items.map((item) => {
                  const isSaved = bookmarkSet.has(item.id);
                  const isHidden = selfTest && !revealedIds[item.id];

                  return (
                    <article
                      key={item.id}
                      onClick={() => selfTest && toggleReveal(item.id)}
                      className={`cs-card cs-print-surface overflow-hidden studio-bento rounded-2xl transition hover:border-line-strong ${
                        selfTest ? "cursor-pointer" : ""
                      }`}
                    >
                      {/* Top Meta Bar */}
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surface-subtle/45 px-4 py-2 text-[11px]">
                        <div className="flex min-w-0 items-center gap-1.5">
                          <span className="font-mono font-bold text-accent-text">
                            Ch. {item.lessonNumber}
                          </span>
                          <span className="text-ink-muted">·</span>
                          <span className="truncate font-semibold text-ink">
                            {lang === "bn"
                              ? item.lessonTitle.bn
                              : item.lessonTitle.en}
                          </span>
                          <span className="hidden text-ink-muted sm:inline">
                            / {cleanHeading(item.sectionHeading.en)}
                          </span>
                        </div>

                        <div
                          className="print-hidden flex shrink-0 items-center gap-1.5"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Link
                            href={item.href}
                            className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-semibold text-accent-text transition hover:bg-accent-soft"
                          >
                            <span>Lesson</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => toggleBookmark(item.id)}
                            aria-pressed={isSaved}
                            aria-label={
                              isSaved ? "Remove bookmark" : "Bookmark mistake"
                            }
                            className={`flex h-7 w-7 items-center justify-center rounded-lg border transition ${
                              isSaved
                                ? "border-amber-500/40 bg-amber-500/12 text-amber-700 dark:text-amber-300"
                                : "border-line bg-bg text-ink-muted hover:border-line-strong hover:text-ink"
                            }`}
                          >
                            <Bookmark
                              className={`h-3.5 w-3.5 ${
                                isSaved ? "fill-current" : ""
                              }`}
                            />
                          </button>
                        </div>
                      </div>

                      {/* Side-by-Side Incorrect vs. Correct */}
                      <div className="grid divide-y divide-line sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                        <div className="p-4">
                          <span className="inline-flex items-center gap-1 rounded-md bg-rose-500/10 px-2 py-0.5 text-[11px] font-semibold text-rose-600 dark:text-rose-400">
                            <X className="h-3 w-3" />
                            {lang === "bn" ? "ভুল (Avoid)" : "Avoid"}
                          </span>
                          <p className="mt-2 text-sm leading-relaxed text-ink-body line-through decoration-rose-400/70">
                            {item.incorrect}
                          </p>
                        </div>

                        <div className="p-4">
                          <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                            <Check className="h-3 w-3" />
                            {lang === "bn" ? "সঠিক (Correct)" : "Correct"}
                          </span>
                          {isHidden ? (
                            <div className="mt-2 rounded-xl border border-dashed border-line-strong bg-bg px-3 py-2.5 text-xs font-medium text-ink-muted">
                              {lang === "bn"
                                ? "মনে মনে সংশোধন করে এখানে ক্লিক করুন..."
                                : "Fix this sentence mentally, then tap to reveal..."}
                            </div>
                          ) : (
                            <p className="mt-2 text-sm font-medium leading-relaxed text-ink">
                              {item.correct}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Explanation Footer */}
                      {!isHidden && (
                        <div className="border-t border-line bg-bg/65 px-4 py-2.5 text-xs leading-relaxed text-ink-body">
                          <BiText
                            text={item.explanation}
                            bnClassName="mt-1 text-ink-muted"
                          />
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* =================================================================
          TAB 3: EXAM TRAP AUDITS (284 Rapid-Fire Wrong -> Right Rules)
         ================================================================= */}
      {activeTab === "traps" && groupedTraps.length > 0 && (
        <div className="mt-6 space-y-10">
          {groupedTraps.map(({ stage, items }) => (
            <section key={stage.slug} aria-labelledby={`t-stage-${stage.slug}`}>
              <div className="cs-stage-heading mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-2.5">
                <h2
                  id={`t-stage-${stage.slug}`}
                  className="flex flex-wrap items-baseline gap-2 text-base font-bold text-ink sm:text-lg"
                >
                  <span className="rounded-md border border-accent-border bg-accent-soft px-2 py-0.5 font-mono text-xs font-bold text-accent-text">
                    STAGE {stage.number}
                  </span>
                  <span>
                    {lang === "bn" ? stage.title.bn : stage.title.en}
                  </span>
                </h2>
                <span className="font-mono text-xs text-ink-muted">
                  {stage.levelLabel} · {items.length} exam traps
                </span>
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                {items.map((item) => {
                  const isSaved = bookmarkSet.has(item.id);
                  const isHidden = selfTest && !revealedIds[item.id];

                  return (
                    <article
                      key={item.id}
                      onClick={() => selfTest && toggleReveal(item.id)}
                      className={`cs-card cs-print-surface flex flex-col justify-between studio-bento rounded-2xl p-4 shadow-2xs transition hover:border-line-strong ${
                        selfTest ? "cursor-pointer" : ""
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <span className="font-mono text-[10.5px] font-bold text-accent-text">
                              Ch. {item.lessonNumber}
                            </span>
                            <h3 className="mt-0.5 text-xs font-bold text-ink sm:text-sm">
                              {item.label}
                            </h3>
                          </div>

                          <div
                            className="print-hidden flex shrink-0 items-center gap-1"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Link
                              href={item.href}
                              title={`Open Chapter ${item.lessonNumber}`}
                              aria-label={`Open Chapter ${item.lessonNumber}`}
                              className="flex h-7 w-7 items-center justify-center rounded-lg border border-line bg-bg text-ink-muted transition hover:border-accent-border hover:text-accent-text"
                            >
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </Link>
                            <button
                              type="button"
                              onClick={() => toggleBookmark(item.id)}
                              aria-pressed={isSaved}
                              aria-label={
                                isSaved ? "Remove bookmark" : "Bookmark trap"
                              }
                              className={`flex h-7 w-7 items-center justify-center rounded-lg border transition ${
                                isSaved
                                  ? "border-amber-500/40 bg-amber-500/12 text-amber-700 dark:text-amber-300"
                                  : "border-line bg-bg text-ink-muted hover:border-line-strong hover:text-ink"
                              }`}
                            >
                              <Bookmark
                                className={`h-3.5 w-3.5 ${
                                  isSaved ? "fill-current" : ""
                                }`}
                              />
                            </button>
                          </div>
                        </div>

                        <div className="mt-3 space-y-2 text-xs leading-relaxed">
                          <div className="flex items-start gap-2 rounded-xl bg-rose-500/[0.07] px-3 py-2 text-rose-900 dark:text-rose-200">
                            <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600 dark:text-rose-400" />
                            <span>{item.wrong}</span>
                          </div>

                          {isHidden ? (
                            <div className="rounded-xl border border-dashed border-line-strong bg-bg px-3 py-2 text-center font-medium text-ink-muted">
                              Tap to reveal fix
                            </div>
                          ) : (
                            <div className="flex items-start gap-2 rounded-xl bg-emerald-500/[0.08] px-3 py-2 font-medium text-emerald-900 dark:text-emerald-200">
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                              <span>{item.right}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
          <FlashcardModal
        open={flashOpen}
        onClose={() => setFlashOpen(false)}
        title={`Cheat Sheet — ${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}`}
        cards={flashCards}
      />
    </main>
  );
}
