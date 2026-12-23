import { queueUserStatePatch } from "./user-sync";

export type MistakeSource = "drill" | "mock";
/** SM-2 review quality: 1 = Again, 3 = Hard, 4 = Good, 5 = Easy */
export type Sm2Quality = 1 | 3 | 4 | 5;

export interface MistakeRecord {
  questionId: string;
  lessonKey: string;
  wrongCount: number;
  /** Consecutive correct retries inside Mistake Notebook (2 clears the mistake!) */
  clearStreak: number;
  lastPickedIndex: number;
  lastMissedAt: number;
  source: MistakeSource;
  /** SM-2 spaced-repetition scheduling fields */
  easeFactor?: number;
  intervalDays?: number;
  repetitions?: number;
  dueAt?: number;
  lastReviewedAt?: number;
}

export interface MockAttemptSummary {
  id: string;
  timestamp: number;
  scopeLabel: string;
  totalQuestions: number;
  attempted: number;
  correct: number;
  wrong: number;
  skipped: number;
  negativeMark: number;
  netScore: number;
  maxScore: number;
  accuracyPct: number;
  durationSec: number;
}

const MISTAKES_KEY = "lexicon-mistakes-v1";
const MOCK_HISTORY_KEY = "lexicon-mock-history-v1";
export const MISTAKES_UPDATED_EVENT = "lexicon-mistakes-updated";
export const STREAK_TARGET = 2;
const DAY_MS = 24 * 60 * 60 * 1000;

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function emitMistakesUpdated() {
  if (isBrowser()) {
    window.dispatchEvent(new Event(MISTAKES_UPDATED_EVENT));
  }
}

export function isMistakeDue(
  record: MistakeRecord,
  nowMs: number = new Date().getTime()
): boolean {
  const dueAt = typeof record.dueAt === "number" ? record.dueAt : 0;
  return dueAt <= nowMs;
}

export function formatDueStatus(
  record: MistakeRecord,
  lang: "en" | "bn" | "both",
  nowMs: number = new Date().getTime()
): { label: string; isDue: boolean } {
  const dueAt = typeof record.dueAt === "number" ? record.dueAt : 0;
  if (dueAt <= nowMs) {
    return {
      label: lang === "bn" ? "আজ রিভিউ বাকি" : "Due now",
      isDue: true,
    };
  }
  const diffHours = Math.max(1, Math.ceil((dueAt - nowMs) / (60 * 60 * 1000)));
  if (diffHours < 24) {
    return {
      label: lang === "bn" ? `${diffHours} ঘণ্টা পর` : `In ${diffHours}h`,
      isDue: false,
    };
  }
  const diffDays = Math.max(1, Math.ceil((dueAt - nowMs) / DAY_MS));
  return {
    label: lang === "bn" ? `${diffDays} দিন পর` : `In ${diffDays}d`,
    isDue: false,
  };
}

