"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Flame } from "lucide-react";
import {
  STUDY_STATS_UPDATED_EVENT,
  getCurrentStreak,
  getLongestStreak,
  getStudyActivityMap,
} from "@/lib/study-stats";
import { useLanguage } from "./LanguageProvider";

interface CalendarCell {
  dateKey: string;
  label: string;
  count: number;
  level: 0 | 1 | 2 | 3;
  isToday: boolean;
  isFuture: boolean;
}

interface MonthMarker {
  col: number;
  label: string;
}

const TOTAL_WEEKS = 53;
const DAY_LABELS: { row: number; label: string }[] = [
  { row: 1, label: "Mon" },
  { row: 3, label: "Wed" },
  { row: 5, label: "Fri" },
];

const LEVEL_CLASSES: Record<0 | 1 | 2 | 3, string> = {
  0: "bg-[var(--heat-0)] border border-[var(--heat-0-border)]",
  1: "bg-[var(--heat-1)] border border-[var(--heat-1-border)]",
  2: "bg-[var(--heat-2)] border border-[var(--heat-2-border)]",
  3: "bg-[var(--heat-3)] border border-[var(--heat-3-border)] shadow-[var(--heat-3-glow)]",
};

function toDateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function formatDayLabel(d: Date): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(d);
  } catch {
    return toDateKey(d);
  }
}

function formatShortMonth(monthIndex: number, year: number): string {
  try {
    return new Intl.DateTimeFormat("en-US", { month: "short" }).format(
      new Date(year, monthIndex, 1)
    );
  } catch {
    return [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ][monthIndex];
  }
}

function buildCalendarGrid(activityMap: Record<string, number>): {
  columns: CalendarCell[][];
  monthMarkers: MonthMarker[];
  todayCount: number;
  activeDays: number;
  totalActions: number;
} {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayKey = toDateKey(today);

  const start = new Date(today);
  start.setDate(today.getDate() - today.getDay() - (TOTAL_WEEKS - 1) * 7);

  const columns: CalendarCell[][] = [];
  const monthMarkers: MonthMarker[] = [];
  let activeDays = 0;
  let totalActions = 0;
  let todayCount = 0;

  for (let col = 0; col < TOTAL_WEEKS; col++) {
    const week: CalendarCell[] = [];
    let firstOfMonthInCol: { monthIndex: number; year: number } | null = null;

    for (let row = 0; row < 7; row++) {
      const d = new Date(start);
      d.setDate(start.getDate() + col * 7 + row);
      const key = toDateKey(d);
      const isFuture = d.getTime() > today.getTime();
      const count = isFuture ? 0 : Math.max(0, Number(activityMap[key] ?? 0));
      const level: 0 | 1 | 2 | 3 =
        count === 0 ? 0 : count <= 1 ? 1 : count <= 3 ? 2 : 3;

      if (!isFuture) {
        if (count > 0) activeDays += 1;
        totalActions += count;
        if (key === todayKey) todayCount = count;
      }

      if (d.getDate() === 1) {
        firstOfMonthInCol = {
          monthIndex: d.getMonth(),
          year: d.getFullYear(),
        };
      }

      week.push({
        dateKey: key,
        label: formatDayLabel(d),
        count,
        level,
        isToday: key === todayKey,
        isFuture,
      });
    }

    if (firstOfMonthInCol) {
      const label = formatShortMonth(
        firstOfMonthInCol.monthIndex,
        firstOfMonthInCol.year
      );
      const last = monthMarkers[monthMarkers.length - 1];
      if (!last) {
        monthMarkers.push({ col, label });
      } else if (last.col === 0 && col < 3) {
        monthMarkers[monthMarkers.length - 1] = { col, label };
      } else if (col - last.col >= 3) {
        monthMarkers.push({ col, label });
      }
    } else if (col === 0) {
      const firstDate = new Date(start);
      monthMarkers.push({
        col: 0,
        label: formatShortMonth(firstDate.getMonth(), firstDate.getFullYear()),
      });
    }

    columns.push(week);
  }

  return { columns, monthMarkers, todayCount, activeDays, totalActions };
}

