import { queueUserStatePatch } from "./user-sync";

export type MistakeSource = "drill" | "mock";

export interface MistakeRecord {
  questionId: string;
  lessonKey: string;
  wrongCount: number;
  /** Consecutive correct retries inside Mistake Notebook (2 clears the mistake!) */
  clearStreak: number;
  lastPickedIndex: number;
  lastMissedAt: number;
  source: MistakeSource;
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

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function emitMistakesUpdated() {
  if (isBrowser()) {
    window.dispatchEvent(new Event(MISTAKES_UPDATED_EVENT));
  }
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
  const map = getMistakeMap();
  const prev = map[questionId];
  map[questionId] = {
    questionId,
    lessonKey,
    wrongCount: (prev?.wrongCount ?? 0) + 1,
    clearStreak: 0,
    lastPickedIndex: pickedIndex,
    lastMissedAt: Date.now(),
    source,
  };
  saveMistakeMap(map);
}

/**
 * Records a successful active-recall retry inside Mistake Notebook.
 * Returns { cleared: boolean, nextStreak: number }.
 */
export function recordMistakeRetrySuccess(questionId: string): {
  cleared: boolean;
  nextStreak: number;
} {
  if (!isBrowser()) return { cleared: false, nextStreak: 0 };
  const map = getMistakeMap();
  const prev = map[questionId];
  if (!prev) return { cleared: true, nextStreak: STREAK_TARGET };

  const nextStreak = prev.clearStreak + 1;
  if (nextStreak >= STREAK_TARGET) {
    delete map[questionId];
    saveMistakeMap(map);
    return { cleared: true, nextStreak };
  }

  map[questionId] = {
    ...prev,
    clearStreak: nextStreak,
  };
  saveMistakeMap(map);
  return { cleared: false, nextStreak };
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