/** Pure SuperMemo-2 (SM-2) interval calculator */
export function computeNextSm2(
  prev: MistakeRecord,
  quality: Sm2Quality,
  nowMs: number = new Date().getTime()
): {
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  dueAt: number;
  lastReviewedAt: number;
} {
  const prevEf =
    typeof prev.easeFactor === "number" && Number.isFinite(prev.easeFactor)
      ? Math.max(1.3, prev.easeFactor)
      : 2.5;
  const prevInterval = Math.max(0, Number(prev.intervalDays ?? 0));
  const prevReps = Math.max(0, Number(prev.repetitions ?? 0));

  if (quality < 3) {
    const nextEf = Math.max(1.3, +(prevEf - 0.2).toFixed(2));
    return {
      easeFactor: nextEf,
      intervalDays: 0,
      repetitions: 0,
      dueAt: nowMs,
      lastReviewedAt: nowMs,
    };
  }

  const nextEf = Math.max(
    1.3,
    +(
      prevEf +
      (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
    ).toFixed(2)
  );
  const nextReps = prevReps + 1;

  let nextInterval: number;
  if (prevReps === 0) {
    nextInterval = quality === 5 ? 3 : 1;
  } else if (prevReps === 1) {
    nextInterval = quality === 3 ? 3 : quality === 5 ? 8 : 6;
  } else {
    const modifier = quality === 3 ? 0.85 : quality === 5 ? 1.2 : 1;
    nextInterval = Math.max(1, Math.round(prevInterval * nextEf * modifier));
  }

  return {
    easeFactor: nextEf,
    intervalDays: Math.min(180, nextInterval),
    repetitions: nextReps,
    dueAt: nowMs + Math.min(180, nextInterval) * DAY_MS,
    lastReviewedAt: nowMs,
  };
}

export function getMistakeMap(): Record<string, MistakeRecord> {
  if (!isBrowser()) return {};
  try {
    const raw = localStorage.getItem(MISTAKES_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return parsed as Record<string, MistakeRecord>;
    }
  } catch {
    // ignore corrupted storage
  }
  return {};
}

export function getMistakeCount(): number {
  return Object.keys(getMistakeMap()).length;
}

export function getDueMistakesCount(nowMs?: number): number {
  const now = nowMs ?? new Date().getTime();
  return Object.values(getMistakeMap()).filter((r) => isMistakeDue(r, now))
    .length;
}

function saveMistakeMap(map: Record<string, MistakeRecord>) {
  if (!isBrowser()) return;
  try {
    localStorage.setItem(MISTAKES_KEY, JSON.stringify(map));
    queueUserStatePatch({ mistakes: map });
    emitMistakesUpdated();
  } catch {
    // ignore quota errors
  }
}

export function recordMistake(
  questionId: string,
  lessonKey: string,
  pickedIndex: number,
  source: MistakeSource
) {
  if (!isBrowser()) return;
  const now = new Date().getTime();
  const map = getMistakeMap();
  const prev = map[questionId];
  const prevEf = typeof prev?.easeFactor === "number" ? prev.easeFactor : 2.5;
  map[questionId] = {
    questionId,
    lessonKey,
    wrongCount: (prev?.wrongCount ?? 0) + 1,
    clearStreak: 0,
    lastPickedIndex: pickedIndex,
    lastMissedAt: now,
    source,
    easeFactor: prev ? Math.max(1.3, +(prevEf - 0.15).toFixed(2)) : 2.5,
    intervalDays: 0,
    repetitions: 0,
    dueAt: now,
    lastReviewedAt: prev?.lastReviewedAt,
  };
  saveMistakeMap(map);
}

/**
 * Records an SM-2 flashcard or recall review rating (1=Again, 3=Hard, 4=Good, 5=Easy).
 * Graduates the card out of the Mistake Notebook once it reaches 3+ passes with Good/Easy
 * or an interval of 14+ days.
 */
export function recordMistakeSm2Review(
  questionId: string,
  quality: Sm2Quality
): {
  cleared: boolean;
  intervalDays: number;
  dueAt: number;
  easeFactor: number;
} {
  const now = new Date().getTime();
  if (!isBrowser()) {
    return { cleared: false, intervalDays: 0, dueAt: now, easeFactor: 2.5 };
  }
  const map = getMistakeMap();
  const prev = map[questionId];
  if (!prev) {
    return { cleared: true, intervalDays: 14, dueAt: now + 14 * DAY_MS, easeFactor: 2.5 };
  }

  const sm2 = computeNextSm2(prev, quality, now);
  const nextStreak = quality >= 4 ? prev.clearStreak + 1 : quality === 3 ? prev.clearStreak : 0;

  if ((sm2.repetitions >= 3 && quality >= 4) || sm2.intervalDays >= 14) {
    delete map[questionId];
    saveMistakeMap(map);
    return {
      cleared: true,
      intervalDays: sm2.intervalDays,
      dueAt: sm2.dueAt,
      easeFactor: sm2.easeFactor,
    };
  }

  map[questionId] = {
    ...prev,
    clearStreak: nextStreak,
    easeFactor: sm2.easeFactor,
    intervalDays: sm2.intervalDays,
    repetitions: sm2.repetitions,
    dueAt: sm2.dueAt,
    lastReviewedAt: sm2.lastReviewedAt,
  };
  saveMistakeMap(map);
  return {
    cleared: false,
    intervalDays: sm2.intervalDays,
    dueAt: sm2.dueAt,
    easeFactor: sm2.easeFactor,
  };
}

/**
 * Records a successful active-recall retry inside Mistake Notebook.
 * Schedules SM-2 interval (Good = 4) and clears on 2nd consecutive pass.
 */
export function recordMistakeRetrySuccess(questionId: string): {
  cleared: boolean;
  nextStreak: number;
  intervalDays: number;
} {
  if (!isBrowser()) return { cleared: false, nextStreak: 0, intervalDays: 1 };
  const map = getMistakeMap();
  const prev = map[questionId];
  if (!prev) return { cleared: true, nextStreak: STREAK_TARGET, intervalDays: 6 };

  const sm2 = computeNextSm2(prev, 4);
  const nextStreak = prev.clearStreak + 1;
  if (nextStreak >= STREAK_TARGET) {
    delete map[questionId];
    saveMistakeMap(map);
    return { cleared: true, nextStreak, intervalDays: sm2.intervalDays };
  }

  map[questionId] = {
    ...prev,
    clearStreak: nextStreak,
    easeFactor: sm2.easeFactor,
    intervalDays: sm2.intervalDays,
    repetitions: sm2.repetitions,
    dueAt: sm2.dueAt,
    lastReviewedAt: sm2.lastReviewedAt,
  };
  saveMistakeMap(map);
  return { cleared: false, nextStreak, intervalDays: sm2.intervalDays };
}

export function removeMistake(questionId: string) {
  if (!isBrowser()) return;
  const map = getMistakeMap();
  if (!(questionId in map)) return;
  delete map[questionId];
  saveMistakeMap(map);
}

export function clearAllMistakes() {
  if (!isBrowser()) return;
  try {
    localStorage.removeItem(MISTAKES_KEY);
    queueUserStatePatch({ mistakes: {} });
    emitMistakesUpdated();
  } catch {
    // ignore
  }
}

export function getMockHistory(): MockAttemptSummary[] {
  if (!isBrowser()) return [];
  try {
    const raw = localStorage.getItem(MOCK_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as MockAttemptSummary[]) : [];
  } catch {
    return [];
  }
}

export function saveMockAttempt(attempt: MockAttemptSummary) {
  if (!isBrowser()) return;
  const prev = getMockHistory();
  const next = [attempt, ...prev].slice(0, 15);
  try {
    localStorage.setItem(MOCK_HISTORY_KEY, JSON.stringify(next));
    queueUserStatePatch({ mockHistory: next });
  } catch {
    // ignore
  }
}

export function clearMockHistory() {
  if (!isBrowser()) return;
  try {
    localStorage.removeItem(MOCK_HISTORY_KEY);
    queueUserStatePatch({ mockHistory: [] });
  } catch {
    // ignore
  }
}
