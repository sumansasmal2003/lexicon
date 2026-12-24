"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BookA,
  BookOpen,
  Clock,
  Hash,
  History,
  Search,
  Sparkles,
  Tag,
  Terminal,
  Trash2,
  X,
} from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { useTheme } from "./ThemeProvider";
import { queueUserStatePatch } from "@/lib/user-sync";
import { showToast } from "./StudioToast";
import { formatReadingTime } from "@/curriculum/reading-time";
import type {
  SearchFilterTab,
  SearchIndexItem,
  SearchItemKind,
  SearchResponse,
} from "@/curriculum/search-index";

type SearchIndexModule = typeof import("@/curriculum/search-index");

let cachedSearchModule: SearchIndexModule | null = null;
let searchModulePromise: Promise<SearchIndexModule> | null = null;

function loadSearchIndexModule(): Promise<SearchIndexModule> {
  if (cachedSearchModule) return Promise.resolve(cachedSearchModule);
  if (!searchModulePromise) {
    searchModulePromise = import("@/curriculum/search-index").then((mod) => {
      cachedSearchModule = mod;
      return mod;
    });
  }
  return searchModulePromise;
}

const QUICK_SUGGESTION_QUERIES = [
  "Oxford comma",
  "No sooner",
  "put up with",
  "Mandative",
  "Comma Splice",
  "OSASCOMP",
  "Quasi-Passive",
  "বিশেষ্য",
];

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface RecentJump {
  href: string;
  titleEn: string;
  titleBn: string;
  lessonNumber: string;
  kind: SearchItemKind;
}

const RECENT_STORAGE_KEY = "lexicon-recent-jumps-v1";

type PaletteTab = SearchFilterTab | "writing" | "textbook";

interface PaletteStats {
  lessons: number;
  sections: number;
  formulas: number;
  terms: number;
  writing?: number;
  textbooks?: number;
  total: number;
}

const FILTER_TABS: { key: PaletteTab; en: string; bn: string }[] = [
  { key: "all", en: "All", bn: "সব" },
  { key: "lesson", en: "Grammar", bn: "গ্রামার" },
  { key: "writing", en: "Writing", bn: "রাইটিং" },
  { key: "textbook", en: "Textbooks", bn: "পাঠ্যবই" },
  { key: "section", en: "Sections", bn: "অংশ" },
  { key: "formula", en: "Formulas", bn: "সূত্র" },
  { key: "term", en: "Terms", bn: "পরিভাষা" },
];

const KIND_META: Record<
  SearchItemKind,
  { label: string; bnLabel: string; badgeClass: string; Icon: typeof BookOpen }
