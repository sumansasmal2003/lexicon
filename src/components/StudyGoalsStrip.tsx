"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Clock,
  Pencil,
  Target,
  Trash2,
  X,
} from "lucide-react";
import {
  STUDY_STATS_UPDATED_EVENT,
  getDailyGoal,
  getExamTarget,
  getTodayActivityCount,
  setDailyGoal,
  setExamTarget,
} from "@/lib/study-stats";
import { USER_STATE_HYDRATED_EVENT } from "@/lib/user-sync";
import type { ExamTarget } from "@/lib/user-state-types";
import { useLanguage } from "./LanguageProvider";
import { showToast } from "./StudioToast";

const GOAL_PRESETS = [3, 5, 10, 15] as const;

const EXAM_PRESETS = [
  "WBBSE Madhyamik",
  "WBCHSE HS",
  "WBCS",
  "SSC CGL",
  "IELTS Academic",
] as const;

function computeDaysUntil(isoDate: string, todayIso: string): number {
  const target = new Date(`${isoDate}T00:00:00`).getTime();
  const today = new Date(`${todayIso}T00:00:00`).getTime();
  if (!Number.isFinite(target) || !Number.isFinite(today)) return 0;
  return Math.round((target - today) / (24 * 60 * 60 * 1000));
}

function getLocalTodayIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function StudyGoalsStrip({ dueCount = 0 }: { dueCount?: number }) {
  const { lang } = useLanguage();
  const [todayCount, setTodayCount] = useState(0);
  const [goal, setGoalState] = useState(5);
  const [examTarget, setExamTargetState] = useState<ExamTarget | null>(null);
  const [todayIso, setTodayIso] = useState("2026-12-23");

  const [editingGoal, setEditingGoal] = useState(false);
  const [editingExam, setEditingExam] = useState(false);
  const [examNameInput, setExamNameInput] = useState("");
  const [examDateInput, setExamDateInput] = useState("");

  useEffect(() => {
    const sync = () => {
      setTodayIso(getLocalTodayIso());
      setTodayCount(getTodayActivityCount());
      setGoalState(getDailyGoal());
      setExamTargetState(getExamTarget());
    };
    const id = window.setTimeout(sync, 0);
    window.addEventListener(STUDY_STATS_UPDATED_EVENT, sync);
    window.addEventListener("grammar-progress-updated", sync);
    window.addEventListener(USER_STATE_HYDRATED_EVENT, sync);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener(STUDY_STATS_UPDATED_EVENT, sync);
      window.removeEventListener("grammar-progress-updated", sync);
      window.removeEventListener(USER_STATE_HYDRATED_EVENT, sync);
    };
  }, []);

  const goalPct = Math.min(100, Math.round((todayCount / Math.max(1, goal)) * 100));
  const goalMet = todayCount >= goal;

  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - goalPct / 100);

  const daysLeft = examTarget
    ? computeDaysUntil(examTarget.date, todayIso)
    : null;

  const openExamEditor = () => {
    setExamNameInput(examTarget?.name ?? "WBBSE Madhyamik");
    if (examTarget?.date) {
      setExamDateInput(examTarget.date);
    } else {
      const future = new Date();
      future.setDate(future.getDate() + 45);
      const y = future.getFullYear();
      const m = String(future.getMonth() + 1).padStart(2, "0");
      const day = String(future.getDate()).padStart(2, "0");
      setExamDateInput(`${y}-${m}-${day}`);
    }
    setEditingExam(true);
  };

  const handleSaveExam = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = examNameInput.trim();
    const cleanDate = examDateInput.trim();
    if (!cleanName || !/^\d{4}-\d{2}-\d{2}$/.test(cleanDate)) {
      showToast("Enter an exam name and valid target date", "warn");
      return;
    }
    const next = { name: cleanName, date: cleanDate };
    setExamTarget(next);
    setExamTargetState(next);
    setEditingExam(false);
    showToast(
      lang === "bn" ? "পরীক্ষার লক্ষ্য সংরক্ষিত হয়েছে" : "Exam countdown saved",
      "success"
    );
  };

  return (
    <section
      aria-label="Daily goal, exam countdown and spaced repetition queue"
      className="mt-4 grid gap-4 md:grid-cols-12"
    >
      {/* Card 1: Daily Study Goal Ring (6 cols) */}
      <div className="studio-bento flex flex-col justify-between rounded-3xl p-5 md:col-span-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5">
            {/* Circular SVG Progress Ring */}
            <div className="relative flex h-14 w-14 shrink-0 items-center justify-center">
              <svg className="h-14 w-14 -rotate-90" viewBox="0 0 60 60">
                <circle
                  cx="30"
                  cy="30"
                  r={radius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4.5"
                  className="text-line-strong opacity-60"
                />
                <circle
                  cx="30"
                  cy="30"
                  r={radius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  className={`transition-[stroke-dashoffset] duration-500 ease-out ${
                    goalMet
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-ink"
                  }`}
                />
              </svg>
              <span className="absolute font-mono text-xs font-bold tabular-nums text-ink">
                {goalPct}%
              </span>
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.12em] text-ink-muted">
                  <Target className="h-3.5 w-3.5 text-ink" />
                  {lang === "bn" ? "দৈনিক লক্ষ্য" : "Daily Study Goal"}
                </span>
                {goalMet && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="h-2.5 w-2.5" />
                    {lang === "bn" ? "সম্পন্ন!" : "Goal hit!"}
                  </span>
                )}
              </div>
              <p className="mt-1 font-mono text-lg font-bold tabular-nums text-ink">
                {todayCount}
                <span className="text-xs font-normal text-ink-muted">
                  {" "}
                  / {goal} {lang === "bn" ? "টি অ্যাকশন আজ" : "actions today"}
                </span>
              </p>
              <p className="text-[11px] text-ink-muted">
                {lang === "bn"
                  ? "অধ্যায়, অনুশীলনী, রিভিউ বা উচ্চারণ অনুশীলনে পয়েন্ট যোগ হয়।"
                  : "Earned from chapters, drills, SM-2 reviews & speaking checks."}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setEditingGoal((v) => !v)}
            aria-label="Adjust daily goal"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-inset text-ink-muted transition hover:border-line-strong hover:text-ink"
          >
            {editingGoal ? (
              <X className="h-3.5 w-3.5" />
            ) : (
              <Pencil className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        {editingGoal && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-xs">
            <span className="text-[11px] font-medium text-ink-muted">
              {lang === "bn" ? "দৈনিক লক্ষ্য বেছে নিন:" : "Target actions / day:"}
            </span>
            <div className="flex items-center gap-1.5">
              {GOAL_PRESETS.map((preset) => {
                const active = goal === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setDailyGoal(preset);
                      setGoalState(preset);
                      setEditingGoal(false);
                      showToast(`Daily goal set to ${preset} actions/day`, "success");
                    }}
                    className={`rounded-lg border px-2.5 py-1 font-mono text-xs font-semibold transition ${
                      active
                        ? "studio-btn-primary border-transparent"
                        : "border-line bg-surface-inset text-ink-body hover:border-line-strong hover:text-ink"
                    }`}
                  >
                    {preset}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Card 2: Exam Countdown + SM-2 Due Review Queue (6 cols) */}
      <div className="studio-bento flex flex-col justify-between rounded-3xl p-5 md:col-span-6">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-ink-muted">
              <CalendarClock className="h-3.5 w-3.5 text-ink" />
              {lang === "bn" ? "পরীক্ষার কাউন্টডাউন" : "Exam Countdown"}
            </span>

            {examTarget && daysLeft !== null ? (
              <div className="mt-1.5">
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="font-mono text-2xl font-bold tracking-tight tabular-nums text-ink">
                    {daysLeft > 0
                      ? `${daysLeft}d`
                      : daysLeft === 0
                        ? "Today!"
                        : `${Math.abs(daysLeft)}d ago`}
                  </span>
                  <span className="truncate text-sm font-semibold text-ink">
                    {examTarget.name}
                  </span>
                </div>
                <p className="mt-0.5 font-mono text-[11px] text-ink-muted">
                  Target: {examTarget.date}
                </p>
              </div>
            ) : (
              <div className="mt-1.5">
                <p className="text-sm font-semibold text-ink">
                  {lang === "bn"
                    ? "আপনার পরবর্তী পরীক্ষার তারিখ সেট করুন"
                    : "Set your target exam date"}
                </p>
                <p className="mt-0.5 text-[11px] text-ink-muted">
                  {lang === "bn"
                    ? "WBBSE, WBCHSE, WBCS, SSC বা IELTS কাউন্টডাউন।"
                    : "Track days remaining for WBBSE, WBCHSE, WBCS, SSC, or IELTS."}
                </p>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => (editingExam ? setEditingExam(false) : openExamEditor())}
            className="inline-flex h-8 shrink-0 items-center gap-1 rounded-xl border border-line bg-surface-inset px-2.5 text-[11px] font-semibold text-ink-body transition hover:border-line-strong hover:text-ink"
          >
            {editingExam ? (
              <>
                <X className="h-3 w-3" />
                <span>Close</span>
              </>
            ) : (
              <>
                <Pencil className="h-3 w-3" />
                <span>{examTarget ? "Edit" : "Set"}</span>
              </>
            )}
          </button>
        </div>

        {editingExam ? (
          <form
            onSubmit={handleSaveExam}
            className="mt-3.5 space-y-2.5 border-t border-line pt-3 text-xs"
          >
            <div className="flex flex-wrap gap-1">
              {EXAM_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setExamNameInput(preset)}
                  className={`rounded-md border px-2 py-0.5 text-[10.5px] font-medium transition ${
                    examNameInput === preset
                      ? "border-accent-border bg-accent-soft text-ink font-semibold"
                      : "border-line bg-surface-inset text-ink-muted hover:text-ink"
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <input
                value={examNameInput}
                onChange={(e) => setExamNameInput(e.target.value)}
                placeholder="Exam name..."
                className="rounded-xl border border-line bg-surface-inset px-3 py-1.5 text-xs text-ink outline-none focus:border-line-strong"
              />
              <input
                type="date"
                value={examDateInput}
                onChange={(e) => setExamDateInput(e.target.value)}
                className="rounded-xl border border-line bg-surface-inset px-3 py-1.5 font-mono text-xs text-ink outline-none focus:border-line-strong"
              />
            </div>
            <div className="flex items-center justify-between gap-2">
              {examTarget ? (
                <button
                  type="button"
                  onClick={() => {
                    setExamTarget(null);
                    setExamTargetState(null);
                    setEditingExam(false);
                    showToast("Exam target cleared");
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-ink-muted hover:text-rose-600 dark:hover:text-rose-400"
                >
                  <Trash2 className="h-3 w-3" />
                  <span>Remove</span>
                </button>
              ) : (
                <span />
              )}
              <button
                type="submit"
                className="studio-btn-primary h-8 rounded-lg px-3.5 text-[11px] font-semibold"
              >
                Save Target
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-xs">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-ink-muted">
              <Clock className="h-3.5 w-3.5" />
              {dueCount > 0 ? (
                <span className="font-semibold text-amber-700 dark:text-amber-300">
                  {lang === "bn"
                    ? `আজ ${dueCount}টি SM-2 রিভিউ বাকি`
                    : `${dueCount} SM-2 review${dueCount === 1 ? "" : "s"} due today`}
                </span>
              ) : (
                <span>
                  {lang === "bn"
                    ? "আজ কোনো রিভিউ বাকি নেই"
                    : "All SM-2 reviews caught up"}
                </span>
              )}
            </span>

            <Link
              href={dueCount > 0 ? "/mistakes?filter=due" : "/mistakes"}
              className="inline-flex items-center gap-1 text-xs font-semibold text-ink transition hover:opacity-80"
            >
              <span>{dueCount > 0 ? "Review Due" : "Mistake Queue"}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
