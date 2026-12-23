"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { BookOpen, Home, PenTool, Search, Timer } from "lucide-react";
import { useGrammarMeta } from "./GrammarMetaProvider";
import {
  LAST_LESSON_KEY,
  LAST_LESSON_UPDATED_EVENT,
  USER_STATE_HYDRATED_EVENT,
} from "@/lib/user-sync";
import type { LastVisitedLesson } from "@/lib/user-state-types";

const DEFAULT_LEARN_HREF = "/lessons/stage-1/letters-sounds-syllables";

function MobileTabBarInner() {
  const pathname = usePathname();
  const { allLessons } = useGrammarMeta();
  const [learnHref, setLearnHref] = useState(DEFAULT_LEARN_HREF);

  useEffect(() => {
    const computeLearnHref = () => {
      try {
        const lastRaw = localStorage.getItem(LAST_LESSON_KEY);
        if (lastRaw) {
          const parsed = JSON.parse(lastRaw) as Partial<LastVisitedLesson>;
          if (parsed?.stage && parsed?.slug) {
            setLearnHref(`/lessons/${parsed.stage}/${parsed.slug}`);
            return;
          }
        }
        const doneRaw = localStorage.getItem("grammar-completed");
        const done: string[] = doneRaw ? JSON.parse(doneRaw) : [];
        if (Array.isArray(done) && allLessons.length > 0) {
          const next = allLessons.find(
            (l) => !done.includes(`${l.stage}/${l.slug}`)
          );
          if (next) {
            setLearnHref(`/lessons/${next.stage}/${next.slug}`);
            return;
          }
        }
      } catch {
        // fallback cleanly
      }
      setLearnHref(DEFAULT_LEARN_HREF);
    };

    const id = window.setTimeout(computeLearnHref, 0);
    window.addEventListener(LAST_LESSON_UPDATED_EVENT, computeLearnHref);
    window.addEventListener("grammar-progress-updated", computeLearnHref);
    window.addEventListener(USER_STATE_HYDRATED_EVENT, computeLearnHref);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener(LAST_LESSON_UPDATED_EVENT, computeLearnHref);
      window.removeEventListener("grammar-progress-updated", computeLearnHref);
      window.removeEventListener(USER_STATE_HYDRATED_EVENT, computeLearnHref);
    };
  }, [allLessons]);

  if (pathname?.startsWith("/book")) return null;

  const isHome = pathname === "/";
  const isLessons = pathname?.startsWith("/lessons");
  const isWriting = pathname?.startsWith("/writing");
  const isPractice =
    pathname === "/mock-test" ||
    pathname === "/mistakes" ||
    pathname === "/cheatsheet" ||
    pathname === "/labs";

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="print-hidden fixed inset-x-0 bottom-3 z-40 flex justify-center px-3 md:hidden"
    >
      <div className="studio-dock flex w-full max-w-sm items-center justify-around rounded-full px-2 py-1.5">
        <Link
          href="/"
          className={`flex flex-col items-center gap-0.5 rounded-full px-3 py-1.5 text-[10px] font-semibold transition ${
            isHome ? "bg-tint-active text-ink" : "text-ink-muted hover:text-ink"
          }`}
        >
          <Home className="h-4 w-4" />
          <span>Home</span>
        </Link>

        <Link
          href={learnHref}
          className={`flex flex-col items-center gap-0.5 rounded-full px-3 py-1.5 text-[10px] font-semibold transition ${
            isLessons
              ? "bg-tint-active text-ink"
              : "text-ink-muted hover:text-ink"
          }`}
        >
          <BookOpen className="h-4 w-4" />
          <span>Learn</span>
        </Link>

        <Link
          href="/writing"
          className={`flex flex-col items-center gap-0.5 rounded-full px-3 py-1.5 text-[10px] font-semibold transition ${
            isWriting
              ? "bg-tint-active text-ink"
              : "text-ink-muted hover:text-ink"
          }`}
        >
          <PenTool className="h-4 w-4" />
          <span>Write</span>
        </Link>

        <Link
          href="/mock-test"
          className={`flex flex-col items-center gap-0.5 rounded-full px-3 py-1.5 text-[10px] font-semibold transition ${
            isPractice
              ? "bg-tint-active text-ink"
              : "text-ink-muted hover:text-ink"
          }`}
        >
          <Timer className="h-4 w-4" />
          <span>Practice</span>
        </Link>

        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event("lexicon-open-search"))}
          className="flex flex-col items-center gap-0.5 rounded-full px-3 py-1.5 text-[10px] font-semibold text-ink-muted transition hover:text-ink"
        >
          <Search className="h-4 w-4" />
          <span>Search</span>
        </button>
      </div>
    </nav>
  );
}

export function MobileTabBar() {
  return (
    <Suspense fallback={null}>
      <MobileTabBarInner />
    </Suspense>
  );
}
