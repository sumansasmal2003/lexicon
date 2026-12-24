import type { MistakeRecord, MockAttemptSummary } from "./mistake-store";
import type { SavedVocabEntry } from "./dictionary-types";

export type UserLangMode = "en" | "both" | "bn";
export type UserThemeMode = "dark" | "light";
export type UserFontScale = "sm" | "base" | "lg";
export type SpeechAccent = "en-IN" | "en-GB" | "en-US";
export type SpeechRate = 0.75 | 1 | 1.25;

export interface SpeechPrefs {
  accent: SpeechAccent;
  rate: SpeechRate;
}

export interface ExamTarget {
  name: string;
  /** ISO date YYYY-MM-DD */
  date: string;
}

export interface ReaderLayoutState {
  leftOpen: boolean;
  rightOpen: boolean;
  fontScale: UserFontScale;
}

export interface RecentJumpRecord {
  href: string;
  titleEn: string;
  titleBn: string;
  lessonNumber: string;
  kind: "lesson" | "section" | "formula" | "term";
}

export interface WritingEvaluationRecord {
  id: string;
  slug: string;
  guideTitle: string;
  overallScore: number;
  gradeBand: string;
  cefrEstimate: string;
  wordCount: number;
  summaryEn: string;
  summaryBn: string;
  timestamp: number;
  modelUsed: string;
}

export interface LastVisitedLesson {
  stage: string;
  slug: string;
  number: string;
  titleEn: string;
  titleBn: string;
  visitedAt: number;
}

export interface DeviceUserState {
  deviceId: string;
  deviceLabel: string;
  hasSyncPin: boolean;
  lang: UserLangMode;
  theme: UserThemeMode;
  readerLayout: ReaderLayoutState;
  textbookFont: UserFontScale;
  dailyGoal: number;
  examTarget: ExamTarget | null;
  speechPrefs: SpeechPrefs;
  grammarCompleted: string[];
  writingCompleted: string[];
  textbookCompleted: string[];
  cheatsheetBookmarks: string[];
  studyActivity: Record<string, number>;
  chapterNotes: Record<string, string>;
  mistakes: Record<string, MistakeRecord>;
  mockHistory: MockAttemptSummary[];
  recentJumps: RecentJumpRecord[];
  writingDrafts: Record<string, string>;
  chapterAiChats: Record<string, unknown[]>;
  grammarAiChats: Record<string, unknown[]>;
  writingEvaluations: WritingEvaluationRecord[];
  lastVisitedLesson: LastVisitedLesson | null;
  savedVocab: SavedVocabEntry[];
  lastSeenAt?: string;
  updatedAt?: string;
}

export interface DeviceUserPatch {
  lang?: UserLangMode;
  theme?: UserThemeMode;
  readerLayout?: ReaderLayoutState;
  textbookFont?: UserFontScale;
  dailyGoal?: number;
  examTarget?: ExamTarget | null;
  speechPrefs?: SpeechPrefs;
  grammarCompleted?: string[];
  writingCompleted?: string[];
  textbookCompleted?: string[];
  cheatsheetBookmarks?: string[];
  studyActivity?: Record<string, number>;
  chapterNotes?: Record<string, string>;
  mistakes?: Record<string, MistakeRecord>;
  mockHistory?: MockAttemptSummary[];
  recentJumps?: RecentJumpRecord[];
  writingDrafts?: Record<string, string>;
  chapterAiChats?: Record<string, unknown[]>;
  grammarAiChats?: Record<string, unknown[]>;
  writingEvaluations?: WritingEvaluationRecord[];
  lastVisitedLesson?: LastVisitedLesson | null;
  savedVocab?: SavedVocabEntry[];
  /** Granular single-entry updates so editing one draft/chat doesn't resend all entries */
  writingDraftEntry?: { slug: string; text: string };
  chapterAiChatEntry?: { chapterId: string; messages: unknown[] };
  grammarAiChatEntry?: { lessonKey: string; messages: unknown[] };
}

export type DeviceSyncMode = "merge" | "replace";
export type DeviceSyncStatus = "idle" | "syncing" | "synced" | "offline";
