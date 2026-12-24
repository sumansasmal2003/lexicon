"use client";

import {
  DAILY_GOAL_KEY,
  EXAM_TARGET_KEY,
  queueUserStatePatch,
  syncFullLocalStateToCloud,
  syncResetToCloud,
} from "./user-sync";
import type { ExamTarget } from "./user-state-types";

export const STUDY_ACTIVITY_KEY = "lexicon-study-activity-v1";
export const CHAPTER_NOTES_KEY = "lexicon-chapter-notes-v1";
export const STUDY_STATS_UPDATED_EVENT = "lexicon-study-stats-updated";

export const BACKUP_KEYS = [
  "grammar-completed",
  "grammar-lang",
  "lexicon-mistakes-v1",
  "lexicon-mock-history-v1",
  "lexicon-writing-completed-v1",
  "lexicon-cheatsheet-bookmarks-v1",
  "lexicon-textbook-completed-v1",
  "lexicon-study-activity-v1",
  "lexicon-chapter-notes-v1",
  "lexicon-writing-evals-v1",
  "lexicon-last-lesson-v1",
  "lexicon-daily-goal-v1",
  "lexicon-exam-target-v1",
  "lexicon-speech-prefs-v1",
  "lexicon-saved-vocab-v1",
] as const;

export interface HeatmapCell {
  dateKey: string;
  label: string;
  count: number;
  level: 0 | 1 | 2 | 3;
  isToday: boolean;
}

export interface StorageStats {
  completedLessons: number;
  mistakesCount: number;
  mockAttempts: number;
  writingMastered: number;
  bookmarksCount: number;
  notesCount: number;
  totalActions: number;
}

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function toDateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function formatReadableDate(d: Date): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      month: "short",
      day: "numeric",
      weekday: "short",
    }).format(d);
  } catch {
    return toDateKey(d);
  }
}

export function emitStudyStatsUpdated() {
  if (isBrowser()) {
    window.dispatchEvent(new Event(STUDY_STATS_UPDATED_EVENT));
  }
}

export function getTodayActivityCount(): number {
  const map = getStudyActivityMap();
  return Math.max(0, Number(map[toDateKey(new Date())] ?? 0));
}

export function getDailyGoal(): number {
  if (!isBrowser()) return 5;
  try {
    const raw = Number(localStorage.getItem(DAILY_GOAL_KEY));
    if (Number.isFinite(raw) && raw >= 1 && raw <= 50) {
      return Math.round(raw);
    }
  } catch {
    // ignore
  }
  return 5;
}

export function setDailyGoal(goal: number) {
  if (!isBrowser()) return;
  const clamped = Math.max(1, Math.min(50, Math.round(goal)));
  try {
    localStorage.setItem(DAILY_GOAL_KEY, String(clamped));
    queueUserStatePatch({ dailyGoal: clamped });
    emitStudyStatsUpdated();
  } catch {
    // ignore
  }
}

