import crypto from "crypto";
import { connectDB, isMongoConfigured } from "./mongodb";
import DeviceUser from "@/models/DeviceUser";
import type { MistakeRecord, MockAttemptSummary } from "./mistake-store";
import type { DictionaryCefr, SavedVocabEntry } from "./dictionary-types";
import type {
  DeviceSyncMode,
  DeviceUserPatch,
  DeviceUserState,
  ExamTarget,
  LastVisitedLesson,
  ReaderLayoutState,
  RecentJumpRecord,
  SpeechAccent,
  SpeechPrefs,
  SpeechRate,
  UserFontScale,
  UserLangMode,
  UserThemeMode,
  WritingEvaluationRecord,
} from "./user-state-types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type RawDoc = Record<string, any>;

const DEVICE_ID_RE = /^[a-zA-Z0-9_-]{8,64}$/;
const SYNC_PIN_RE = /^\d{4,6}$/;
const VALID_LANGS = new Set<UserLangMode>(["en", "both", "bn"]);
const VALID_THEMES = new Set<UserThemeMode>(["dark", "light"]);
const VALID_FONTS = new Set<UserFontScale>(["sm", "base", "lg"]);
const VALID_ACCENTS = new Set<SpeechAccent>(["en-IN", "en-GB", "en-US"]);
const VALID_RATES = new Set<SpeechRate>([0.75, 1, 1.25]);
const VALID_VOCAB_CEFR = new Set<DictionaryCefr>(["A1", "A2", "B1", "B2", "C1", "C2"]);
const VALID_JUMP_KINDS = new Set<RecentJumpRecord["kind"]>([
  "lesson",
  "section",
  "formula",
  "term",
]);

export function isValidDeviceId(raw: string): boolean {
  return DEVICE_ID_RE.test(raw.trim());
}

export function isValidSyncPin(pin: string): boolean {
  return SYNC_PIN_RE.test(pin.trim());
}

export function hashSyncPin(pin: string, customSalt?: string): string {
  const salt = customSalt ?? crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(pin.trim(), salt, 32).toString("hex");
  return `v1:${salt}:${derived}`;
}

export function verifySyncPin(
  pin: string | undefined | null,
  storedHash: string | undefined | null
): boolean {
  if (!storedHash || !storedHash.trim()) return true;
  if (!pin || !pin.trim()) return false;
  const parts = storedHash.split(":");
  if (parts.length !== 3 || parts[0] !== "v1") return false;
  const [, salt, expectedHex] = parts;
  if (!salt || !expectedHex) return false;
  try {
    const actual = crypto.scryptSync(pin.trim(), salt, 32);
    const expected = Buffer.from(expectedHex, "hex");
    if (actual.length !== expected.length) return false;
    return crypto.timingSafeEqual(actual, expected);
  } catch {
    return false;
  }
}

function cleanStringArray(val: unknown, maxLen: number): string[] {
  if (!Array.isArray(val)) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of val) {
    if (typeof item !== "string") continue;
    const s = item.trim();
    if (!s || s.length > 180 || seen.has(s)) continue;
    seen.add(s);
    out.push(s);
    if (out.length >= maxLen) break;
  }
  return out;
}

function cleanStudyActivity(val: unknown): Record<string, number> {
  if (!val || typeof val !== "object" || Array.isArray(val)) return {};
  const out: Record<string, number> = {};
  const entries = Object.entries(val as Record<string, unknown>).slice(0, 730);
  for (const [k, v] of entries) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(k)) continue;
    const n = Math.max(0, Math.min(500, Math.floor(Number(v) || 0)));
    if (n > 0) out[k] = n;
  }
  return out;
}

function cleanStringRecord(
  val: unknown,
  maxEntries: number,
  maxChars: number
): Record<string, string> {
  if (!val || typeof val !== "object" || Array.isArray(val)) return {};
  const out: Record<string, string> = {};
  const entries = Object.entries(val as Record<string, unknown>).slice(
    0,
    maxEntries
  );
  for (const [k, v] of entries) {
    const key = k.trim();
    if (!key || key.length > 160 || typeof v !== "string") continue;
    if (v.trim().length === 0) continue;
    out[key] = v.slice(0, maxChars);
  }
  return out;
}