> = {
  lesson: {
    label: "Chapter",
    bnLabel: "অধ্যায়",
    badgeClass: "border-accent-border bg-accent-soft text-accent-text",
    Icon: BookOpen,
  },
  section: {
    label: "Section",
    bnLabel: "অংশ",
    badgeClass:
      "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    Icon: Hash,
  },
  formula: {
    label: "Formula",
    bnLabel: "সূত্র",
    badgeClass:
      "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
    Icon: Terminal,
  },
  term: {
    label: "Term",
    bnLabel: "পরিভাষা",
    badgeClass:
      "border-line-strong bg-surface-subtle text-ink-body",
    Icon: Tag,
  },
};

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function HighlightedText({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  if (!q) return <>{text}</>;

  const tokens = Array.from(
    new Set(
      [q, ...q.split(/\s+/).filter((t) => t.length >= 2)].sort(
        (a, b) => b.length - a.length
      )
    )
  );
  if (tokens.length === 0) return <>{text}</>;

  const regex = new RegExp(`(${tokens.map(escapeRegExp).join("|")})`, "gi");
  const parts = text.split(regex);

  return (
    <>
      {parts.map((part, idx) => {
        const isMatch = tokens.some(
          (t) => t.toLowerCase() === part.toLowerCase()
        );
        return isMatch ? (
          <mark
            key={idx}
            className="rounded-xs bg-accent-soft px-0.5 font-semibold text-accent-text"
          >
            {part}
          </mark>
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        );
      })}
    </>
  );
}

function pulseTargetSection(sectionId: string) {
  const el = document.getElementById(sectionId);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  el.classList.remove("lexicon-jump-highlight");
  // Force reflow so repeated jumps to the same anchor re-trigger the pulse
  void el.offsetWidth;
  el.classList.add("lexicon-jump-highlight");
  window.setTimeout(() => {
    el.classList.remove("lexicon-jump-highlight");
  }, 1900);
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { lang, setLang } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<PaletteTab>("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const [recentJumps, setRecentJumps] = useState<RecentJump[]>([]);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [searchMod, setSearchMod] = useState<SearchIndexModule | null>(
    () => cachedSearchModule
  );
  const [indexLoading, setIndexLoading] = useState(false);
  const [apiResponse, setApiResponse] = useState<{
    stats: PaletteStats;
    results: SearchResponse["results"];
    counts: Record<PaletteTab, number>;
  } | null>(null);
  const [apiFailed, setApiFailed] = useState(false);

  // Query live MongoDB-backed search endpoint (debounced), falling back to lazy local index on failure
  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    const delay = query.trim() ? 140 : 0;

    const timer = window.setTimeout(() => {
      setIndexLoading(true);
      const params = new URLSearchParams({
        q: query,
        tab,
        limit: "30",
      });
      fetch(`/api/search?${params.toString()}`, {
        signal: controller.signal,
      })
        .then(async (res) => {
          if (!res.ok) throw new Error("search api failed");
          const json = (await res.json()) as {
            ok?: boolean;
            stats?: PaletteStats;
            results?: SearchResponse["results"];
            counts?: Record<PaletteTab, number>;
          };
          if (!json.ok || !json.results || !json.counts || !json.stats) {
            throw new Error("invalid search response");
          }
          setApiFailed(false);
          setApiResponse({
            stats: json.stats,
            results: json.results,
            counts: json.counts,
          });
        })
        .catch((err) => {
          if (err?.name === "AbortError") return;
          setApiFailed(true);
          if (!searchMod) {
            void loadSearchIndexModule().then((mod) => setSearchMod(mod));
          }
        })
        .finally(() => {
          if (!controller.signal.aborted) setIndexLoading(false);
        });
    }, delay);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [open, query, tab, searchMod]);

  const localStats = useMemo<PaletteStats | null>(
    () =>
      open && apiFailed && searchMod
        ? { ...searchMod.getSearchIndexStats(), writing: 0, textbooks: 0 }
        : null,
    [open, apiFailed, searchMod]
  );

  const localSearch = useMemo<SearchResponse>(() => {
    if (!open || !apiFailed || !searchMod) {
      return {
        results: [],
        counts: { all: 0, lesson: 0, section: 0, formula: 0, term: 0 },
      };
    }
    if (tab === "writing" || tab === "textbook") {
      // Offline local fallback only indexes grammar items
      const base = searchMod.searchCurriculum(query, "all", 30);
      return { results: [], counts: base.counts };
    }
    return searchMod.searchCurriculum(query, tab, 30);
  }, [open, apiFailed, searchMod, query, tab]);

  const stats: PaletteStats | null = apiFailed
    ? localStats
    : apiResponse?.stats ?? null;
  const results = apiFailed ? localSearch.results : apiResponse?.results ?? [];
  const counts: Record<PaletteTab, number> = apiFailed ? { ...localSearch.counts, writing: 0, textbook: 0 } : apiResponse?.counts ?? { all: 0, lesson: 0, section: 0, formula: 0, term: 0, writing: 0, textbook: 0 };

  // Load recent jumps & lock body scroll when opened
  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => {
      try {
        const raw = localStorage.getItem(RECENT_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) setRecentJumps(parsed.slice(0, 5));
        }
      } catch {
        // ignore
      }
      setActiveIndex(0);
      inputRef.current?.focus();
    }, 20);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  // Scroll active keyboard-selected item smoothly into view
  useEffect(() => {
    if (!open || !listRef.current) return;
    const activeEl = listRef.current.querySelector<HTMLElement>(
      `[data-result-index="${activeIndex}"]`
    );
    activeEl?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, open]);

  const recordRecent = (item: SearchIndexItem) => {
    const entry: RecentJump = {
      href: item.href,
      titleEn: item.title.en,
      titleBn: item.title.bn,
      lessonNumber: item.lessonNumber,
      kind: item.kind,
    };
    setRecentJumps((prev) => {
      const next = [entry, ...prev.filter((r) => r.href !== entry.href)].slice(
        0,
        5
      );
      try {
        localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      queueUserStatePatch({ recentJumps: next });
      return next;
    });
  };

  const navigateToItem = (item: SearchIndexItem) => {
    recordRecent(item);
    onClose();
    setQuery("");

    const [targetPath, hash] = item.href.split("#");
    if (pathname === targetPath && hash) {
      window.history.replaceState(null, "", item.href);
      window.setTimeout(() => pulseTargetSection(hash), 40);
      return;
    }

    router.push(item.href);
    if (hash) {
      window.setTimeout(() => pulseTargetSection(hash), 360);
    }
  };

  const clearRecent = () => {
    setRecentJumps([]);
    try {
      localStorage.removeItem(RECENT_STORAGE_KEY);
    } catch {
      // ignore
    }
    queueUserStatePatch({ recentJumps: [] });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
      return;
    }

    if (e.key === "Tab") {
      e.preventDefault();
      const idx = FILTER_TABS.findIndex((t) => t.key === tab);
      const nextIdx = e.shiftKey
        ? (idx - 1 + FILTER_TABS.length) % FILTER_TABS.length
        : (idx + 1) % FILTER_TABS.length;
      setTab(FILTER_TABS[nextIdx].key);
      setActiveIndex(0);
      return;
    }

    if (results.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = results[activeIndex]?.item;
      if (target) {
        navigateToItem(target);
      }
    }
  };

  if (typeof document === "undefined") return null;

  const hasQuery = query.trim().length > 0;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          role="dialog"
          aria-modal="true"
          aria-label="Deep grammar search command palette"
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/75 px-3 pt-[8vh] backdrop-blur-sm sm:px-4 sm:pt-[10vh]"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="studio-popover flex max-h-[82vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
        {/* Top Search Input */}
        <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
          <Search className="h-4.5 w-4.5 shrink-0 text-accent-text" />
          <input
            ref={inputRef}
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder={
              lang === "bn"
                ? "খুঁজুন: অধ্যায়, অংশ, সূত্র বা পরিভাষা (যেমন: Oxford comma, No sooner, put up with, বিশেষ্য)..."
                : 'Search chapters, 414 sections, formulas & terms (e.g. "Oxford comma", "No sooner", "put up with", "Mandative")...'
            }
            className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink-muted"
          />
          {hasQuery && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveIndex(0);
                inputRef.current?.focus();
              }}
              aria-label="Clear search query"
              className="shrink-0 rounded-md px-2 py-1 text-[11px] font-medium text-ink-muted transition hover:bg-surface-hover hover:text-ink"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search palette"
            className="shrink-0 rounded-lg p-1.5 text-ink-muted transition hover:bg-surface-hover hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto border-b border-line bg-surface-inset/75 px-3 py-2">
          {FILTER_TABS.map((t) => {
            const active = tab === t.key;
            const countVal = hasQuery
              ? counts[t.key]
              : stats
                ? t.key === "all"
                  ? stats.total
                  : t.key === "lesson"
                    ? stats.lessons
                    : t.key === "writing"
                      ? (stats.writing ?? 0)
                      : t.key === "textbook"
                        ? (stats.textbooks ?? 0)
                        : t.key === "section"
                          ? stats.sections
                          : t.key === "formula"
                            ? stats.formulas
                            : stats.terms
                : 0;

            return (
              <button
                key={t.key}
                type="button"
                onClick={() => {
                  setTab(t.key);
                  setActiveIndex(0);
                }}
                aria-pressed={active}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                  active
                    ? "border-accent-border bg-accent-soft text-accent-text"
                    : "border-transparent text-ink-muted hover:bg-surface-hover hover:text-ink"
                }`}
              >
                <span>{lang === "bn" ? t.bn : t.en}</span>
                <span
                  className={`rounded px-1 py-0.2 font-mono text-[10px] ${
                    active
                      ? "bg-accent/15 text-accent-text"
                      : "bg-surface text-ink-muted"
                  }`}
                >
                  {countVal}
                </span>
              </button>
            );
          })}
        </div>

        {/* Scrollable Body */}
        <div ref={listRef} className="flex-1 overflow-y-auto p-2.5">
          {/* Empty-Query View: Quick Suggestions + Recent Jumps + Starter Chapters */}
          {!hasQuery && (
            <div className="space-y-4 px-1 pb-2">
              {/* Quick Studio Actions */}
              <div>
                <p className="mb-2 text-[10.5px] font-bold uppercase tracking-[0.14em] text-ink-muted">
                  {lang === "bn" ? "কুইক অ্যাকশন" : "Quick Actions"}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      const next = lang === "en" ? "both" : lang === "both" ? "bn" : "en";
                      setLang(next);
                      showToast(`Language switched to ${next === "both" ? "EN+বাং" : next.toUpperCase()}`);
                    }}
                    className="rounded-lg border border-line-strong bg-surface px-2.5 py-1 text-xs font-medium text-ink transition hover:bg-surface-hover"
                  >
                    Switch Lang ({lang === "both" ? "EN+বাং" : lang.toUpperCase()})
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const next = theme === "dark" ? "light" : "dark";
                      toggleTheme({
                        x: rect.left + rect.width / 2,
                        y: rect.top + rect.height / 2,
                      });
                      showToast(next === "light" ? "Switched to Light Studio" : "Switched to Obsidian Dark");
                    }}
                    className="rounded-lg border border-line-strong bg-surface px-2.5 py-1 text-xs font-medium text-ink transition hover:bg-surface-hover"
                  >
                    {theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      router.push("/mock-test");
                    }}
                    className="rounded-lg border border-line bg-surface-inset px-2.5 py-1 text-xs font-medium text-ink-body transition hover:border-line-strong hover:text-ink"
                  >
                    Start Mock Test
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      router.push("/mistakes");
                    }}
                    className="rounded-lg border border-line bg-surface-inset px-2.5 py-1 text-xs font-medium text-ink-body transition hover:border-line-strong hover:text-ink"
                  >
                    Open Mistake Notebook
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      router.push("/dictionary");
                    }}
                    className="rounded-lg border border-line bg-surface-inset px-2.5 py-1 text-xs font-medium text-ink-body transition hover:border-line-strong hover:text-ink"
                  >
                    English Dictionary
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      router.push("/checker");
                    }}
                    className="rounded-lg border border-line bg-surface-inset px-2.5 py-1 text-xs font-medium text-ink-body transition hover:border-line-strong hover:text-ink"
                  >
                    AI Sentence Checker
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      router.push("/cheatsheet");
                    }}
                    className="rounded-lg border border-line bg-surface-inset px-2.5 py-1 text-xs font-medium text-ink-body transition hover:border-line-strong hover:text-ink"
                  >
                    Formula Cheat Sheet
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      window.dispatchEvent(new Event("lexicon-open-shortcuts"));
                    }}
                    className="rounded-lg border border-line bg-surface-inset px-2.5 py-1 text-xs font-medium text-ink-body transition hover:border-line-strong hover:text-ink"
                  >
                    Shortcuts (?)
                  </button>
                </div>
              </div>

              {/* Popular Grammar Terms */}
              <div>
                <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                  <Sparkles className="h-3.5 w-3.5 text-accent-text" />
                  {lang === "bn"
                    ? "জনপ্রিয় গ্রামার পরিভাষা"
                    : "Jump Directly to High-Yield Terms"}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_SUGGESTION_QUERIES.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => {
                        setQuery(term);
                        setTab("all");
                        inputRef.current?.focus();
                      }}
                      className="rounded-lg border border-line bg-surface-inset px-2.5 py-1 text-xs font-medium text-ink-body transition hover:border-accent-border hover:bg-accent-soft hover:text-accent-text"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>

              {/* Recent Jumps */}
              {recentJumps.length > 0 && (
                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                      <History className="h-3.5 w-3.5 text-accent-text" />
                      {lang === "bn" ? "সাম্প্রতিক পাঠ" : "Recent Jumps"}
                    </p>
                    <button
                      type="button"
                      onClick={clearRecent}
                      className="inline-flex items-center gap-1 text-[11px] text-ink-muted transition hover:text-ink"
                    >
                      <Trash2 className="h-3 w-3" />
                      Clear
                    </button>
                  </div>
                  <div className="space-y-1">
                    {recentJumps.map((rec) => {
                      const meta = KIND_META[rec.kind];
                      const Icon = meta.Icon;
                      return (
                        <Link
                          key={rec.href}
                          href={rec.href}
                          onClick={onClose}
                          className="flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs text-ink-body transition hover:bg-surface-hover hover:text-ink"
                        >
                          <span className="flex min-w-0 items-center gap-2">
                            <Icon className="h-3.5 w-3.5 shrink-0 text-accent-text" />
                            <span className="truncate font-medium text-ink">
                              {lang === "bn" ? rec.titleBn : rec.titleEn}
                            </span>
                          </span>
                          <span className="shrink-0 font-mono text-[10px] text-ink-muted">
                            Ch. {rec.lessonNumber}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}

              <p className="pt-1 text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                {lang === "bn" ? "প্রাথমিক অধ্যায়সমূহ" : "Start Exploring"}
              </p>
            </div>
          )}

          {/* Results List */}
          {indexLoading && !apiResponse && !searchMod ? (
            <div className="space-y-2 p-2" aria-busy="true" aria-label="Loading search index">
              {Array.from({ length: 5 }).map((_, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-3 rounded-xl border border-line bg-surface-inset/60 px-3 py-3"
                >
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="studio-shimmer h-3.5 w-2/5 rounded-md" />
                    <div className="studio-shimmer h-3 w-3/4 rounded-md" />
                  </div>
                  <div className="studio-shimmer h-5 w-14 shrink-0 rounded-md" />
                </div>
              ))}
            </div>
          ) : results.length === 0 ? (
            <div className="px-4 py-12 text-center">
              <p className="text-sm font-semibold text-ink">
                {lang === "bn"
                  ? `"${query}"-এর কোনো ফলাফল পাওয়া যায়নি`
                  : `No matches found for "${query}"`}
              </p>
              <p className="mt-1 text-xs text-ink-muted">
                {tab !== "all"
                  ? "Try switching back to the All tab or searching another grammar keyword."
                  : "Try a topic, formula, phrasal verb, Bengali term, or chapter number (01–60)."}
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                {tab !== "all" && (
                  <button
                    type="button"
                    onClick={() => setTab("all")}
                    className="studio-btn-secondary rounded-lg px-3 py-1.5 text-xs font-semibold transition"
                  >
                    Search in All ({counts.all})
                  </button>
                )}
                {query.trim().length >= 2 && (
                  <button
                    type="button"
                    onClick={() => {
                      const target = query.trim();
                      onClose();
                      setQuery("");
                      router.push(`/dictionary?q=${encodeURIComponent(target)}`);
                    }}
                    className="studio-btn-primary inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition"
                  >
                    <BookA className="h-3.5 w-3.5" />
                    <span>
                      Look up &ldquo;{query.trim()}&rdquo; in Dictionary
                    </span>
                  </button>
                )}
              </div>
            </div>
          ) : (
            <ul
              role="listbox"
              aria-label="Search results"
              className="space-y-1"
            >
              {results.map(({ item, snippet }, idx) => {
                const isActive = idx === activeIndex;
                const kindInfo = KIND_META[item.kind];
                const KindIcon = kindInfo.Icon;
                const displayTitle =
                  lang === "bn" ? item.title.bn : item.title.en;
                const secondaryTitle =
                  lang === "both" && item.title.bn !== item.title.en
                    ? item.title.bn
                    : null;

                return (
                  <li
                    key={item.id}
                    data-result-index={idx}
                    role="option"
                    aria-selected={isActive}
                  >
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => navigateToItem(item)}
                      className={`flex w-full items-start justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                        isActive
                          ? "bg-accent-soft text-ink"
                          : "text-ink-body hover:bg-surface-hover"
                      }`}
                    >
                      <div className="flex min-w-0 flex-1 items-start gap-3">
                        {/* Left Icon / Number Badge */}
                        <span
                          className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${
                            isActive
                              ? "border-accent bg-accent text-accent-fg"
                              : kindInfo.badgeClass
                          }`}
                        >
                          <KindIcon className="h-3.5 w-3.5" />
                        </span>

                        <div className="min-w-0 flex-1">
                          {/* Primary Heading + Kind Pill */}
                          <div className="flex flex-wrap items-center gap-1.5">
                            <p className="truncate text-sm font-semibold text-ink">
                              <HighlightedText
                                text={displayTitle}
                                query={query}
                              />
                            </p>
                            <span
                              className={`rounded border px-1.5 py-0.2 text-[10px] font-semibold ${kindInfo.badgeClass}`}
                            >
                              {lang === "bn"
                                ? kindInfo.bnLabel
                                : kindInfo.label}
                            </span>
                          </div>

                          {/* Bilingual Line */}
                          {secondaryTitle && (
                            <p className="mt-0.5 truncate text-xs text-ink-muted">
                              <HighlightedText
                                text={secondaryTitle}
                                query={query}
                              />
                            </p>
                          )}

                          {/* Formula Code Box (for formula items) */}
                          {item.kind === "formula" && item.formula && (
                            <p className="mt-1.5 line-clamp-2 rounded-lg border border-line bg-surface-inset px-2.5 py-1.5 font-mono text-[11px] leading-relaxed text-ink">
                              <HighlightedText
                                text={item.formula}
                                query={query}
                              />
                            </p>
                          )}

                          {/* Term Meaning Preview */}
                          {item.kind === "term" && item.subtitle?.en && (
                            <p className="mt-1 line-clamp-1 text-xs text-ink-body">
                              <HighlightedText
                                text={
                                  lang === "bn" && item.subtitle.bn
                                    ? item.subtitle.bn
                                    : item.subtitle.en
                                }
                                query={query}
                              />
                            </p>
                          )}

                          {/* Live Matched Context Snippet */}
                          {snippet && item.kind !== "formula" && (
                            <p className="mt-1 line-clamp-2 rounded-md bg-surface-inset/90 px-2 py-1 text-[11px] leading-relaxed text-ink-muted">
                              <HighlightedText text={snippet} query={query} />
                            </p>
                          )}

                          {/* Breadcrumb Context Row */}
                          <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11px] text-ink-muted">
                            <span className="font-mono font-semibold text-accent-text">
                              Ch. {item.lessonNumber}
                            </span>
                            <span>·</span>
                            <span className="truncate">
                              {lang === "bn"
                                ? item.lessonTitle.bn
                                : item.lessonTitle.en}
                            </span>
                            {item.sectionId && (
                              <span className="hidden truncate font-mono text-[10px] opacity-75 sm:inline">
                                #{item.sectionId}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Right Meta: Reading Time or Jump Arrow */}
                      <div className="flex shrink-0 flex-col items-end gap-1 pt-0.5">
                        {item.kind === "lesson" ? (
                          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-muted">
                            <Clock className="h-3 w-3" />
                            {item.readTimes
                              ? formatReadingTime(
                                  item.readTimes[lang],
                                  lang,
                                  true
                                )
                              : item.readTime}
                          </span>
                        ) : (
                          <span className="rounded bg-surface-inset px-1.5 py-0.5 font-mono text-[10px] font-semibold text-ink-muted">
                            {item.cefr}
                          </span>
                        )}
                        {isActive && (
                          <ArrowRight className="h-3.5 w-3.5 text-accent-text" />
                        )}
                      </div>
                    </button>
                  </li>
                );
              })}
              {query.trim().length >= 2 && (
                <li className="pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      const target = query.trim();
                      onClose();
                      setQuery("");
                      router.push(`/dictionary?q=${encodeURIComponent(target)}`);
                    }}
                    className="flex w-full items-center justify-between gap-3 rounded-xl border border-line bg-surface-inset px-3 py-2.5 text-left text-xs transition hover:border-line-strong hover:bg-tint-hover"
                  >
                    <span className="flex items-center gap-2.5 font-semibold text-ink">
                      <BookA className="h-4 w-4 text-ink-muted" />
                      <span>
                        Look up &ldquo;{query.trim()}&rdquo; in Dictionary
                      </span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-ink-muted" />
                  </button>
                </li>
              )}
            </ul>
          )}
        </div>

        {/* Footer Keyboard Legend */}
        <div className="hidden items-center justify-between border-t border-line bg-surface-inset/80 px-4 py-2 text-[11px] text-ink-muted sm:flex">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="rounded border border-line bg-surface-elevated px-1 py-0.5 font-mono text-[10px]">
                ↑↓
              </kbd>{" "}
              Navigate
            </span>
            <span>
              <kbd className="rounded border border-line bg-surface-elevated px-1 py-0.5 font-mono text-[10px]">
                Tab
              </kbd>{" "}
              Switch filter
            </span>
            <span>
              <kbd className="rounded border border-line bg-surface-elevated px-1 py-0.5 font-mono text-[10px]">
                ↵
              </kbd>{" "}
              Jump to section
            </span>
            <span>
              <kbd className="rounded border border-line bg-surface-elevated px-1 py-0.5 font-mono text-[10px]">
                Esc
              </kbd>{" "}
              Close
            </span>
          </div>
          <span className="font-mono">
            {hasQuery
              ? `${counts[tab]} matches`
              : stats
                ? `${stats.lessons} ch · ${stats.sections} sec · ${stats.formulas} formulas`
                : ""}
          </span>
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