export function getExamTarget(): ExamTarget | null {
  if (!isBrowser()) return null;
  try {
    const raw = localStorage.getItem(EXAM_TARGET_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ExamTarget>;
    if (
      parsed &&
      typeof parsed.name === "string" &&
      parsed.name.trim() &&
      typeof parsed.date === "string" &&
      /^\d{4}-\d{2}-\d{2}$/.test(parsed.date)
    ) {
      return { name: parsed.name.trim(), date: parsed.date };
    }
  } catch {
    // ignore
  }
  return null;
}

export function setExamTarget(target: ExamTarget | null) {
  if (!isBrowser()) return;
  try {
    if (!target) {
      localStorage.removeItem(EXAM_TARGET_KEY);
      queueUserStatePatch({ examTarget: null });
    } else {
      const clean: ExamTarget = {
        name: target.name.trim().slice(0, 80),
        date: target.date.trim(),
      };
      localStorage.setItem(EXAM_TARGET_KEY, JSON.stringify(clean));
      queueUserStatePatch({ examTarget: clean });
    }
    emitStudyStatsUpdated();
  } catch {
    // ignore
  }
}

export function getStudyActivityMap(): Record<string, number> {
  if (!isBrowser()) return {};
  try {
    const raw = localStorage.getItem(STUDY_ACTIVITY_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return parsed as Record<string, number>;
    }
  } catch {
    // ignore corrupted storage
  }
  return {};
}

export function recordStudyActivity(amount = 1) {
  if (!isBrowser() || amount <= 0) return;
  try {
    const map = getStudyActivityMap();
    const key = toDateKey(new Date());
    map[key] = (map[key] ?? 0) + amount;
    localStorage.setItem(STUDY_ACTIVITY_KEY, JSON.stringify(map));
    queueUserStatePatch({ studyActivity: map });
    emitStudyStatsUpdated();
  } catch {
    // ignore quota errors
  }
}

export function getHeatmapCells(weeks = 12): HeatmapCell[] {
  const map = getStudyActivityMap();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayKey = toDateKey(today);
  const totalDays = weeks * 7;
  const cells: HeatmapCell[] = [];

  // Align grid so the final column ends on today (or current week)
  const start = new Date(today);
  start.setDate(today.getDate() - (totalDays - 1));

  for (let i = 0; i < totalDays; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const key = toDateKey(d);
    const count = Math.max(0, Number(map[key] ?? 0));
    const level: 0 | 1 | 2 | 3 =
      count === 0 ? 0 : count <= 1 ? 1 : count <= 3 ? 2 : 3;

    cells.push({
      dateKey: key,
      label: formatReadableDate(d),
      count,
      level,
      isToday: key === todayKey,
    });
  }
  return cells;
}

export function getCurrentStreak(): number {
  const map = getStudyActivityMap();
  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);

  // Allow today to still be in progress if yesterday had activity
  if ((map[toDateKey(cursor)] ?? 0) === 0) {
    cursor.setDate(cursor.getDate() - 1);
  }

  let streak = 0;
  while ((map[toDateKey(cursor)] ?? 0) > 0) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
    if (streak > 3650) break;
  }
  return streak;
}

export function getLongestStreak(): number {
  const map = getStudyActivityMap();
  const activeDates = Object.keys(map)
    .filter((k) => (map[k] ?? 0) > 0)
    .sort();
  if (activeDates.length === 0) return 0;

  let best = 1;
  let run = 1;
  for (let i = 1; i < activeDates.length; i++) {
    const prev = new Date(`${activeDates[i - 1]}T00:00:00`);
    const curr = new Date(`${activeDates[i]}T00:00:00`);
    const diffDays = Math.round(
      (curr.getTime() - prev.getTime()) / (24 * 60 * 60 * 1000)
    );
    if (diffDays === 1) {
      run += 1;
      if (run > best) best = run;
    } else if (diffDays > 1) {
      run = 1;
    }
  }
  return best;
}

export function getAllChapterNotes(): Record<string, string> {
  if (!isBrowser()) return {};
  try {
    const raw = localStorage.getItem(CHAPTER_NOTES_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return parsed as Record<string, string>;
    }
  } catch {
    // ignore
  }
  return {};
}

export function getChapterNote(lessonKey: string): string {
  return getAllChapterNotes()[lessonKey] ?? "";
}

export function saveChapterNote(lessonKey: string, text: string) {
  if (!isBrowser()) return;
  try {
    const map = getAllChapterNotes();
    if (text.trim().length === 0) {
      delete map[lessonKey];
    } else {
      map[lessonKey] = text;
    }
    localStorage.setItem(CHAPTER_NOTES_KEY, JSON.stringify(map));
    queueUserStatePatch({ chapterNotes: map });
    emitStudyStatsUpdated();
  } catch {
    // ignore quota errors
  }
}

export function appendToChapterNote(lessonKey: string, snippet: string) {
  const existing = getChapterNote(lessonKey).trim();
  const clean = snippet.trim();
  if (!clean) return;
  const formatted = `> "${clean}"`;
  const next = existing ? `${existing}\n\n${formatted}` : formatted;
  saveChapterNote(lessonKey, next);
}

