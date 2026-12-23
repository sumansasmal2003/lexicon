import type { MistakeRecord, MockAttemptSummary } from "./mistake-store";

export type UserLangMode = "en" | "both" | "bn";
export type UserThemeMode = "dark" | "light";
export type UserFontScale = "sm" | "base" | "lg";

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

export interface DeviceUserState {
  deviceId: string;
  deviceLabel: string;
  lang: UserLangMode;
  theme: UserThemeMode;
  readerLayout: ReaderLayoutState;
  textbookFont: UserFontScale;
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
  lastSeenAt?: string;
  updatedAt?: string;
}

export interface DeviceUserPatch {
  lang?: UserLangMode;
  theme?: UserThemeMode;
  readerLayout?: ReaderLayoutState;
  textbookFont?: UserFontScale;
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
  /** Granular single-entry updates so editing one draft/chat doesn't resend all entries */
  writingDraftEntry?: { slug: string; text: string };
  chapterAiChatEntry?: { chapterId: string; messages: unknown[] };
}

export type DeviceSyncMode = "merge" | "replace";
export type DeviceSyncStatus = "idle" | "syncing" | "synced" | "offline";
