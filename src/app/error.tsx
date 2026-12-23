"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowLeft, RotateCcw } from "lucide-react";
import { LexiconLogoMark } from "@/components/LexiconLogo";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Lexicon runtime error:", error);
  }, [error]);

  return (
    <main className="relative flex min-h-[72vh] items-center justify-center overflow-hidden px-4 py-16">
      <div
        aria-hidden="true"
        className="studio-hero-grid pointer-events-none absolute inset-x-0 top-0 h-96"
      />

      <div className="studio-bento relative w-full max-w-lg rounded-3xl p-7 text-center sm:p-10">
        <div className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-inset px-3 py-1 text-[11px] font-semibold text-ink-muted">
          <LexiconLogoMark className="h-3.5 w-3.5 text-ink" />
          <span>Lexicon</span>
        </div>
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl border border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-300">
          <AlertTriangle className="h-5 w-5" />
        </div>

        <h1 className="mt-5 text-2xl font-bold tracking-[-0.025em] text-ink sm:text-3xl">
          Something interrupted this view.
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          A temporary connection or rendering issue occurred. Your saved
          progress, notes, and mistake notebook remain safely stored.
        </p>

        {error?.digest && (
          <p className="mt-4 inline-block rounded-lg border border-line bg-surface-inset px-2.5 py-1 font-mono text-[11px] text-ink-muted">
            Ref: {error.digest}
          </p>
        )}

        <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => reset()}
            className="studio-btn-primary inline-flex h-10 items-center gap-2 rounded-full px-5 text-xs font-semibold transition"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Try Again</span>
          </button>

          <Link
            href="/"
            className="studio-btn-secondary inline-flex h-10 items-center gap-2 rounded-full px-5 text-xs font-semibold transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return Home</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