export function StudyHeatmap() {
  const { lang } = useLanguage();
  const [activityMap, setActivityMap] = useState<Record<string, number> | null>(
    null
  );
  const [streak, setStreak] = useState(0);
  const [longest, setLongest] = useState(0);
  const [hovered, setHovered] = useState<CalendarCell | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sync = () => {
      setActivityMap(getStudyActivityMap());
      setStreak(getCurrentStreak());
      setLongest(getLongestStreak());
    };
    sync();
    window.addEventListener(STUDY_STATS_UPDATED_EVENT, sync);
    window.addEventListener("grammar-progress-updated", sync);
    return () => {
      window.removeEventListener(STUDY_STATS_UPDATED_EVENT, sync);
      window.removeEventListener("grammar-progress-updated", sync);
    };
  }, []);

  const grid = useMemo(
    () => (activityMap ? buildCalendarGrid(activityMap) : null),
    [activityMap]
  );

  useEffect(() => {
    if (!grid || !scrollRef.current) return;
    const el = scrollRef.current;
    if (el.scrollWidth > el.clientWidth) {
      el.scrollLeft = el.scrollWidth;
    }
  }, [grid]);

  const monthByCol = useMemo(() => {
    const map = new Map<number, string>();
    grid?.monthMarkers.forEach((m) => map.set(m.col, m.label));
    return map;
  }, [grid]);

  const stats = [
    { value: `${streak}d`, label: lang === "bn" ? "স্ট্রিক" : "Streak" },
    { value: `${longest}d`, label: lang === "bn" ? "সর্বোচ্চ" : "Best" },
    {
      value: String(grid?.activeDays ?? 0),
      label: lang === "bn" ? "সক্রিয়" : "Active",
    },
    {
      value: String(grid?.totalActions ?? 0),
      label: lang === "bn" ? "মোট কাজ" : "Actions",
    },
  ];

  return (
    <section
      aria-label="Study activity heatmap"
      className="studio-bento mt-4 rounded-3xl p-5 sm:p-6"
    >
      {/* Header + Unified Telemetry Strip */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line-strong bg-surface-inset text-ink">
            <Flame className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-sm font-bold tracking-[-0.01em] text-ink sm:text-[15px]">
                {lang === "bn"
                  ? "বার্ষিক স্টাডি ধারাবাহিকতা"
                  : "Study Consistency"}
              </h2>
              <span className="rounded-md border border-line bg-surface-inset px-1.5 py-0.5 font-mono text-[10px] font-medium text-ink-muted">
                {lang === "bn" ? "৫২ সপ্তাহ" : "52W"}
              </span>
            </div>
            <p className="mt-0.5 truncate text-xs text-ink-muted">
              {lang === "bn"
                ? "অধ্যায় শেষ করলে, ড্রিল বা মক টেস্ট দিলে স্বয়ংক্রিয়ভাবে যুক্ত হয়"
                : "Logs automatically on chapters, drills & mock tests"}
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-4 divide-x divide-line overflow-hidden rounded-2xl border border-line bg-surface-inset md:w-auto md:shrink-0">
          {stats.map((s) => (
            <div
              key={s.label}
              className="px-3 py-2 text-center sm:px-4 md:min-w-[78px]"
            >
              <dt className="text-[10px] font-medium uppercase tracking-[0.08em] text-ink-muted">
                {s.label}
              </dt>
              <dd className="mt-0.5 font-mono text-sm font-bold tabular-nums text-ink">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Full-Width Calendar Matrix */}
      <div
        ref={scrollRef}
        className="no-scrollbar mt-5 overflow-x-auto rounded-2xl border border-line bg-surface-inset/50 px-3 py-3 sm:px-4 sm:py-3.5"
      >
        <div className="min-w-[720px] p-1">
          <div className="mb-1.5 flex items-center gap-2">
            <span className="w-7 shrink-0" aria-hidden="true" />
            <div
              className="grid flex-1 gap-[3px] sm:gap-1"
              style={{
                gridTemplateColumns: `repeat(${TOTAL_WEEKS}, minmax(0, 1fr))`,
              }}
            >
              {Array.from({ length: TOTAL_WEEKS }).map((_, col) => {
                const label = monthByCol.get(col);
                return (
                  <div key={col} className="relative h-3.5">
                    {label && (
                      <span className="absolute left-0 top-0 whitespace-nowrap font-mono text-[10px] leading-none text-ink-muted">
                        {label}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex items-stretch gap-2">
            <div
              aria-hidden="true"
              className="grid w-7 shrink-0 grid-rows-7 gap-[3px] sm:gap-1"
            >
              {Array.from({ length: 7 }).map((_, row) => {
                const found = DAY_LABELS.find((d) => d.row === row);
                return (
                  <span
                    key={row}
                    className="flex items-center font-mono text-[9.5px] leading-none text-ink-muted"
                  >
                    {found ? found.label : ""}
                  </span>
                );
              })}
            </div>

            <div
              className="grid flex-1 gap-[3px] sm:gap-1"
              style={{
                gridTemplateColumns: `repeat(${TOTAL_WEEKS}, minmax(0, 1fr))`,
              }}
            >
              {!grid
                ? Array.from({ length: TOTAL_WEEKS }).map((_, ci) => (
                    <div key={ci} className="flex flex-col gap-[3px] sm:gap-1">
                      {Array.from({ length: 7 }).map((__, ri) => (
                        <span
                          key={ri}
                          className="aspect-square w-full rounded-[3px] bg-[var(--heat-0)]"
                        />
                      ))}
                    </div>
                  ))
                : grid.columns.map((col, ci) => (
                    <div key={ci} className="flex flex-col gap-[3px] sm:gap-1">
                      {col.map((cell) =>
                        cell.isFuture ? (
                          <span
                            key={cell.dateKey}
                            aria-hidden="true"
                            className="aspect-square w-full"
                          />
                        ) : (
                          <button
                            key={cell.dateKey}
                            type="button"
                            onMouseEnter={() => setHovered(cell)}
                            onMouseLeave={() => setHovered(null)}
                            onFocus={() => setHovered(cell)}
                            onBlur={() => setHovered(null)}
                            aria-label={`${cell.label}: ${cell.count} ${
                              cell.count === 1 ? "study action" : "study actions"
                            }`}
                            className={`relative aspect-square w-full rounded-[3px] transition-transform duration-150 hover:z-10 hover:scale-125 focus-visible:z-10 focus-visible:scale-125 ${
                              LEVEL_CLASSES[cell.level]
                            } ${
                              cell.isToday
                                ? "ring-1 ring-ink/85 ring-offset-1 ring-offset-[var(--heat-ring-offset)]"
                                : ""
                            }`}
                          />
                        )
                      )}
                    </div>
                  ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Readout + Monochrome Scale Legend */}
      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 text-[11px]">
        <div className="flex flex-wrap items-center gap-2 text-ink-muted">
          {hovered ? (
            <span className="font-medium text-ink">
              {hovered.label}{" "}
              <span className="font-normal text-ink-muted">·</span>{" "}
              <span className="font-mono tabular-nums">
                {hovered.count}{" "}
                {lang === "bn"
                  ? "কাজ"
                  : hovered.count === 1
                    ? "action"
                    : "actions"}
              </span>
            </span>
          ) : (
            <span>
              {lang === "bn"
                ? "যেকোনো দিনের ওপর মাউস রাখুন বিস্তারিত দেখতে"
                : "Hover any day to inspect activity"}
            </span>
          )}

          {grid && !hovered && (
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-inset px-2 py-0.5 font-mono text-[10px] tabular-nums ${
                grid.todayCount > 0 ? "text-ink" : "text-ink-muted"
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${
                  grid.todayCount > 0 ? "bg-ink" : "bg-ink/25"
                }`}
              />
              {lang === "bn"
                ? `আজ: ${grid.todayCount}`
                : `Today: ${grid.todayCount}`}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 text-[10.5px] text-ink-muted">
          <span>{lang === "bn" ? "কম" : "Less"}</span>
          {([0, 1, 2, 3] as const).map((lvl) => (
            <span
              key={lvl}
              aria-hidden="true"
              className={`h-3 w-3 rounded-[3px] ${LEVEL_CLASSES[lvl]}`}
            />
          ))}
          <span>{lang === "bn" ? "বেশি" : "More"}</span>
        </div>
      </div>
    </section>
  );
}