function cleanMistakes(val: unknown): Record<string, MistakeRecord> {
  if (!val || typeof val !== "object" || Array.isArray(val)) return {};
  const out: Record<string, MistakeRecord> = {};
  const entries = Object.entries(val as Record<string, unknown>).slice(0, 800);
  for (const [k, raw] of entries) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) continue;
    const r = raw as RawDoc;
    const qId = String(r.questionId ?? k).trim();
    const lessonKey = String(r.lessonKey ?? "").trim();
    if (!qId || !lessonKey) continue;
    const ef = Number(r.easeFactor);
    const interval = Number(r.intervalDays);
    const reps = Number(r.repetitions);
    const due = Number(r.dueAt);
    const lastRev = Number(r.lastReviewedAt);
    out[qId] = {
      questionId: qId,
      lessonKey,
      wrongCount: Math.max(1, Math.min(999, Math.floor(Number(r.wrongCount) || 1))),
      clearStreak: Math.max(0, Math.min(10, Math.floor(Number(r.clearStreak) || 0))),
      lastPickedIndex: Math.max(0, Math.min(10, Math.floor(Number(r.lastPickedIndex) || 0))),
      lastMissedAt: Number.isFinite(Number(r.lastMissedAt))
        ? Number(r.lastMissedAt)
        : Date.now(),
      source: r.source === "mock" ? "mock" : "drill",
      ...(Number.isFinite(ef)
        ? { easeFactor: Math.max(1.3, Math.min(3.5, +ef.toFixed(2))) }
        : {}),
      ...(Number.isFinite(interval)
        ? { intervalDays: Math.max(0, Math.min(365, Math.floor(interval))) }
        : {}),
      ...(Number.isFinite(reps)
        ? { repetitions: Math.max(0, Math.min(100, Math.floor(reps))) }
        : {}),
      ...(Number.isFinite(due) && due > 0 ? { dueAt: due } : {}),
      ...(Number.isFinite(lastRev) && lastRev > 0 ? { lastReviewedAt: lastRev } : {}),
    };
  }
  return out;
}

function cleanMockHistory(val: unknown): MockAttemptSummary[] {
  if (!Array.isArray(val)) return [];
  const out: MockAttemptSummary[] = [];
  const seen = new Set<string>();
  for (const raw of val) {
    if (!raw || typeof raw !== "object") continue;
    const r = raw as RawDoc;
    const id = String(r.id ?? "").trim();
    if (!id || seen.has(id)) continue;
    seen.add(id);
    out.push({
      id,
      timestamp: Number.isFinite(Number(r.timestamp)) ? Number(r.timestamp) : Date.now(),
      scopeLabel: String(r.scopeLabel ?? "Mock Test").slice(0, 120),
      totalQuestions: Math.max(0, Math.floor(Number(r.totalQuestions) || 0)),
      attempted: Math.max(0, Math.floor(Number(r.attempted) || 0)),
      correct: Math.max(0, Math.floor(Number(r.correct) || 0)),
      wrong: Math.max(0, Math.floor(Number(r.wrong) || 0)),
      skipped: Math.max(0, Math.floor(Number(r.skipped) || 0)),
      negativeMark: Number.isFinite(Number(r.negativeMark)) ? Number(r.negativeMark) : 0,
      netScore: Number.isFinite(Number(r.netScore)) ? Number(r.netScore) : 0,
      maxScore: Math.max(0, Math.floor(Number(r.maxScore) || 0)),
      accuracyPct: Math.max(0, Math.min(100, Math.round(Number(r.accuracyPct) || 0))),
      durationSec: Math.max(0, Math.floor(Number(r.durationSec) || 0)),
    });
    if (out.length >= 20) break;
  }
  return out;
}

function cleanRecentJumps(val: unknown): RecentJumpRecord[] {
  if (!Array.isArray(val)) return [];
  const out: RecentJumpRecord[] = [];
  const seen = new Set<string>();
  for (const raw of val) {
    if (!raw || typeof raw !== "object") continue;
    const r = raw as RawDoc;
    const href = String(r.href ?? "").trim();
    if (!href || !href.startsWith("/") || seen.has(href)) continue;
    seen.add(href);
    const kind = VALID_JUMP_KINDS.has(r.kind)
      ? (r.kind as RecentJumpRecord["kind"])
      : "lesson";
    out.push({
      href: href.slice(0, 220),
      titleEn: String(r.titleEn ?? "").slice(0, 180),
      titleBn: String(r.titleBn ?? "").slice(0, 180),
      lessonNumber: String(r.lessonNumber ?? "").slice(0, 12),
      kind,
    });
    if (out.length >= 8) break;
  }
  return out;
}

