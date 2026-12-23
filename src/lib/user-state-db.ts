import { connectDB, isMongoConfigured } from "./mongodb";
import DeviceUser from "@/models/DeviceUser";
import type { MistakeRecord, MockAttemptSummary } from "./mistake-store";
import type {
  DeviceSyncMode,
  DeviceUserPatch,
  DeviceUserState,
  ReaderLayoutState,
  RecentJumpRecord,
  UserFontScale,
  UserLangMode,
  UserThemeMode,
} from "./user-state-types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type RawDoc = Record<string, any>;

const DEVICE_ID_RE = /^[a-zA-Z0-9_-]{8,64}$/;
const VALID_LANGS = new Set<UserLangMode>(["en", "both", "bn"]);
const VALID_THEMES = new Set<UserThemeMode>(["dark", "light"]);
const VALID_FONTS = new Set<UserFontScale>(["sm", "base", "lg"]);
const VALID_JUMP_KINDS = new Set<RecentJumpRecord["kind"]>([
  "lesson",
  "section",
  "formula",
  "term",
]);

export function isValidDeviceId(raw: string): boolean {
  return DEVICE_ID_RE.test(raw.trim());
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

function cleanChapterAiChats(val: unknown): Record<string, unknown[]> {
  if (!val || typeof val !== "object" || Array.isArray(val)) return {};
  const out: Record<string, unknown[]> = {};
  const entries = Object.entries(val as Record<string, unknown>).slice(0, 40);
  for (const [k, v] of entries) {
    const key = k.trim();
    if (!key || key.length > 80 || !Array.isArray(v) || v.length === 0) continue;
    out[key] = v.slice(-24);
  }
  return out;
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
    lang: VALID_LANGS.has(doc.lang) ? (doc.lang as UserLangMode) : "both",
    theme: VALID_THEMES.has(doc.theme) ? (doc.theme as UserThemeMode) : "dark",
    readerLayout: cleanReaderLayout(doc.readerLayout, defaultLayout),
    textbookFont: VALID_FONTS.has(doc.textbookFont)
      ? (doc.textbookFont as UserFontScale)
      : "base",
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
    chapterAiChats: cleanChapterAiChats(doc.chapterAiChats),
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
  deviceLabel?: string
): Promise<{
  ok: boolean;
  connected: boolean;
  isNew: boolean;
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
  deviceLabel?: string
): Promise<{
  ok: boolean;
  connected: boolean;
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
    const loaded = await getOrCreateDeviceUser(deviceId, deviceLabel);
    if (!loaded.ok || !loaded.state) {
      return {
        ok: false,
        connected: loaded.connected,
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
          if (!prev || rec.lastMissedAt > prev.lastMissedAt) {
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
      const incoming = cleanChapterAiChats(patch.chapterAiChats);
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

export async function resetDeviceUserProgress(deviceId: string): Promise<{
  ok: boolean;
  connected: boolean;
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
