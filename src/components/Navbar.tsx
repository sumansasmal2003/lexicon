"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookA,
  BookmarkCheck,
  BookMarked,
  ChevronDown,
  Database,
  Languages,
  Menu,
  PenTool,
  ScanSearch,
  Search,
  ShieldCheck,
  Sparkles,
  Terminal,
  Timer,
  Users,
} from "lucide-react";
import { LangMode, useLanguage } from "./LanguageProvider";
import { MobileNavDrawer } from "./MobileNavDrawer";
import { CommandPalette } from "./CommandPalette";
import { useGrammarMeta } from "./GrammarMetaProvider";
import { NavbarDownloadBookButton } from "@/components/NavbarDownloadBookButton";
import { ProgressBackupPopover } from "@/components/ProgressBackupPopover";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LexiconLogoBadge } from "./LexiconLogo";
import {
  MISTAKES_UPDATED_EVENT,
  getMistakeCount,
} from "@/lib/mistake-store";

const LANG_OPTIONS: { key: LangMode; label: string; short: string }[] = [
  { key: "en", label: "EN", short: "EN" },
  { key: "both", label: "EN+বাং", short: "EN+বাং" },
  { key: "bn", label: "বাংলা", short: "বাংলা" },
];

const DROPDOWN_MOTION = {
  initial: { opacity: 0, y: 8, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: 6, scale: 0.98 },
  transition: { duration: 0.15, ease: [0.22, 1, 0.36, 1] as const },
};