function cleanAiChatMap(
  val: unknown,
  maxKeys = 60,
  maxKeyLen = 120
): Record<string, unknown[]> {
  if (!val || typeof val !== "object" || Array.isArray(val)) return {};
  const out: Record<string, unknown[]> = {};
  const entries = Object.entries(val as Record<string, unknown>).slice(0, maxKeys);
  for (const [k, v] of entries) {
    const key = k.trim();
    if (!key || key.length > maxKeyLen || !Array.isArray(v) || v.length === 0) continue;
    out[key] = v.slice(-24);
  }
  return out;
}

function cleanWritingEvaluations(val: unknown): WritingEvaluationRecord[] {
  if (!Array.isArray(val)) return [];
  const out: WritingEvaluationRecord[] = [];
  const seen = new Set<string>();
  for (const raw of val) {
    if (!raw || typeof raw !== "object") continue;
    const r = raw as RawDoc;
    const id = String(r.id ?? "").trim();
    const slug = String(r.slug ?? "").trim();
    if (!id || !slug || seen.has(id)) continue;
    seen.add(id);
    out.push({
      id: id.slice(0, 80),
      slug: slug.slice(0, 100),
      guideTitle: String(r.guideTitle ?? slug).slice(0, 140),
      overallScore: Math.max(0, Math.min(100, Math.round(Number(r.overallScore) || 0))),
      gradeBand: String(r.gradeBand ?? "B").slice(0, 12),
      cefrEstimate: String(r.cefrEstimate ?? "B1").slice(0, 16),
      wordCount: Math.max(0, Math.min(20000, Math.floor(Number(r.wordCount) || 0))),
      summaryEn: String(r.summaryEn ?? "").slice(0, 400),
      summaryBn: String(r.summaryBn ?? "").slice(0, 400),
      timestamp: Number.isFinite(Number(r.timestamp)) ? Number(r.timestamp) : Date.now(),
      modelUsed: String(r.modelUsed ?? "gemini").slice(0, 60),
    });
    if (out.length >= 30) break;
  }
  return out;
}

function cleanSavedVocab(val: unknown): SavedVocabEntry[] {
  if (!Array.isArray(val)) return [];
  const out: SavedVocabEntry[] = [];
  const seen = new Set<string>();
  for (const raw of val) {
    if (!raw || typeof raw !== "object") continue;
    const r = raw as RawDoc;
    const word = String(r.word ?? "").trim().slice(0, 80);
    if (!word) continue;
    const key = word.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    const ef = Number(r.easeFactor);
    const interval = Number(r.intervalDays);
    const reps = Number(r.repetitions);
    const due = Number(r.dueAt);
    const lastRev = Number(r.lastReviewedAt);
    out.push({
      word,
      phonetic: String(r.phonetic ?? "").slice(0, 80),
      partOfSpeech: String(r.partOfSpeech ?? "word").slice(0, 40),
      meaningEn: String(r.meaningEn ?? "").slice(0, 400),
      meaningBn: String(r.meaningBn ?? "").slice(0, 400),
      ...(r.exampleEn ? { exampleEn: String(r.exampleEn).slice(0, 300) } : {}),
      ...(VALID_VOCAB_CEFR.has(r.cefr) ? { cefr: r.cefr as DictionaryCefr } : {}),
      savedAt: Number.isFinite(Number(r.savedAt)) ? Number(r.savedAt) : Date.now(),
      ...(Number.isFinite(ef) ? { easeFactor: Math.max(1.3, Math.min(3.5, +ef.toFixed(2))) } : {}),
      ...(Number.isFinite(interval) ? { intervalDays: Math.max(0, Math.min(365, Math.floor(interval))) } : {}),
      ...(Number.isFinite(reps) ? { repetitions: Math.max(0, Math.min(100, Math.floor(reps))) } : {}),
      ...(Number.isFinite(due) && due > 0 ? { dueAt: due } : {}),
      ...(Number.isFinite(lastRev) && lastRev > 0 ? { lastReviewedAt: lastRev } : {}),
    });
    if (out.length >= 500) break;
  }
  return out;
}

