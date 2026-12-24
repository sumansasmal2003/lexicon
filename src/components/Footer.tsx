"use client";

import { Suspense, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUp,
  ArrowUpRight,
  BookDown,
  Timer,
} from "lucide-react";
import { useGrammarMeta } from "./GrammarMetaProvider";
import { useLanguage } from "./LanguageProvider";
import { LexiconLogoBadge } from "./LexiconLogo";

// Deterministic monochrome speck field (zero hydration mismatch, zero blue)
const PARTICLE_SPECKS = [
  { left: "4%", top: "14%", size: 2, opacity: 0.22 },
  { left: "9%", top: "38%", size: 1.5, opacity: 0.14 },
  { left: "14%", top: "22%", size: 2.5, opacity: 0.18 },
  { left: "19%", top: "58%", size: 1.5, opacity: 0.12 },
  { left: "26%", top: "12%", size: 2, opacity: 0.2 },
  { left: "33%", top: "31%", size: 1.5, opacity: 0.12 },
  { left: "41%", top: "18%", size: 2, opacity: 0.16 },
  { left: "49%", top: "8%", size: 1.5, opacity: 0.18 },
  { left: "56%", top: "26%", size: 2, opacity: 0.14 },
  { left: "63%", top: "11%", size: 2.5, opacity: 0.2 },
  { left: "71%", top: "34%", size: 1.5, opacity: 0.12 },
  { left: "78%", top: "17%", size: 2, opacity: 0.18 },
  { left: "84%", top: "44%", size: 1.5, opacity: 0.15 },
  { left: "90%", top: "20%", size: 2.5, opacity: 0.22 },
  { left: "95%", top: "49%", size: 1.5, opacity: 0.13 },
  { left: "12%", top: "74%", size: 2, opacity: 0.14 },
  { left: "29%", top: "68%", size: 1.5, opacity: 0.1 },
  { left: "52%", top: "76%", size: 2, opacity: 0.15 },
  { left: "74%", top: "71%", size: 1.5, opacity: 0.12 },
  { left: "88%", top: "78%", size: 2, opacity: 0.18 },
] as const;

const emptySubscribe = () => () => {};

