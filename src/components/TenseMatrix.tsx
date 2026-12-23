"use client";

import { useState } from "react";

type TimeKey = "past" | "present" | "future";
type AspectKey = "simple" | "continuous" | "perfect" | "perfect-continuous";

interface TenseEntry {
  id: string;
  name: string;
  time: TimeKey;
  aspect: AspectKey;
  formula: string;
  useCase: string;
  signals: string[];
  affirmative: string;
  negative: string;
  question: string;
  timelineLabel: string;
  /** CSS left/width percentages (0–100) where NOW sits at 50% */
  bar?: { left: number; width: number };
  dots?: number[];
  ongoing?: boolean;
}

const TENSES: TenseEntry[] = [
  // PAST
  {
    id: "past-simple",
    name: "Past Simple",
    time: "past",
    aspect: "simple",
    formula: "S + V2 (or did + V1 in neg/q)",
    useCase: "Completed actions at a definite past time.",
    signals: ["yesterday", "last week", "in 2022", "two days ago"],
    affirmative: "She reviewed the pull request yesterday.",
    negative: "She did not review the pull request yesterday.",
    question: "Did she review the pull request yesterday?",
    timelineLabel: "Single finished event before now",
    dots: [24],
  },
  {
    id: "past-continuous",
    name: "Past Continuous",
    time: "past",
    aspect: "continuous",
    formula: "S + was/were + V-ing",
    useCase: "Action in progress at a specific past moment (often interrupted).",
    signals: ["while", "when", "at 8 p.m. yesterday", "all evening"],
    affirmative: "They were testing the API when the server restarted.",
    negative: "They were not testing the API when the server restarted.",
    question: "Were they testing the API when the server restarted?",
    timelineLabel: "Ongoing span inside the past",
    bar: { left: 16, width: 22 },
    dots: [28],
  },
  {
    id: "past-perfect",
    name: "Past Perfect",
    time: "past",
    aspect: "perfect",
    formula: "S + had + V3",
    useCase: "An earlier past action completed before another past action.",
    signals: ["before", "after", "by the time", "already"],
    affirmative: "The train had left before we reached the platform.",
    negative: "The train had not left before we reached the platform.",
    question: "Had the train left before you reached the platform?",
    timelineLabel: "First past event completed prior to a second",
    dots: [14, 34],
  },
  {
    id: "past-perfect-continuous",
    name: "Past Perfect Continuous",
    time: "past",
    aspect: "perfect-continuous",
    formula: "S + had been + V-ing",
    useCase: "Duration of an ongoing activity leading up to a past moment.",
    signals: ["for two hours", "since morning", "before", "until"],
    affirmative: "He had been driving for four hours before he stopped.",
    negative: "He had not been driving long before he stopped.",
    question: "Had he been driving long before he stopped?",
    timelineLabel: "Continuous duration ending at a past reference point",
    bar: { left: 10, width: 24 },
    dots: [34],
  },

  // PRESENT
  {
    id: "present-simple",
    name: "Present Simple",
    time: "present",
    aspect: "simple",
    formula: "S + V1 (-s/-es for he/she/it)",
    useCase: "Habits, routines, general truths, and fixed timetables.",
    signals: ["usually", "every day", "always", "often"],
    affirmative: "Water boils at 100 degrees Celsius.",
    negative: "She does not drink coffee after 6 p.m.",
    question: "Does the library open on Sundays?",
    timelineLabel: "Repeated or timeless fact across past, now, and future",
    dots: [20, 35, 50, 65, 80],
  },
  {
    id: "present-continuous",
    name: "Present Continuous",
    time: "present",
    aspect: "continuous",
    formula: "S + am/is/are + V-ing",
    useCase: "Actions happening right now, temporary states, or arranged near-future plans.",
    signals: ["now", "right now", "at the moment", "currently"],
    affirmative: "I am drafting the design spec right now.",
    negative: "I am not drafting the design spec right now.",
    question: "Are you drafting the design spec right now?",
    timelineLabel: "In progress around the present moment",
    bar: { left: 40, width: 20 },
    dots: [50],
  },
  {
    id: "present-perfect",
    name: "Present Perfect",
    time: "present",
    aspect: "perfect",
    formula: "S + have/has + V3",
    useCase: "Past actions with present relevance, life experience, or unfinished time periods.",
    signals: ["already", "yet", "ever", "just", "since", "for"],
    affirmative: "We have published three lessons this week.",
    negative: "We have not published the quiz yet.",
    question: "Have you ever visited Darjeeling?",
    timelineLabel: "Past action connected directly to now",
    bar: { left: 26, width: 24 },
    dots: [26, 50],
  },
  {
    id: "present-perfect-continuous",
    name: "Present Perfect Continuous",
    time: "present",
    aspect: "perfect-continuous",
    formula: "S + have/has been + V-ing",
    useCase: "Emphasizes duration or ongoing activity from the past up to right now.",
    signals: ["since 8 a.m.", "for three hours", "lately", "all day"],
    affirmative: "She has been studying since 7 a.m.",
    negative: "She has not been sleeping well lately.",
    question: "How long have you been learning English?",
    timelineLabel: "Started in the past, still continuing through now",
    bar: { left: 24, width: 32 },
    ongoing: true,
  },

  // FUTURE
  {
    id: "future-simple",
    name: "Future Simple",
    time: "future",
    aspect: "simple",
    formula: "S + will + V1",
    useCase: "Spontaneous decisions, promises, offers, and general predictions.",
    signals: ["tomorrow", "soon", "next month", "probably"],
    affirmative: "I will send the updated notes shortly.",
    negative: "I will not forget to lock the studio.",
    question: "Will you join the review call at four?",
    timelineLabel: "Single event after now",
    dots: [74],
  },
  {
    id: "future-continuous",
    name: "Future Continuous",
    time: "future",
    aspect: "continuous",
    formula: "S + will be + V-ing",
    useCase: "Action that will be in progress at a specific future time.",
    signals: ["this time tomorrow", "at 9 p.m.", "next Monday morning"],
    affirmative: "At 9 p.m., we will be boarding the flight.",
    negative: "At 9 p.m., we will not be checking emails.",
    question: "Will you be working from home tomorrow?",
    timelineLabel: "Ongoing span at a future point",
    bar: { left: 64, width: 20 },
    dots: [74],
  },
  {
    id: "future-perfect",
    name: "Future Perfect",
    time: "future",
    aspect: "perfect",
    formula: "S + will have + V3",
    useCase: "Action that will already be finished before a specific future deadline.",
    signals: ["by Friday", "by next year", "by the time"],
    affirmative: "By Friday, the team will have finished the migration.",
    negative: "By noon, they will not have packed every box.",
    question: "Will you have completed the course by June?",
    timelineLabel: "Completed before a chosen future deadline",
    bar: { left: 50, width: 28 },
    dots: [78],
  },
  {
    id: "future-perfect-continuous",
    name: "Future Perfect Continuous",
    time: "future",
    aspect: "perfect-continuous",
    formula: "S + will have been + V-ing",
    useCase: "Duration of an ongoing activity measured up to a future milestone.",
    signals: ["for ten years by...", "by December", "since..."],
    affirmative: "In June, he will have been teaching for ten years.",
    negative: "He will not have been living there long by March.",
    question: "How long will you have been working here by 2027?",
    timelineLabel: "Continuous span reaching a future milestone",
    bar: { left: 38, width: 46 },
    dots: [84],
    ongoing: true,
  },
];

