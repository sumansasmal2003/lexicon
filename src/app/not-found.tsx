"use client";

import Link from "next/link";
import { ArrowLeft, BookMarked, PenTool, Search, Timer } from "lucide-react";
import { LexiconLogoBadge } from "@/components/LexiconLogo";
import { StudioCornerTicks, StudioPageGraphic } from "@/components/StudioGraphics";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[72vh] items-center justify-center overflow-hidden px-4 py-16">
      <div
        aria-hidden="true"
        className="studio-hero-grid pointer-events-none absolute inset-x-0 top-0 h-96"
      />

      <div className="studio-bento relative w-full max-w-lg overflow-hidden rounded-3xl p-7 text-center sm:p-10">
        <StudioCornerTicks />
        <StudioPageGraphic
          variant="notfound"
          className="pointer-events-none absolute left-1/2 top-2 h-44 w-64 -translate-x-1/2 opacity-60"
        />
        <div className="relative z-10 mb-5 flex justify-center">
          <LexiconLogoBadge size="lg" />
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface-inset px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted">
          404 · Page Not Found
        </span>

        <h1 className="mt-5 text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">
          This chapter doesn&apos;t exist.
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          The route may have moved or the slug might be misspelled. Jump
          anywhere in Lexicon using quick search or return to the studio home.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
          <Link
            href="/"
            className="studio-btn-primary inline-flex h-10 items-center gap-2 rounded-full px-5 text-xs font-semibold transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return Home</span>
          </Link>

          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(new Event("lexicon-open-search"))
            }
            className="studio-btn-secondary inline-flex h-10 items-center gap-2 rounded-full px-5 text-xs font-semibold transition"
          >
            <Search className="h-3.5 w-3.5 text-ink-muted" />
            <span>Search Lexicon</span>
            <kbd className="rounded-full border border-line bg-surface-inset px-1.5 py-0.5 font-mono text-[10px] text-ink-muted">
              ⌘K
            </kbd>
          </button>
        </div>

        <div className="mt-7 grid grid-cols-3 gap-2 border-t border-line pt-6 text-xs">
          <Link
            href="/textbooks"
            className="flex flex-col items-center gap-1.5 rounded-2xl border border-line bg-surface-inset p-3 text-ink-body transition hover:border-line-strong hover:text-ink"
          >
            <BookMarked className="h-4 w-4 text-ink-muted" />
            <span className="font-medium">Textbooks</span>
          </Link>
          <Link
            href="/writing"
            className="flex flex-col items-center gap-1.5 rounded-2xl border border-line bg-surface-inset p-3 text-ink-body transition hover:border-line-strong hover:text-ink"
          >
            <PenTool className="h-4 w-4 text-ink-muted" />
            <span className="font-medium">Writing</span>
          </Link>
          <Link
            href="/mock-test"
            className="flex flex-col items-center gap-1.5 rounded-2xl border border-line bg-surface-inset p-3 text-ink-body transition hover:border-line-strong hover:text-ink"
          >
            <Timer className="h-4 w-4 text-ink-muted" />
            <span className="font-medium">Mock Test</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