function FooterInner() {
  const pathname = usePathname();
  const { lang } = useLanguage();
  const { stages: CURRICULUM_STAGES, totalLessons } = useGrammarMeta();
  const year = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );

  if (pathname?.startsWith("/book")) {
    return null;
  }

  const workspaceLinks = [
    {
      href: "/textbooks",
      label: lang === "bn" ? "শ্রেণিভিত্তিক পাঠ্যবই" : "Class Textbooks",
    },
    {
      href: "/writing",
      label: lang === "bn" ? "রাইটিং স্টুডিও (১৬)" : "Writing Studio",
    },
    {
      href: "/mock-test",
      label: lang === "bn" ? "টাইমড মক টেস্ট" : "Mock Test Simulator",
    },
    {
      href: "/mistakes",
      label: lang === "bn" ? "ভুলের খাতা" : "Mistake Notebook",
      accentDot: true,
    },
    {
      href: "/dictionary",
      label: lang === "bn" ? "ইংরেজি অভিধান" : "English Dictionary",
    },
    {
      href: "/checker",
      label: lang === "bn" ? "AI বাক্য চেকার" : "AI Sentence Checker",
    },
    {
      href: "/labs",
      label: lang === "bn" ? "প্র্যাকটিস ল্যাব (৬)" : "Interactive Labs (6)",
    },
    {
      href: "/cheatsheet",
      label: lang === "bn" ? "মাস্টার সূত্র চিট-শিট" : "Formula Cheat Sheet",
    },
    {
      href: "/book",
      label: lang === "bn" ? "সম্পূর্ণ PDF বই" : "Full PDF Compendium",
      external: true,
    },
  ];

  const shortcutItems = [
    {
      key: "⌘K",
      desc: lang === "bn" ? "দ্রুত অনুসন্ধান" : "Quick search",
      onClick: () => window.dispatchEvent(new Event("lexicon-open-search")),
    },
    {
      key: "[",
      desc: lang === "bn" ? "বাম মেনু টগল" : "Toggle curriculum",
    },
    {
      key: "]",
      desc: lang === "bn" ? "ডান সূচি টগল" : "Toggle outline",
    },
    {
      key: "F",
      desc: lang === "bn" ? "ফোকাস মোড" : "Toggle focus mode",
    },
    {
      key: "T",
      desc: lang === "bn" ? "লাইট / ডার্ক থিম" : "Toggle theme",
      onClick: () => window.dispatchEvent(new Event("lexicon-toggle-theme")),
    },
    {
      key: "?",
      desc: lang === "bn" ? "সব শর্টকাট দেখুন" : "All shortcuts",
      onClick: () => window.dispatchEvent(new Event("lexicon-open-shortcuts")),
    },
  ];

  return (
    <footer className="print-hidden relative mt-24 overflow-hidden border-t border-line bg-bg">
      {/* Subtle monochrome top beam — zero blue */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ink/20 to-transparent"
      />

      {/* Airy radial light wash */}
      <div
        aria-hidden="true"
        style={{ backgroundImage: "radial-gradient(ellipse 55% 100% at 50% 0%, var(--hero-beam), transparent 72%)" }}
        className="pointer-events-none absolute inset-x-0 top-0 h-72"
      />

      {/* Sparse Antigravity-style monochrome particle constellation */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {PARTICLE_SPECKS.map((dot, idx) => (
          <span
            key={idx}
            style={{
              left: dot.left,
              top: dot.top,
              width: `${dot.size}px`,
              height: `${dot.size}px`,
              opacity: dot.opacity,
            }}
            className="absolute rounded-full bg-ink"
          />
        ))}
      </div>

      {/* Main Content Container */}
      <div className="relative mx-auto max-w-7xl px-6 pt-16 sm:px-10 lg:px-14 lg:pt-20">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left Anchor: Oversized Statement + Pill Actions */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <Link
                href="/"
                className="group inline-flex items-center gap-2.5 tracking-tight"
              >
                <LexiconLogoBadge
                  size="xs"
                  className="transition-transform duration-200 group-hover:scale-105"
                />
                <span className="text-sm font-semibold tracking-[-0.015em] text-ink">
                  Lexicon
                </span>
              </Link>

              <p className="mt-6 max-w-sm text-2xl font-medium leading-[1.2] tracking-[-0.03em] text-ink sm:text-[32px]">
                {lang === "bn"
                  ? "ইংরেজি গ্রামার শিখুন, শুরু থেকে পরিপূর্ণ।"
                  : "Master English, from the ground up."}
              </p>

              <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted">
                {lang === "bn"
                  ? `Pre-A1 থেকে C2 পর্যন্ত ${CURRICULUM_STAGES.length}টি ধাপে ${totalLessons}টি ধারাবাহিক বাংলা-ইংরেজি পাঠ, ইন্টারঅ্যাক্টিভ ল্যাব ও ভেক্টর PDF বই।`
                  : `A calm ${CURRICULUM_STAGES.length}-stage, ${totalLessons}-chapter bilingual grammar studio spanning Pre-A1 to C2 with interactive labs and print-ready PDF export.`}
              </p>

              {/* Signature Rounded Pill CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                <Link
                  href="/book"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="studio-btn-primary inline-flex h-10 items-center gap-2 rounded-full px-5 text-xs font-semibold transition hover:scale-[1.015]"
                >
                  <BookDown className="h-3.5 w-3.5" />
                  <span>
                    {lang === "bn" ? "PDF বই খুলুন" : "Open PDF Book"}
                  </span>
                </Link>
                <Link
                  href="/mock-test"
                  className="studio-btn-secondary inline-flex h-10 items-center gap-2 rounded-full px-5 text-xs font-semibold transition"
                >
                  <Timer className="h-3.5 w-3.5 text-ink-muted" />
                  <span>{lang === "bn" ? "মক টেস্ট" : "Mock Test"}</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Right Directory: Clean Sparse Columns */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:col-span-7">
            {/* Column 1: Workspace */}
            <div>
              <h2 className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                {lang === "bn" ? "ওয়ার্কস্পেস" : "Workspace"}
              </h2>
              <ul className="mt-4 space-y-2.5 text-[13px]">
                {workspaceLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="group inline-flex items-center gap-1.5 text-ink-body transition hover:text-ink"
                    >
                      {item.accentDot && (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-amber-400"
                        />
                      )}
                      <span>{item.label}</span>
                      {item.external && (
                        <ArrowUpRight className="h-3 w-3 text-ink-muted transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Curriculum Stages */}
            <div>
              <h2 className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                {lang === "bn" ? "পাঠ্যক্রম" : "Curriculum"}
              </h2>
              <ul className="mt-4 space-y-2.5 text-[13px]">
                {CURRICULUM_STAGES.map((stage) => (
                  <li key={stage.slug}>
                    <Link
                      href={`/lessons/${stage.slug}/${stage.lessons[0].slug}`}
                      className="group flex items-baseline gap-2.5 text-ink-body transition hover:text-ink"
                    >
                      <span className="shrink-0 font-mono text-[11px] tabular-nums text-ink-muted transition group-hover:text-ink">
                        {stage.number}
                      </span>
                      <span className="truncate">
                        {lang === "bn" ? stage.title.bn : stage.title.en}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Interactive Shortcuts */}
            <div className="col-span-2 sm:col-span-1">
              <h2 className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                {lang === "bn" ? "কীবোর্ড" : "Controls"}
              </h2>
              <ul className="mt-4 space-y-2 text-[13px]">
                {shortcutItems.map((item) => (
                  <li key={item.key}>
                    {item.onClick ? (
                      <button
                        type="button"
                        onClick={item.onClick}
                        className="group flex w-full items-center justify-between gap-2 text-left text-ink-body transition hover:text-ink"
                      >
                        <span className="truncate">{item.desc}</span>
                        <kbd className="shrink-0 rounded-full border border-line bg-surface px-2 py-0.5 font-mono text-[10px] font-medium text-ink-muted transition group-hover:border-line-strong group-hover:text-ink">
                          {item.key}
                        </kbd>
                      </button>
                    ) : (
                      <div className="flex items-center justify-between gap-2 text-ink-muted">
                        <span className="truncate">{item.desc}</span>
                        <kbd className="shrink-0 rounded-full border border-line bg-surface/60 px-2 py-0.5 font-mono text-[10px] font-medium text-ink-muted">
                          {item.key}
                        </kbd>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Quiet Hairline Metadata Bar */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-xs text-ink-muted">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="text-ink-body">
              © {year} Lexicon Grammar Mastery
            </span>
            <span className="hidden h-3 w-px bg-line sm:inline-block" />
            <span className="font-mono text-[11px]">
              CEFR Pre-A1 → C2 · {totalLessons} Chapters
            </span>
            <span className="hidden h-3 w-px bg-line sm:inline-block" />
            <span>
              {lang === "bn" ? "দ্বিভাষিক সংস্করণ" : "English + বাংলা"}
            </span>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group inline-flex h-8 items-center gap-1.5 rounded-full border border-line bg-surface/80 px-3.5 text-[11px] font-medium text-ink-body transition hover:border-line-strong hover:text-ink"
          >
            <span>{lang === "bn" ? "উপরে যান" : "Back to top"}</span>
            <ArrowUp className="h-3 w-3 transition-transform duration-150 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>

      {/* Monumental Fading Closing Wordmark */}
      <div
        aria-hidden="true"
        className="group relative mt-6 select-none overflow-hidden pb-16 sm:mt-8 md:pb-0"
      >
        <p className="mx-auto text-center text-[clamp(4.5rem,22vw,18rem)] font-bold leading-[0.76] tracking-[-0.06em] bg-gradient-to-b from-ink/[0.14] via-ink/[0.045] to-transparent bg-clip-text text-transparent transition-all duration-500 group-hover:from-ink/[0.22] group-hover:via-ink/[0.08] dark:from-white/[0.17] dark:via-white/[0.06] dark:group-hover:from-white/[0.24] dark:group-hover:via-white/[0.09]">
          Lexicon
        </p>
      </div>
    </footer>
  );
}

export function Footer() {
  return (
    <Suspense fallback={null}>
      <FooterInner />
    </Suspense>
  );
}