const ASPECTS: { key: AspectKey; label: string }[] = [
  { key: "simple", label: "Simple" },
  { key: "continuous", label: "Continuous" },
  { key: "perfect", label: "Perfect" },
  { key: "perfect-continuous", label: "Perfect Cont." },
];

const TIMES: { key: TimeKey; label: string }[] = [
  { key: "past", label: "Past" },
  { key: "present", label: "Present" },
  { key: "future", label: "Future" },
];

export function TenseMatrix() {
  const [filter, setFilter] = useState<"all" | TimeKey>("all");
  const [selectedId, setSelectedId] = useState<string>("present-perfect");

  const active = TENSES.find((t) => t.id === selectedId) ?? TENSES[0];
  const visibleTimes = filter === "all" ? TIMES : TIMES.filter((t) => t.key === filter);

  return (
    <div className="space-y-5 studio-bento rounded-2xl p-4 sm:p-6">
      {/* Header + Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-ink">
            Interactive 12-Tense Matrix
          </p>
          <p className="text-xs text-ink-muted">
            Select any cell to inspect its formula, timeline, and sentence forms.
          </p>
        </div>

        <div className="inline-flex rounded-lg border border-line bg-bg p-1">
          {(["all", "past", "present", "future"] as const).map((tab) => {
            const isSelected = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setFilter(tab);
                  if (tab !== "all" && active.time !== tab) {
                    const first = TENSES.find((t) => t.time === tab);
                    if (first) setSelectedId(first.id);
                  }
                }}
                className={`rounded-md px-2.5 py-1 text-xs font-medium capitalize transition ${
                  isSelected
                    ? "bg-accent text-accent-fg"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive Matrix Grid */}
      <div className="overflow-x-auto pb-1">
        <div className="min-w-[600px] space-y-2">
          <div className="grid grid-cols-5 gap-2 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
            <div />
            {ASPECTS.map((a) => (
              <div key={a.key} className="px-2">
                {a.label}
              </div>
            ))}
          </div>

          {visibleTimes.map((time) => (
            <div key={time.key} className="grid grid-cols-5 items-stretch gap-2">
              <div className="flex items-center px-2 text-xs font-semibold text-ink-body">
                {time.label}
              </div>

              {ASPECTS.map((aspect) => {
                const entry = TENSES.find(
                  (t) => t.time === time.key && t.aspect === aspect.key
                );
                if (!entry) return null;
                const isSelected = entry.id === active.id;

                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => setSelectedId(entry.id)}
                    className={`rounded-xl border px-3 py-2.5 text-left transition ${
                      isSelected
                        ? "border-accent bg-accent text-accent-fg shadow-xs"
                        : "border-line bg-bg text-ink hover:border-line-strong"
                    }`}
                  >
                    <p className="text-xs font-semibold leading-snug">{entry.name}</p>
                    <p
                      className={`mt-1 truncate font-mono text-[10px] ${
                        isSelected
                          ? "text-accent-fg/75"
                          : "text-ink-muted"
                      }`}
                    >
                      {entry.formula.replace("S + ", "")}
                    </p>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Selected Tense Inspector */}
      <div className="space-y-4 rounded-xl border border-line bg-bg p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-base font-semibold text-ink">
            {active.name}
          </h3>
          <code className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-xs text-ink">
            {active.formula}
          </code>
        </div>

        <p className="text-sm text-ink-muted">{active.useCase}</p>

        {/* Timeline Visualizer */}
        <div className="space-y-2 rounded-lg border border-line bg-surface px-4 py-3">
          <div className="flex justify-between text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
            <span>Past</span>
            <span className="text-ink">Now</span>
            <span>Future</span>
          </div>

          <div className="relative h-6">
            {/* Baseline */}
            <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-line-strong" />
            {/* NOW Marker */}
            <div className="absolute bottom-0 left-1/2 top-0 w-px -translate-x-1/2 bg-ink/40" />

            {/* Action Span Bar */}
            {active.bar && (
              <div
                style={{ left: `${active.bar.left}%`, width: `${active.bar.width}%` }}
                className={`absolute top-1/2 h-2.5 -translate-y-1/2 rounded-full ${
                  active.ongoing
                    ? "border border-dashed border-accent bg-accent/25"
                    : "bg-accent/70"
                }`}
              />
            )}

            {/* Action Point Dots */}
            {active.dots?.map((pos) => (
              <span
                key={pos}
                style={{ left: `${pos}%` }}
                className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-surface bg-accent"
              />
            ))}
          </div>

          <p className="text-center text-xs text-ink-muted">
            {active.timelineLabel}
          </p>
        </div>

        {/* Affirmative / Negative / Question */}
        <div className="grid gap-2 text-xs sm:grid-cols-3">
          <div className="rounded-lg border border-line bg-surface/50 p-3">
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">+ Positive</span>
            <p className="mt-1 text-ink">{active.affirmative}</p>
          </div>
          <div className="rounded-lg border border-line bg-surface/50 p-3">
            <span className="font-semibold text-rose-600 dark:text-rose-400">− Negative</span>
            <p className="mt-1 text-ink">{active.negative}</p>
          </div>
          <div className="rounded-lg border border-line bg-surface/50 p-3">
            <span className="font-semibold text-ink-body">? Question</span>
            <p className="mt-1 text-ink">{active.question}</p>
          </div>
        </div>

        {/* Signal Words */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="mr-1 text-[11px] font-medium text-ink-muted">
            Signal words:
          </span>
          {active.signals.map((sig) => (
            <span
              key={sig}
              className="rounded-md border border-line bg-surface px-2 py-0.5 text-[11px] text-ink-body"
            >
              {sig}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