export function getStorageStats(): StorageStats {
  if (!isBrowser()) {
    return {
      completedLessons: 0,
      mistakesCount: 0,
      mockAttempts: 0,
      writingMastered: 0,
      bookmarksCount: 0,
      notesCount: 0,
      totalActions: 0,
    };
  }
  const safeArrayLen = (key: string) => {
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(parsed) ? parsed.length : 0;
    } catch {
      return 0;
    }
  };
  const safeObjectLen = (key: string) => {
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || "{}");
      return parsed && typeof parsed === "object" && !Array.isArray(parsed)
        ? Object.keys(parsed).length
        : 0;
    } catch {
      return 0;
    }
  };
  const activityMap = getStudyActivityMap();
  const totalActions = Object.values(activityMap).reduce(
    (sum, n) => sum + Math.max(0, Number(n) || 0),
    0
  );

  return {
    completedLessons: safeArrayLen("grammar-completed"),
    mistakesCount: safeObjectLen("lexicon-mistakes-v1"),
    mockAttempts: safeArrayLen("lexicon-mock-history-v1"),
    writingMastered: safeArrayLen("lexicon-writing-completed-v1"),
    bookmarksCount: safeArrayLen("lexicon-cheatsheet-bookmarks-v1"),
    notesCount: safeObjectLen(CHAPTER_NOTES_KEY),
    totalActions,
  };
}

export function exportAllProgressJSON(): string {
  const payload: Record<string, unknown> = {
    app: "Lexicon Grammar Mastery",
    version: 1,
    exportedAt: new Date().toISOString(),
    data: {} as Record<string, string>,
  };
  if (isBrowser()) {
    const data: Record<string, string> = {};
    for (const key of BACKUP_KEYS) {
      const val = localStorage.getItem(key);
      if (val !== null) data[key] = val;
    }
    payload.data = data;
  }
  return JSON.stringify(payload, null, 2);
}

export function importAllProgressJSON(raw: string): {
  ok: boolean;
  restoredKeys: number;
  error?: string;
} {
  if (!isBrowser()) return { ok: false, restoredKeys: 0, error: "Client only" };
  try {
    const parsed = JSON.parse(raw);
    const data =
      parsed && typeof parsed === "object" && parsed.data && typeof parsed.data === "object"
        ? (parsed.data as Record<string, unknown>)
        : null;
    if (!data) {
      return {
        ok: false,
        restoredKeys: 0,
        error: "Invalid backup format (missing data payload).",
      };
    }

    const allowed = new Set<string>(BACKUP_KEYS);
    let restoredKeys = 0;
    for (const [k, v] of Object.entries(data)) {
      if (allowed.has(k) && typeof v === "string") {
        localStorage.setItem(k, v);
        restoredKeys += 1;
      }
    }
    if (restoredKeys === 0) {
      return {
        ok: false,
        restoredKeys: 0,
        error: "No recognized Lexicon keys found in this file.",
      };
    }

    window.dispatchEvent(new Event("grammar-progress-updated"));
    window.dispatchEvent(new Event("lexicon-mistakes-updated"));
    window.dispatchEvent(new Event("lexicon-writing-progress-updated"));
    emitStudyStatsUpdated();
    void syncFullLocalStateToCloud("replace");
    return { ok: true, restoredKeys };
  } catch {
    return { ok: false, restoredKeys: 0, error: "Could not parse JSON file." };
  }
}

export function resetAllProgress() {
  if (!isBrowser()) return;
  try {
    for (const key of BACKUP_KEYS) {
      if (key === "grammar-lang") continue;
      localStorage.removeItem(key);
    }
    // Clear dynamic writing drafts & textbook AI chats locally too
    const dynamicKeys: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (
        k &&
        (k.startsWith("lexicon-writing-draft:") ||
          k.startsWith("lexicon-chapter-ai-v1:") ||
          k.startsWith("lexicon-grammar-ai-v1:"))
      ) {
        dynamicKeys.push(k);
      }
    }
    for (const k of dynamicKeys) localStorage.removeItem(k);
    localStorage.removeItem("lexicon-recent-jumps-v1");

    window.dispatchEvent(new Event("grammar-progress-updated"));
    window.dispatchEvent(new Event("lexicon-mistakes-updated"));
    window.dispatchEvent(new Event("lexicon-writing-progress-updated"));
    emitStudyStatsUpdated();
    void syncResetToCloud();
  } catch {
    // ignore
  }
}