function cleanLastVisitedLesson(val: unknown): LastVisitedLesson | null {
  if (!val || typeof val !== "object" || Array.isArray(val)) return null;
  const r = val as RawDoc;
  const stage = String(r.stage ?? "").trim();
  const slug = String(r.slug ?? "").trim();
  if (!stage || !slug || stage.length > 40 || slug.length > 100) return null;
  return {
    stage,
    slug,
    number: String(r.number ?? "").slice(0, 10),
    titleEn: String(r.titleEn ?? slug).slice(0, 180),
    titleBn: String(r.titleBn ?? "").slice(0, 180),
    visitedAt: Number.isFinite(Number(r.visitedAt)) ? Number(r.visitedAt) : Date.now(),
  };
}

function cleanDailyGoal(val: unknown, fallback = 5): number {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(1, Math.min(50, Math.round(n)));
}

function cleanExamTarget(val: unknown): ExamTarget | null {
  if (!val || typeof val !== "object" || Array.isArray(val)) return null;
  const r = val as RawDoc;
  const name = String(r.name ?? "").trim().slice(0, 80);
  const date = String(r.date ?? "").trim();
  if (!name || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  return { name, date };
}

function cleanSpeechPrefs(val: unknown, fallback: SpeechPrefs): SpeechPrefs {
  if (!val || typeof val !== "object" || Array.isArray(val)) return fallback;
  const r = val as RawDoc;
  const rateNum = Number(r.rate) as SpeechRate;
  return {
    accent: VALID_ACCENTS.has(r.accent)
      ? (r.accent as SpeechAccent)
      : fallback.accent,
    rate: VALID_RATES.has(rateNum) ? rateNum : fallback.rate,
  };
}

function cleanReaderLayout(
  val: unknown,
  fallback: ReaderLayoutState
): ReaderLayoutState {
  if (!val || typeof val !== "object" || Array.isArray(val)) return fallback;
  const r = val as RawDoc;
  return {
    leftOpen: typeof r.leftOpen === "boolean" ? r.leftOpen : fallback.leftOpen,
    rightOpen:
      typeof r.rightOpen === "boolean" ? r.rightOpen : fallback.rightOpen,
    fontScale: VALID_FONTS.has(r.fontScale)
      ? (r.fontScale as UserFontScale)
      : fallback.fontScale,
  };
}

function serializeDeviceUser(doc: RawDoc): DeviceUserState {
  const defaultLayout: ReaderLayoutState = {
    leftOpen: true,
    rightOpen: true,
    fontScale: "base",
  };

  return {
    deviceId: String(doc.deviceId),
    deviceLabel: String(doc.deviceLabel ?? "Unknown Device"),
    hasSyncPin: Boolean(typeof doc.syncPinHash === "string" && doc.syncPinHash.trim()),
    lang: VALID_LANGS.has(doc.lang) ? (doc.lang as UserLangMode) : "both",
    theme: VALID_THEMES.has(doc.theme) ? (doc.theme as UserThemeMode) : "dark",
    readerLayout: cleanReaderLayout(doc.readerLayout, defaultLayout),
    textbookFont: VALID_FONTS.has(doc.textbookFont)
      ? (doc.textbookFont as UserFontScale)
      : "base",
    dailyGoal: cleanDailyGoal(doc.dailyGoal, 5),
    examTarget: cleanExamTarget(doc.examTarget),
    speechPrefs: cleanSpeechPrefs(doc.speechPrefs, {
      accent: "en-IN",
      rate: 1,
    }),
    grammarCompleted: cleanStringArray(doc.grammarCompleted, 200),
    writingCompleted: cleanStringArray(doc.writingCompleted, 100),
    textbookCompleted: cleanStringArray(doc.textbookCompleted, 500),
    cheatsheetBookmarks: cleanStringArray(doc.cheatsheetBookmarks, 600),
    studyActivity: cleanStudyActivity(doc.studyActivity),
    chapterNotes: cleanStringRecord(doc.chapterNotes, 120, 20_000),
    mistakes: cleanMistakes(doc.mistakes),
    mockHistory: cleanMockHistory(doc.mockHistory),
    recentJumps: cleanRecentJumps(doc.recentJumps),
    writingDrafts: cleanStringRecord(doc.writingDrafts, 50, 25_000),
    chapterAiChats: cleanAiChatMap(doc.chapterAiChats, 40, 80),
    grammarAiChats: cleanAiChatMap(doc.grammarAiChats, 60, 120),
    writingEvaluations: cleanWritingEvaluations(doc.writingEvaluations),
    lastVisitedLesson: cleanLastVisitedLesson(doc.lastVisitedLesson),
    savedVocab: cleanSavedVocab(doc.savedVocab),
    lastSeenAt: doc.lastSeenAt
      ? new Date(doc.lastSeenAt).toISOString()
      : undefined,
    updatedAt: doc.updatedAt
      ? new Date(doc.updatedAt).toISOString()
      : undefined,
  };
}

function unionStrings(a: string[], b: string[], maxLen: number): string[] {
  const seen = new Set<string>(a);
  const out = [...a];
  for (const item of b) {
    if (!seen.has(item)) {
      seen.add(item);
      out.push(item);
      if (out.length >= maxLen) break;
    }
  }
  return out;
}

export async function getOrCreateDeviceUser(
  deviceId: string,
  deviceLabel?: string,
  suppliedPin?: string
): Promise<{
  ok: boolean;
  connected: boolean;
  isNew: boolean;
  pinRequired?: boolean;
  state?: DeviceUserState;
  error?: string;
}> {
  if (!isMongoConfigured()) {
    return {
      ok: false,
      connected: false,
      isNew: false,
      error: "MONGODB_URI is not configured.",
    };
  }

  try {
    await connectDB();
    const safeLabel = (deviceLabel || "").trim().slice(0, 80);
    const existing = (await DeviceUser.findOne({ deviceId }).lean()) as RawDoc | null;

    if (existing) {
      if (
        existing.syncPinHash &&
        !verifySyncPin(suppliedPin, String(existing.syncPinHash))
      ) {
        return {
          ok: false,
          connected: true,
          isNew: false,
          pinRequired: true,
          error: "This Device ID is protected by a Sync PIN.",
        };
      }
      const updates: RawDoc = { lastSeenAt: new Date() };
      if (safeLabel && safeLabel !== existing.deviceLabel) {
        updates.deviceLabel = safeLabel;
      }
      await DeviceUser.updateOne({ deviceId }, { $set: updates });
      return {
        ok: true,
        connected: true,
        isNew: false,
        state: serializeDeviceUser({ ...existing, ...updates }),
      };
    }

    const created = await DeviceUser.findOneAndUpdate(
      { deviceId },
      {
        $setOnInsert: {
          deviceId,
          deviceLabel: safeLabel || "Web Browser",
          lastSeenAt: new Date(),
        },
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    ).lean();

    return {
      ok: true,
      connected: true,
      isNew: true,
      state: serializeDeviceUser(created as RawDoc),
    };
  } catch (err) {
    console.error("[DeviceUser GET Error]", err);
    return {
      ok: false,
      connected: false,
      isNew: false,
      error: err instanceof Error ? err.message : "Failed to load user state.",
    };
  }
}

export async function updateDeviceUserState(
  deviceId: string,
  patch: DeviceUserPatch,
  mode: DeviceSyncMode = "replace",
  deviceLabel?: string,
  suppliedPin?: string
): Promise<{
  ok: boolean;
  connected: boolean;
  pinRequired?: boolean;
  state?: DeviceUserState;
  error?: string;
}> {
  if (!isMongoConfigured()) {
    return {
      ok: false,
      connected: false,
      error: "MONGODB_URI is not configured.",
    };
  }

  try {
    await connectDB();
    const loaded = await getOrCreateDeviceUser(
      deviceId,
      deviceLabel,
      suppliedPin
    );
    if (!loaded.ok || !loaded.state) {
      return {
        ok: false,
        connected: loaded.connected,
        pinRequired: loaded.pinRequired,
        error: loaded.error ?? "Could not initialize device user.",
      };
    }

    const cur = loaded.state;
    const setPayload: RawDoc = {
      lastSeenAt: new Date(),
    };
    const safeLabel = (deviceLabel || "").trim().slice(0, 80);
    if (safeLabel) setPayload.deviceLabel = safeLabel;

    if (patch.lang && VALID_LANGS.has(patch.lang)) {
      setPayload.lang = patch.lang;
    }
    if (patch.theme && VALID_THEMES.has(patch.theme)) {
      setPayload.theme = patch.theme;
    }
    if (patch.readerLayout) {
      setPayload.readerLayout = cleanReaderLayout(
        patch.readerLayout,
        cur.readerLayout
      );
    }
    if (patch.textbookFont && VALID_FONTS.has(patch.textbookFont)) {
      setPayload.textbookFont = patch.textbookFont;
    }
    if (patch.dailyGoal !== undefined) {
      setPayload.dailyGoal = cleanDailyGoal(patch.dailyGoal, cur.dailyGoal);
    }
    if (patch.examTarget !== undefined) {
      const cleanedTarget = cleanExamTarget(patch.examTarget);
      if (mode === "merge") {
        if (cleanedTarget && !cur.examTarget) {
          setPayload.examTarget = cleanedTarget;
        }
      } else {
        setPayload.examTarget = cleanedTarget;
      }
    }
    if (patch.speechPrefs !== undefined) {
      setPayload.speechPrefs = cleanSpeechPrefs(
        patch.speechPrefs,
        cur.speechPrefs
      );
    }

    if (patch.grammarCompleted !== undefined) {
      const cleaned = cleanStringArray(patch.grammarCompleted, 200);
      setPayload.grammarCompleted =
        mode === "merge"
          ? unionStrings(cur.grammarCompleted, cleaned, 200)
          : cleaned;
    }

    if (patch.writingCompleted !== undefined) {
      const cleaned = cleanStringArray(patch.writingCompleted, 100);
      setPayload.writingCompleted =
        mode === "merge"
          ? unionStrings(cur.writingCompleted, cleaned, 100)
          : cleaned;
    }

    if (patch.textbookCompleted !== undefined) {
      const cleaned = cleanStringArray(patch.textbookCompleted, 500);
      setPayload.textbookCompleted =
        mode === "merge"
          ? unionStrings(cur.textbookCompleted, cleaned, 500)
          : cleaned;
    }

    if (patch.cheatsheetBookmarks !== undefined) {
      const cleaned = cleanStringArray(patch.cheatsheetBookmarks, 600);
      setPayload.cheatsheetBookmarks =
        mode === "merge"
          ? unionStrings(cur.cheatsheetBookmarks, cleaned, 600)
          : cleaned;
    }

    if (patch.studyActivity !== undefined) {
      const incoming = cleanStudyActivity(patch.studyActivity);
      if (mode === "merge") {
        const merged = { ...cur.studyActivity };
        for (const [dateKey, cnt] of Object.entries(incoming)) {
          merged[dateKey] = Math.max(merged[dateKey] ?? 0, cnt);
        }
        setPayload.studyActivity = merged;
      } else {
        setPayload.studyActivity = incoming;
      }
    }

    if (patch.chapterNotes !== undefined) {
      const incoming = cleanStringRecord(patch.chapterNotes, 120, 20_000);
      if (mode === "merge") {
        setPayload.chapterNotes = { ...incoming, ...cur.chapterNotes };
      } else {
        setPayload.chapterNotes = incoming;
      }
    }

    if (patch.mistakes !== undefined) {
      const incoming = cleanMistakes(patch.mistakes);
      if (mode === "merge") {
        const merged = { ...cur.mistakes };
        for (const [qId, rec] of Object.entries(incoming)) {
          const prev = merged[qId];
          const prevTs = Math.max(prev?.lastMissedAt ?? 0, prev?.lastReviewedAt ?? 0);
          const recTs = Math.max(rec.lastMissedAt, rec.lastReviewedAt ?? 0);
          if (!prev || recTs > prevTs) {
            merged[qId] = rec;
          }
        }
        setPayload.mistakes = merged;
      } else {
        setPayload.mistakes = incoming;
      }
    }

    if (patch.mockHistory !== undefined) {
      const incoming = cleanMockHistory(patch.mockHistory);
      if (mode === "merge") {
        const byId = new Map<string, MockAttemptSummary>();
        for (const item of [...cur.mockHistory, ...incoming]) {
          byId.set(item.id, item);
        }
        setPayload.mockHistory = Array.from(byId.values())
          .sort((a, b) => b.timestamp - a.timestamp)
          .slice(0, 15);
      } else {
        setPayload.mockHistory = incoming.slice(0, 15);
      }
    }

    if (patch.recentJumps !== undefined) {
      const incoming = cleanRecentJumps(patch.recentJumps);
      if (mode === "merge") {
        const seen = new Set<string>();
        const merged: RecentJumpRecord[] = [];
        for (const item of [...cur.recentJumps, ...incoming]) {
          if (seen.has(item.href)) continue;
          seen.add(item.href);
          merged.push(item);
          if (merged.length >= 5) break;
        }
        setPayload.recentJumps = merged;
      } else {
        setPayload.recentJumps = incoming.slice(0, 5);
      }
    }

    if (patch.writingDrafts !== undefined) {
      const incoming = cleanStringRecord(patch.writingDrafts, 50, 25_000);
      if (mode === "merge") {
        setPayload.writingDrafts = { ...incoming, ...cur.writingDrafts };
      } else {
        setPayload.writingDrafts = incoming;
      }
    }

    if (patch.writingDraftEntry) {
      const slug = String(patch.writingDraftEntry.slug ?? "").trim().slice(0, 100);
      const text = String(patch.writingDraftEntry.text ?? "").slice(0, 25_000);
      if (slug) {
        const nextDrafts = {
          ...(setPayload.writingDrafts ?? cur.writingDrafts),
        };
        if (text.trim().length === 0) {
          delete nextDrafts[slug];
        } else {
          nextDrafts[slug] = text;
        }
        setPayload.writingDrafts = nextDrafts;
      }
    }

    if (patch.chapterAiChats !== undefined) {
      const incoming = cleanAiChatMap(patch.chapterAiChats, 40, 80);
      if (mode === "merge") {
        setPayload.chapterAiChats = { ...incoming, ...cur.chapterAiChats };
      } else {
        setPayload.chapterAiChats = incoming;
      }
    }

    if (patch.chapterAiChatEntry) {
      const chapterId = String(patch.chapterAiChatEntry.chapterId ?? "")
        .trim()
        .slice(0, 80);
      const msgs = Array.isArray(patch.chapterAiChatEntry.messages)
        ? patch.chapterAiChatEntry.messages.slice(-24)
        : [];
      if (chapterId) {
        const nextChats = {
          ...(setPayload.chapterAiChats ?? cur.chapterAiChats),
        };
        if (msgs.length === 0) {
          delete nextChats[chapterId];
        } else {
          nextChats[chapterId] = msgs;
        }
        setPayload.chapterAiChats = nextChats;
      }
    }

    if (patch.grammarAiChats !== undefined) {
      const incoming = cleanAiChatMap(patch.grammarAiChats, 60, 120);
      if (mode === "merge") {
        setPayload.grammarAiChats = { ...incoming, ...cur.grammarAiChats };
      } else {
        setPayload.grammarAiChats = incoming;
      }
    }

    if (patch.grammarAiChatEntry) {
      const lessonKey = String(patch.grammarAiChatEntry.lessonKey ?? "")
        .trim()
        .slice(0, 120);
      const msgs = Array.isArray(patch.grammarAiChatEntry.messages)
        ? patch.grammarAiChatEntry.messages.slice(-24)
        : [];
      if (lessonKey) {
        const nextChats = {
          ...(setPayload.grammarAiChats ?? cur.grammarAiChats),
        };
        if (msgs.length === 0) {
          delete nextChats[lessonKey];
        } else {
          nextChats[lessonKey] = msgs;
        }
        setPayload.grammarAiChats = nextChats;
      }
    }

    if (patch.writingEvaluations !== undefined) {
      const incoming = cleanWritingEvaluations(patch.writingEvaluations);
      if (mode === "merge") {
        const byId = new Map<string, WritingEvaluationRecord>();
        for (const item of [...cur.writingEvaluations, ...incoming]) {
          byId.set(item.id, item);
        }
        setPayload.writingEvaluations = Array.from(byId.values())
          .sort((a, b) => b.timestamp - a.timestamp)
          .slice(0, 30);
      } else {
        setPayload.writingEvaluations = incoming.slice(0, 30);
      }
    }

    if (patch.lastVisitedLesson !== undefined) {
      const incoming = cleanLastVisitedLesson(patch.lastVisitedLesson);
      if (mode === "merge") {
        if (
          incoming &&
          (!cur.lastVisitedLesson ||
            incoming.visitedAt > cur.lastVisitedLesson.visitedAt)
        ) {
          setPayload.lastVisitedLesson = incoming;
        }
      } else {
        setPayload.lastVisitedLesson = incoming;
      }
    }

    if (patch.savedVocab !== undefined) {
      const incoming = cleanSavedVocab(patch.savedVocab);
      if (mode === "merge") {
        const byWord = new Map<string, SavedVocabEntry>();
        for (const v of cur.savedVocab) {
          byWord.set(v.word.toLowerCase(), v);
        }
        for (const v of incoming) {
          const k = v.word.toLowerCase();
          const prev = byWord.get(k);
          const prevTs = Math.max(prev?.savedAt ?? 0, prev?.lastReviewedAt ?? 0);
          const nextTs = Math.max(v.savedAt, v.lastReviewedAt ?? 0);
          if (!prev || nextTs > prevTs) {
            byWord.set(k, v);
          }
        }
        setPayload.savedVocab = Array.from(byWord.values())
          .sort((a, b) => b.savedAt - a.savedAt)
          .slice(0, 500);
      } else {
        setPayload.savedVocab = incoming;
      }
    }

    const updated = await DeviceUser.findOneAndUpdate(
      { deviceId },
      { $set: setPayload },
      { new: true }
    ).lean();

    return {
      ok: true,
      connected: true,
      state: serializeDeviceUser(updated as RawDoc),
    };
  } catch (err) {
    console.error("[DeviceUser PUT Error]", err);
    return {
      ok: false,
      connected: false,
      error: err instanceof Error ? err.message : "Failed to save user state.",
    };
  }
}

export async function resetDeviceUserProgress(
  deviceId: string,
  suppliedPin?: string
): Promise<{
  ok: boolean;
  connected: boolean;
  pinRequired?: boolean;
  state?: DeviceUserState;
  error?: string;
}> {
  if (!isMongoConfigured()) {
    return {
      ok: false,
      connected: false,
      error: "MONGODB_URI is not configured.",
    };
  }

  try {
    await connectDB();
    const existing = (await DeviceUser.findOne({ deviceId }).lean()) as RawDoc | null;
    if (
      existing?.syncPinHash &&
      !verifySyncPin(suppliedPin, String(existing.syncPinHash))
    ) {
      return {
        ok: false,
        connected: true,
        pinRequired: true,
        error: "Valid Sync PIN required to reset this Device ID.",
      };
    }
    const updated = await DeviceUser.findOneAndUpdate(
      { deviceId },
      {
        $set: {
          lastSeenAt: new Date(),
          grammarCompleted: [],
          writingCompleted: [],
          textbookCompleted: [],
          cheatsheetBookmarks: [],
          studyActivity: {},
          chapterNotes: {},
          mistakes: {},
          mockHistory: [],
          recentJumps: [],
          writingDrafts: {},
          chapterAiChats: {},
          grammarAiChats: {},
          writingEvaluations: [],
          lastVisitedLesson: null,
          savedVocab: [],
        },
      },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    ).lean();

    return {
      ok: true,
      connected: true,
      state: serializeDeviceUser(updated as RawDoc),
    };
  } catch (err) {
    console.error("[DeviceUser DELETE Error]", err);
    return {
      ok: false,
      connected: false,
      error:
        err instanceof Error ? err.message : "Failed to reset user progress.",
    };
  }
}

export async function setDeviceSyncPin(
  deviceId: string,
  currentPin: string | undefined,
  newPin: string | null,
  deviceLabel?: string
): Promise<{
  ok: boolean;
  connected: boolean;
  hasSyncPin?: boolean;
  pinRequired?: boolean;
  error?: string;
}> {
  if (!isMongoConfigured()) {
    return {
      ok: false,
      connected: false,
      error: "MONGODB_URI is not configured.",
    };
  }

  if (newPin !== null && !isValidSyncPin(newPin)) {
    return {
      ok: false,
      connected: true,
      error: "Sync PIN must be 4 to 6 digits (0–9).",
    };
  }

  try {
    await connectDB();
    const existing = (await DeviceUser.findOne({ deviceId }).lean()) as RawDoc | null;

    if (
      existing?.syncPinHash &&
      !verifySyncPin(currentPin, String(existing.syncPinHash))
    ) {
      return {
        ok: false,
        connected: true,
        pinRequired: true,
        error: "Current Sync PIN is incorrect.",
      };
    }

    const nextHash = newPin === null ? "" : hashSyncPin(newPin);
    await DeviceUser.findOneAndUpdate(
      { deviceId },
      {
        $set: {
          syncPinHash: nextHash,
          lastSeenAt: new Date(),
          ...(deviceLabel ? { deviceLabel: deviceLabel.slice(0, 80) } : {}),
        },
        $setOnInsert: { deviceId },
      },
      { upsert: true, setDefaultsOnInsert: true }
    );

    return {
      ok: true,
      connected: true,
      hasSyncPin: newPin !== null,
    };
  } catch (err) {
    console.error("[DeviceUser PATCH PIN Error]", err);
    return {
      ok: false,
      connected: false,
      error: err instanceof Error ? err.message : "Failed to update Sync PIN.",
    };
  }
}