function NavbarInner() {
  const pathname = usePathname();
  const { lang, setLang } = useLanguage();
  const { stages: CURRICULUM_STAGES } = useGrammarMeta();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [practiceOpen, setPracticeOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mistakeCount, setMistakeCount] = useState(0);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const practiceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const syncMistakes = () => setMistakeCount(getMistakeCount());
    syncMistakes();
    window.addEventListener(MISTAKES_UPDATED_EVENT, syncMistakes);
    return () =>
      window.removeEventListener(MISTAKES_UPDATED_EVENT, syncMistakes);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setDropdownOpen(false);
        setPracticeOpen(false);
        setMobileOpen(false);
      }
    };

    const onOpenPalette = () => setSearchOpen(true);

    const onClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (dropdownRef.current && !dropdownRef.current.contains(target)) {
        setDropdownOpen(false);
      }
      if (practiceRef.current && !practiceRef.current.contains(target)) {
        setPracticeOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("lexicon-open-search", onOpenPalette);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("lexicon-open-search", onOpenPalette);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const cycleLanguage = () => {
    const idx = LANG_OPTIONS.findIndex((o) => o.key === lang);
    const next = LANG_OPTIONS[(idx + 1) % LANG_OPTIONS.length];
    setLang(next.key);
  };

  if (pathname?.startsWith("/book")) {
    return null;
  }

  const currentLangOption =
    LANG_OPTIONS.find((o) => o.key === lang) ?? LANG_OPTIONS[1];

  const isPracticeRoute =
    pathname === "/mock-test" ||
    pathname === "/mistakes" ||
    pathname === "/cheatsheet" ||
    pathname === "/labs" ||
    pathname === "/checker" ||
    pathname === "/dictionary" ||
    pathname === "/textbooks/create-paper" ||
    pathname?.startsWith("/admin");

  return (
    <>
      <div className="sticky top-0 z-40 px-2.5 pt-2.5 sm:px-5 sm:pt-3">
        <header className="studio-dock mx-auto flex h-[3.25rem] max-w-6xl items-center justify-between gap-2 rounded-full px-2 sm:h-[3.75rem] sm:px-3.5">
          {/* Left: Mobile Menu + Brand Mark */}
          <div className="flex min-w-0 flex-1 items-center gap-1.5 overflow-hidden sm:flex-initial sm:gap-2">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open curriculum menu"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ink transition hover:border-line-strong hover:bg-surface-hover sm:h-9 sm:w-9 lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>

            <Link
              href="/"
              className="group flex min-w-0 items-center gap-2 pr-1 font-semibold tracking-tight sm:gap-2.5 sm:pl-0.5"
            >
              <LexiconLogoBadge
                size="sm"
                className="transition-transform duration-150 group-hover:scale-105"
              />
              <span className="truncate text-[14.5px] font-bold tracking-[-0.025em] text-ink sm:text-[15px]">
                Lexicon
              </span>
            </Link>
          </div>

          {/* Center: Floating Pill Navigation Rail (lg+, aligned with lg:hidden drawer) */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-0.5 rounded-full border border-line bg-bg/70 p-1 lg:flex"
          >
            {/* Curriculum Animated Popover */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => {
                  setDropdownOpen((o) => !o);
                  setPracticeOpen(false);
                }}
                aria-expanded={dropdownOpen}
                aria-haspopup="menu"
                className={`flex h-8 items-center gap-1 whitespace-nowrap rounded-full px-3.5 text-[13px] font-medium transition ${
                  dropdownOpen || pathname?.startsWith("/lessons")
                    ? "bg-tint-active text-ink"
                    : "text-ink-body hover:bg-tint-hover hover:text-ink"
                }`}
              >
                {lang === "bn" ? "পাঠ্যক্রম" : "Curriculum"}
                <ChevronDown
                  className={`h-3.5 w-3.5 text-ink-muted transition-transform duration-200 ${
                    dropdownOpen ? "rotate-180 text-ink" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    {...DROPDOWN_MOTION}
                    role="menu"
                    className="studio-popover absolute left-0 z-50 mt-3 max-h-[75vh] w-[26.5rem] overflow-y-auto rounded-2xl p-2"
                  >
                    <div className="mb-1 flex items-center justify-between px-2.5 py-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-ink-muted">
                        {lang === "bn"
                          ? "৭-ধাপের পাঠ্যক্রম"
                          : "7-Stage Sequential Path"}
                      </span>
                      <span className="font-mono text-[10px] text-ink-muted">
                        Pre-A1 → C2
                      </span>
                    </div>

                    <div className="space-y-0.5">
                      {CURRICULUM_STAGES.map((stage) => (
                        <Link
                          key={stage.slug}
                          role="menuitem"
                          href={`/lessons/${stage.slug}/${stage.lessons[0].slug}`}
                          onClick={() => setDropdownOpen(false)}
                          className="group flex items-start gap-3 rounded-xl p-2.5 transition hover:bg-tint-hover"
                        >
                          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-line-strong bg-surface-inset font-mono text-[11px] font-bold text-ink transition group-hover:border-accent group-hover:bg-accent group-hover:text-accent-fg">
                            {stage.number}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold text-ink">
                              {lang === "bn" ? stage.title.bn : stage.title.en}
                            </p>
                            {lang === "both" && (
                              <p className="truncate text-xs text-ink-muted">
                                {stage.title.bn}
                              </p>
                            )}
                            <p className="mt-0.5 font-mono text-[11px] text-ink-muted">
                              {stage.levelLabel} · {stage.lessons.length}{" "}
                              lessons
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Direct Writing Studio Pill */}
            <Link
              href="/writing"
              aria-current={
                pathname?.startsWith("/writing") ? "page" : undefined
              }
              className={`inline-flex h-8 items-center whitespace-nowrap rounded-full px-3.5 text-[13px] font-medium transition ${
                pathname?.startsWith("/writing")
                  ? "bg-tint-active font-semibold text-ink"
                  : "text-ink-body hover:bg-tint-hover hover:text-ink"
              }`}
            >
              {lang === "bn" ? "রাইটিং" : "Writing"}
            </Link>

            {/* Direct Textbooks Pill */}
            <Link
              href="/textbooks"
              aria-current={
                pathname?.startsWith("/textbooks") ? "page" : undefined
              }
              className={`inline-flex h-8 items-center whitespace-nowrap rounded-full px-3.5 text-[13px] font-medium transition ${
                pathname?.startsWith("/textbooks")
                  ? "bg-tint-active font-semibold text-ink"
                  : "text-ink-body hover:bg-tint-hover hover:text-ink"
              }`}
            >
              {lang === "bn" ? "পাঠ্যবই" : "Textbooks"}
            </Link>

            {/* Practice & Tools Animated Popover */}
            <div className="relative" ref={practiceRef}>
              <button
                type="button"
                onClick={() => {
                  setPracticeOpen((o) => !o);
                  setDropdownOpen(false);
                }}
                aria-expanded={practiceOpen}
                aria-haspopup="menu"
                className={`flex h-8 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-[13px] font-medium transition ${
                  practiceOpen || isPracticeRoute
                    ? "bg-tint-active font-semibold text-ink"
                    : "text-ink-body hover:bg-tint-hover hover:text-ink"
                }`}
              >
                <span>{lang === "bn" ? "অনুশীলন" : "Practice"}</span>
                {mistakeCount > 0 && (
                  <span className="rounded-full bg-amber-500/20 px-1.5 py-0.5 font-mono text-[10px] font-bold leading-none text-amber-700 dark:text-amber-300">
                    {mistakeCount}
                  </span>
                )}
                <ChevronDown
                  className={`h-3.5 w-3.5 text-ink-muted transition-transform duration-200 ${
                    practiceOpen ? "rotate-180 text-ink" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {practiceOpen && (
                  <motion.div
                    {...DROPDOWN_MOTION}
                    role="menu"
                    className="studio-popover absolute right-0 z-50 mt-3 w-80 rounded-2xl p-2"
                  >
                    <div className="mb-1 px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-ink-muted">
                      {lang === "bn"
                        ? "অনুশীলন ও পরীক্ষা টুলস"
                        : "Practice & Tools"}
                    </div>

                    <Link
                      role="menuitem"
                      href="/mock-test"
                      onClick={() => setPracticeOpen(false)}
                      className={`flex items-start gap-3 rounded-xl p-2.5 transition ${
                        pathname === "/mock-test"
                          ? "bg-tint-active"
                          : "hover:bg-tint-hover"
                      }`}
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line-strong bg-surface-inset text-ink">
                        <Timer className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-ink">
                          {lang === "bn" ? "টাইমড মক টেস্ট" : "Timed Mock Test"}
                        </p>
                        <p className="text-xs text-ink-muted">
                          678-question CBT exam + negative marking
                        </p>
                      </div>
                    </Link>

                    <Link
                      role="menuitem"
                      href="/mistakes"
                      onClick={() => setPracticeOpen(false)}
                      className={`mt-1 flex items-start justify-between gap-3 rounded-xl p-2.5 transition ${
                        pathname === "/mistakes"
                          ? "bg-tint-active"
                          : "hover:bg-tint-hover"
                      }`}
                    >
                      <div className="flex min-w-0 items-start gap-3">
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300">
                          <BookmarkCheck className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-ink">
                            {lang === "bn"
                              ? "ভুলের খাতা (Mistakes)"
                              : "Mistake Notebook"}
                          </p>
                          <p className="text-xs text-ink-muted">
                            Auto-captured wrong answers for recall
                          </p>
                        </div>
                      </div>
                      {mistakeCount > 0 && (
                        <span className="mt-1 shrink-0 rounded-md bg-amber-500/15 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-700 dark:text-amber-300">
                          {mistakeCount}
                        </span>
                      )}
                    </Link>

                    <Link
                      role="menuitem"
                      href="/labs"
                      onClick={() => setPracticeOpen(false)}
                      className={`mt-1 flex items-start gap-3 rounded-xl p-2.5 transition ${
                        pathname === "/labs"
                          ? "bg-tint-active"
                          : "hover:bg-tint-hover"
                      }`}
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-inset text-ink">
                        <Sparkles className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-ink">
                          {lang === "bn"
                            ? "গ্রামার ল্যাব প্লেগ্রাউন্ড"
                            : "Interactive Labs Playground"}
                        </p>
                        <p className="text-xs text-ink-muted">
                          6 Labs: Verbs, Tenses, Voice, Translation &amp; Dictation
                        </p>
                      </div>
                    </Link>

                    <Link
                      role="menuitem"
                      href="/checker"
                      onClick={() => setPracticeOpen(false)}
                      className={`mt-1 flex items-start gap-3 rounded-xl p-2.5 transition ${
                        pathname === "/checker"
                          ? "bg-tint-active"
                          : "hover:bg-tint-hover"
                      }`}
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-inset text-ink">
                        <ScanSearch className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-ink">
                          {lang === "bn"
                            ? "AI বাক্য ও গ্রামার চেকার"
                            : "AI Sentence Checker"}
                        </p>
                        <p className="text-xs text-ink-muted">
                          Diff, clause breakdown &amp; chapter links
                        </p>
                      </div>
                    </Link>

                    <Link
                      role="menuitem"
                      href="/dictionary"
                      onClick={() => setPracticeOpen(false)}
                      className={`mt-1 flex items-start gap-3 rounded-xl p-2.5 transition ${
                        pathname === "/dictionary"
                          ? "bg-tint-active"
                          : "hover:bg-tint-hover"
                      }`}
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-inset text-ink">
                        <BookA className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-ink">
                          {lang === "bn" ? "ইংরেজি অভিধান" : "English Dictionary"}
                        </p>
                        <p className="text-xs text-ink-muted">
                          Free Dictionary API · IPA, audio &amp; vocab deck
                        </p>
                      </div>
                    </Link>

                    <Link
                      role="menuitem"
                      href="/cheatsheet"
                      onClick={() => setPracticeOpen(false)}
                      className={`mt-1 flex items-start gap-3 rounded-xl p-2.5 transition ${
                        pathname === "/cheatsheet"
                          ? "bg-tint-active"
                          : "hover:bg-tint-hover"
                      }`}
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-inset text-ink">
                        <Terminal className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-ink">
                          {lang === "bn"
                            ? "মাস্টার সূত্র চিট-শিট"
                            : "Formula Cheat Sheet"}
                        </p>
                        <p className="text-xs text-ink-muted">
                          128 formulas, 177 mistakes &amp; 284 traps
                        </p>
                      </div>
                    </Link>

                    <div className="my-1.5 border-t border-line" />

                    <Link
                      role="menuitem"
                      href="/textbooks/create-paper"
                      onClick={() => setPracticeOpen(false)}
                      className={`flex items-start gap-3 rounded-xl p-2.5 transition ${
                        pathname === "/textbooks/create-paper"
                          ? "bg-tint-active"
                          : "hover:bg-tint-hover"
                      }`}
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line-strong bg-surface-inset text-ink">
                        <Sparkles className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-ink">
                          {lang === "bn"
                            ? "AI প্রশ্নপত্র তৈরি"
                            : "AI Question Paper Creator"}
                        </p>
                        <p className="text-xs text-ink-muted">
                          70-mark exam generator (Gemini AI)
                        </p>
                      </div>
                    </Link>

                    <Link
                      role="menuitem"
                      href="/admin/grammar"
                      onClick={() => setPracticeOpen(false)}
                      className={`mt-1 flex items-start gap-3 rounded-xl p-2.5 transition ${
                        pathname?.startsWith("/admin/grammar")
                          ? "bg-tint-active"
                          : "hover:bg-tint-hover"
                      }`}
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-inset text-ink">
                        <Database className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-ink">
                          {lang === "bn"
                            ? "অ্যাডমিন: গ্রামার ডাটাবেস"
                            : "Admin: Grammar Database"}
                        </p>
                        <p className="text-xs text-ink-muted">
                          Auto-sync &amp; edit 60 chapters in MongoDB
                        </p>
                      </div>
                    </Link>

                    <Link
                      role="menuitem"
                      href="/admin/writing"
                      onClick={() => setPracticeOpen(false)}
                      className={`mt-1 flex items-start gap-3 rounded-xl p-2.5 transition ${
                        pathname?.startsWith("/admin/writing")
                          ? "bg-tint-active"
                          : "hover:bg-tint-hover"
                      }`}
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-inset text-ink">
                        <PenTool className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-ink">
                          {lang === "bn"
                            ? "অ্যাডমিন: রাইটিং ডাটাবেস"
                            : "Admin: Writing Database"}
                        </p>
                        <p className="text-xs text-ink-muted">
                          Auto-sync &amp; edit 16 guides &amp; 96 models
                        </p>
                      </div>
                    </Link>

                    <Link
                      role="menuitem"
                      href="/admin/textbooks"
                      onClick={() => setPracticeOpen(false)}
                      className={`mt-1 flex items-start gap-3 rounded-xl p-2.5 transition ${
                        pathname?.startsWith("/admin/textbooks")
                          ? "bg-tint-active"
                          : "hover:bg-tint-hover"
                      }`}
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-inset text-ink">
                        <BookMarked className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-ink">
                          {lang === "bn"
                            ? "অ্যাডমিন: পাঠ্যবই ম্যানেজার"
                            : "Admin: Textbook Manager"}
                        </p>
                        <p className="text-xs text-ink-muted">
                          Create &amp; edit Class 1–12 chapters &amp; units
                        </p>
                      </div>
                    </Link>

                    <Link
                      role="menuitem"
                      href="/admin/users"
                      onClick={() => setPracticeOpen(false)}
                      className={`mt-1 flex items-start gap-3 rounded-xl p-2.5 transition ${
                        pathname?.startsWith("/admin/users")
                          ? "bg-tint-active"
                          : "hover:bg-tint-hover"
                      }`}
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-inset text-ink">
                        <Users className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-ink">
                          {lang === "bn"
                            ? "অ্যাডমিন: ডিভাইস ইউজার"
                            : "Admin: Device Users"}
                        </p>
                        <p className="text-xs text-ink-muted">
                          Synced learner profiles &amp; streaks
                        </p>
                      </div>
                    </Link>

                    <Link
                      role="menuitem"
                      href="/admin/activities"
                      onClick={() => setPracticeOpen(false)}
                      className={`mt-1 flex items-start gap-3 rounded-xl p-2.5 transition ${
                        pathname?.startsWith("/admin/activities")
                          ? "bg-tint-active"
                          : "hover:bg-tint-hover"
                      }`}
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-inset text-ink">
                        <ShieldCheck className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-ink">
                          {lang === "bn"
                            ? "অ্যাডমিন: অ্যাক্টিভিটি আপলোড"
                            : "Admin: Activity Uploader"}
                        </p>
                        <p className="text-xs text-ink-muted">
                          Bulk screenshot OCR to MongoDB units
                        </p>
                      </div>
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Right: Language + ⌘K + Theme + Backup + Download Book */}
          <div className="flex shrink-0 items-center gap-1.5">
            {/* Compact 1-Tap Language Pill on Mobile (< sm) */}
            <button
              type="button"
              onClick={cycleLanguage}
              aria-label={`Language mode: ${currentLangOption.label}. Tap to switch`}
              title="Switch language (EN / EN+বাং / বাংলা)"
              className="inline-flex h-8 shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-line bg-surface px-2.5 text-[11px] font-semibold text-ink transition hover:border-line-strong hover:bg-surface-hover sm:hidden"
            >
              <Languages className="hidden h-3 w-3 shrink-0 text-ink-muted min-[380px]:block" />
              <span>{currentLangOption.short}</span>
            </button>

            {/* 3-Mode Language Segmented Capsule (sm+) */}
            <div
              role="group"
              aria-label="Language mode"
              className="hidden h-9 shrink-0 items-center rounded-full border border-line bg-bg/75 p-1 sm:inline-flex"
            >
              {LANG_OPTIONS.map((opt) => {
                const active = lang === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setLang(opt.key)}
                    aria-pressed={active}
                    className={`relative flex h-7 items-center whitespace-nowrap rounded-full px-2.5 text-[11px] font-semibold transition-colors ${
                      active
                        ? "text-accent-fg"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="navbar-lang-pill"
                        transition={{
                          type: "spring",
                          stiffness: 480,
                          damping: 36,
                        }}
                        className="studio-btn-primary absolute inset-0 rounded-full"
                      />
                    )}
                    <span className="relative z-10">{opt.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Deep Search Pill (hidden < sm since MobileTabBar has thumb-level Search) */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search chapters, sections, formulas and grammar terms"
              className="hidden h-9 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-line bg-bg/75 px-2.5 text-ink transition hover:border-line-strong hover:bg-surface sm:inline-flex xl:px-3"
            >
              <Search className="h-3.5 w-3.5 shrink-0 text-ink-muted" />
              <kbd className="hidden rounded-full border border-line-strong bg-surface px-2 py-0.5 font-mono text-[10px] font-semibold text-ink-body xl:inline">
                ⌘K
              </kbd>
            </button>

            <ThemeToggle />
            <ProgressBackupPopover />
            <NavbarDownloadBookButton />
          </div>
        </header>
      </div>

      <MobileNavDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

function NavbarFallback() {
  return (
    <div className="sticky top-0 z-40 px-2.5 pt-2.5 sm:px-5 sm:pt-3">
      <header
        aria-hidden="true"
        className="studio-dock mx-auto flex h-[3.25rem] max-w-6xl items-center justify-between gap-2 rounded-full px-2 sm:h-[3.75rem] sm:px-3.5"
      >
        <div className="flex items-center gap-2 sm:gap-2.5 sm:pl-0.5">
          <LexiconLogoBadge size="sm" />
          <span className="text-[14.5px] font-bold tracking-[-0.025em] text-ink sm:text-[15px]">
            Lexicon
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="h-8 w-14 rounded-full bg-surface-inset sm:h-9 sm:w-24" />
          <div className="h-8 w-8 rounded-full bg-surface-inset sm:h-9 sm:w-9" />
          <div className="h-8 w-8 rounded-full bg-surface-inset sm:h-9 sm:w-28" />
        </div>
      </header>
    </div>
  );
}

export function Navbar() {
  return (
    <Suspense fallback={<NavbarFallback />}>
      <NavbarInner />
    </Suspense>
  );
}
