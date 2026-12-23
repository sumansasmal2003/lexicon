"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CheckCircle2, ChevronRight, Search, X } from "lucide-react";
import { Suspense, useEffect, useState } from "react";
import { useGrammarMeta } from "./GrammarMetaProvider";
import { useLanguage } from "./LanguageProvider";

function SidebarInner() {
  const pathname = usePathname();
  const { lang } = useLanguage();
  const { stages: CURRICULUM_STAGES, totalLessons } = useGrammarMeta();
  const [completed, setCompleted] = useState<string[]>([]);
  const [filterText, setFilterText] = useState("");
  const [openStages, setOpenStages] = useState<Record<string, boolean>>({});
  const activeRouteStage =
    pathname.match(/^\/lessons\/(stage-\d+)/)?.[1] ?? null;

  useEffect(() => {
    const sync = () => {
      try {
        const saved = JSON.parse(
          localStorage.getItem("grammar-completed") || "[]"
        );
        setCompleted(Array.isArray(saved) ? saved : []);
      } catch {
        setCompleted([]);
      }
    };
    const id = window.setTimeout(sync, 0);
    window.addEventListener("grammar-progress-updated", sync);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("grammar-progress-updated", sync);
    };
  }, [pathname]);

  const isStageDefaultOpen = (slug: string) =>
    slug === activeRouteStage || (!activeRouteStage && slug === "stage-1");

  const toggleStage = (slug: string) => {
    setOpenStages((prev) => {
      const current = prev[slug] ?? isStageDefaultOpen(slug);
      return { ...prev, [slug]: !current };
    });
  };

  const progressPct = Math.round((completed.length / totalLessons) * 100);
  const q = filterText.trim().toLowerCase();

  return (
    <aside className="hidden w-72 shrink-0 border-r border-line bg-surface-inset/50 lg:block">
      <div className="sticky top-[4.75rem] h-[calc(100vh-4.75rem)] overflow-y-auto px-3.5 py-5">
        {/* Progress Box */}
        <div className="studio-card mb-3 rounded-xl p-3.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-ink">
              {lang === "bn" ? "আপনার অগ্রগতি" : "Course Progress"}
            </span>
            <span className="font-mono font-bold tabular-nums text-ink">
              {completed.length}
              <span className="font-normal text-ink-muted">
                /{totalLessons}
              </span>
            </span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Course completion percentage"
            className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-surface-inset"
          >
            <div
              style={{ width: `${progressPct}%` }}
              className="h-full rounded-full bg-accent transition-all duration-300"
            />
          </div>
        </div>

        {/* Inline Sidebar Lesson Filter */}
        <div className="relative mb-4">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted" />
          <input
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder={
              lang === "bn"
                ? "পাঠ খুঁজুন (০১–৬০)..."
                : "Filter chapters (01–60)..."
            }
            aria-label="Filter chapters in sidebar"
            className="w-full rounded-xl border border-line bg-bg py-2 pl-8 pr-8 text-xs text-ink outline-none transition placeholder:text-ink-muted focus:border-line-strong"
          />
          {filterText && (
            <button
              type="button"
              onClick={() => setFilterText("")}
              aria-label="Clear sidebar filter"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-ink-muted transition hover:text-ink"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <nav aria-label="All grammar stages" className="space-y-1">
          {CURRICULUM_STAGES.map((stage) => {
            const matchingLessons = q
              ? stage.lessons.filter(
                  (l) =>
                    l.title.en.toLowerCase().includes(q) ||
                    l.title.bn.toLowerCase().includes(q) ||
                    l.number.includes(q)
                )
              : stage.lessons;

            if (q && matchingLessons.length === 0) return null;

            const isOpen = q ? true : (openStages[stage.slug] ?? isStageDefaultOpen(stage.slug));
            const doneInStage = stage.lessons.filter((l) =>
              completed.includes(`${stage.slug}/${l.slug}`)
            ).length;

            return (
              <div key={stage.slug}>
                <button
                  type="button"
                  onClick={() => toggleStage(stage.slug)}
                  aria-expanded={isOpen}
                  className="flex w-full items-start justify-between gap-2 rounded-xl px-2.5 py-2 text-left transition hover:bg-tint-hover"
                >
                  <div className="min-w-0">
                    <span className="flex items-center gap-2 text-xs font-semibold text-ink">
                      <span className="font-mono text-[11px] font-bold text-ink-muted">
                        {stage.number}
                      </span>
                      <span className="truncate">
                        {lang === "bn" ? stage.title.bn : stage.title.en}
                      </span>
                    </span>
                    {lang === "both" && (
                      <span className="mt-0.5 block truncate pl-6 text-[11px] text-ink-muted">
                        {stage.title.bn}
                      </span>
                    )}
                  </div>
                  <div className="flex shrink-0 items-center gap-1 pt-0.5">
                    {doneInStage > 0 && (
                      <span className="font-mono text-[10px] font-medium tabular-nums text-ink-muted">
                        {doneInStage}/{stage.lessons.length}
                      </span>
                    )}
                    <ChevronRight
                      className={`h-3.5 w-3.5 text-ink-muted transition-transform duration-200 ${
                        isOpen ? "rotate-90 text-ink" : ""
                      }`}
                    />
                  </div>
                </button>

                {isOpen && (
                  <ul className="ml-3.5 mt-1 space-y-0.5 border-l border-line pl-2.5">
                    {matchingLessons.map((lesson) => {
                      const href = `/lessons/${stage.slug}/${lesson.slug}`;
                      const active = pathname === href;
                      const isDone = completed.includes(
                        `${stage.slug}/${lesson.slug}`
                      );

                      return (
                        <li key={lesson.slug}>
                          <Link
                            href={href}
                            aria-current={active ? "page" : undefined}
                            className={`relative flex items-start justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs transition ${
                              active
                                ? "bg-tint-active font-semibold text-ink"
                                : "text-ink-body hover:bg-tint-hover hover:text-ink"
                            }`}
                          >
                            {active && (
                              <span
                                aria-hidden="true"
                                className="absolute -left-[11px] top-1.5 bottom-1.5 w-0.5 rounded-full bg-ink"
                              />
                            )}
                            <span className="flex min-w-0 items-start gap-2">
                              <span
                                className={`pt-0.5 font-mono text-[10px] tabular-nums ${
                                  active ? "text-ink" : "text-ink-muted"
                                }`}
                              >
                                {lesson.number}
                              </span>
                              <span className="min-w-0">
                                <span className="block truncate">
                                  {lang === "bn"
                                    ? lesson.title.bn
                                    : lesson.title.en}
                                </span>
                                {lang === "both" && (
                                  <span className="block truncate text-[11px] font-normal text-ink-muted">
                                    {lesson.title.bn}
                                  </span>
                                )}
                              </span>
                            </span>
                            {isDone && (
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                            )}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}

function SidebarFallback() {
  return (
    <aside className="hidden w-72 shrink-0 border-r border-line bg-surface-inset/50 lg:block">
      <div className="sticky top-[4.75rem] h-[calc(100vh-4.75rem)] space-y-3 px-4 py-6">
        <div className="studio-card h-14 animate-pulse rounded-xl" />
        <div className="h-9 animate-pulse rounded-xl bg-surface" />
        <div className="space-y-2 pt-2">
          {Array.from({ length: 7 }).map((_, i) => (
            <div
              key={i}
              className="h-9 animate-pulse rounded-lg bg-surface"
            />
          ))}
        </div>
      </div>
    </aside>
  );
}

export function Sidebar() {
  return (
    <Suspense fallback={<SidebarFallback />}>
      <SidebarInner />
    </Suspense>
  );
}
