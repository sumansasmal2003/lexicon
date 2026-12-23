"use client";

import {
  detectDeviceLabel,
  getCachedDeviceIdSync,
  getStaticDeviceId,
  restoreHardwareDeviceId,
  setLinkedDeviceId,
} from "./device-id";
import type {
  DeviceSyncMode,
  DeviceSyncStatus,
  DeviceUserPatch,
  DeviceUserState,
  ReaderLayoutState,
  RecentJumpRecord,
  UserFontScale,
  UserLangMode,
  UserThemeMode,
} from "./user-state-types";
import type { MistakeRecord, MockAttemptSummary } from "./mistake-store";

export const USER_STATE_HYDRATED_EVENT = "lexicon-user-state-hydrated";
export const USER_SYNC_STATUS_EVENT = "lexicon-user-sync-status";

const WRITING_DRAFT_PREFIX = "lexicon-writing-draft:";
const CHAPTER_AI_PREFIX = "lexicon-chapter-ai-v1:";

export interface UserSyncSnapshot {
  deviceId: string | null;
  deviceLabel: string;
  status: DeviceSyncStatus;
  connected: boolean;
  lastSyncedAt: string | null;
}

let syncSnapshot: UserSyncSnapshot = {
  deviceId: null,
  deviceLabel: "Web Browser",
  status: "idle",
  connected: false,
  lastSyncedAt: null,
};

let pendingPatch: DeviceUserPatch = {};
let flushTimer: number | null = null;

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function updateSnapshot(partial: Partial<UserSyncSnapshot>) {
  syncSnapshot = { ...syncSnapshot, ...partial };
  if (isBrowser()) {
    window.dispatchEvent(new Event(USER_SYNC_STATUS_EVENT));
  }
}

export function getUserSyncSnapshot(): UserSyncSnapshot {
  return syncSnapshot;
}

function safeParseJson<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

/** Collects every persisted Lexicon localStorage key (including dynamic drafts & chapter AI chats). */
export function collectLocalUserState(): DeviceUserPatch {
  if (!isBrowser()) return {};

  const langRaw = localStorage.getItem("grammar-lang");
  const lang: UserLangMode | undefined =
    langRaw === "en" || langRaw === "both" || langRaw === "bn"
      ? langRaw
      : undefined;

  const themeRaw = localStorage.getItem("lexicon-theme-v3");
  const theme: UserThemeMode | undefined =
    themeRaw === "light" || themeRaw === "dark" ? themeRaw : undefined;

  const tbFontRaw = localStorage.getItem("lexicon-textbook-font-v1");
  const textbookFont: UserFontScale | undefined =
    tbFontRaw === "sm" || tbFontRaw === "base" || tbFontRaw === "lg"
      ? tbFontRaw
      : undefined;

  const layoutRaw = safeParseJson<Partial<ReaderLayoutState> | null>(
    localStorage.getItem("grammar-reader-layout-v1"),
    null
  );
  const readerLayout: ReaderLayoutState | undefined = layoutRaw
    ? {
        leftOpen:
          typeof layoutRaw.leftOpen === "boolean" ? layoutRaw.leftOpen : true,
        rightOpen:
          typeof layoutRaw.rightOpen === "boolean" ? layoutRaw.rightOpen : true,
        fontScale:
          layoutRaw.fontScale === "sm" ||
          layoutRaw.fontScale === "base" ||
          layoutRaw.fontScale === "lg"
            ? layoutRaw.fontScale
            : "base",
      }
    : undefined;

  const grammarCompleted = safeParseJson<string[]>(
    localStorage.getItem("grammar-completed"),
    []
  );
  const writingCompleted = safeParseJson<string[]>(
    localStorage.getItem("lexicon-writing-completed-v1"),
    []
  );
  const textbookCompleted = safeParseJson<string[]>(
    localStorage.getItem("lexicon-textbook-completed-v1"),
    []
  );
  const cheatsheetBookmarks = safeParseJson<string[]>(
    localStorage.getItem("lexicon-cheatsheet-bookmarks-v1"),
    []
  );
  const studyActivity = safeParseJson<Record<string, number>>(
    localStorage.getItem("lexicon-study-activity-v1"),
    {}
  );
  const chapterNotes = safeParseJson<Record<string, string>>(
    localStorage.getItem("lexicon-chapter-notes-v1"),
    {}
  );
  const mistakes = safeParseJson<Record<string, MistakeRecord>>(
    localStorage.getItem("lexicon-mistakes-v1"),
    {}
  );
  const mockHistory = safeParseJson<MockAttemptSummary[]>(
    localStorage.getItem("lexicon-mock-history-v1"),
    []
  );
  const recentJumps = safeParseJson<RecentJumpRecord[]>(
    localStorage.getItem("lexicon-recent-jumps-v1"),
    []
  );

  const writingDrafts: Record<string, string> = {};
  const chapterAiChats: Record<string, unknown[]> = {};

  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k) continue;
      if (k.startsWith(WRITING_DRAFT_PREFIX)) {
        const slug = k.slice(WRITING_DRAFT_PREFIX.length);
        const val = localStorage.getItem(k);
        if (slug && val && val.trim().length > 0) {
          writingDrafts[slug] = val;
        }
      } else if (k.startsWith(CHAPTER_AI_PREFIX)) {
        const chId = k.slice(CHAPTER_AI_PREFIX.length);
        const parsed = safeParseJson<unknown[]>(localStorage.getItem(k), []);
        if (chId && Array.isArray(parsed) && parsed.length > 0) {
          chapterAiChats[chId] = parsed.slice(-24);
        }
      }
    }
  } catch {
    // ignore
  }

  return {
    ...(lang ? { lang } : {}),
    ...(theme ? { theme } : {}),
    ...(readerLayout ? { readerLayout } : {}),
    ...(textbookFont ? { textbookFont } : {}),
    grammarCompleted: Array.isArray(grammarCompleted) ? grammarCompleted : [],
    writingCompleted: Array.isArray(writingCompleted) ? writingCompleted : [],
    textbookCompleted: Array.isArray(textbookCompleted) ? textbookCompleted : [],
    cheatsheetBookmarks: Array.isArray(cheatsheetBookmarks)
      ? cheatsheetBookmarks
      : [],
    studyActivity:
      studyActivity && typeof studyActivity === "object" ? studyActivity : {},
    chapterNotes:
      chapterNotes && typeof chapterNotes === "object" ? chapterNotes : {},
    mistakes: mistakes && typeof mistakes === "object" ? mistakes : {},
    mockHistory: Array.isArray(mockHistory) ? mockHistory : [],
    recentJumps: Array.isArray(recentJumps) ? recentJumps : [],
    writingDrafts,
    chapterAiChats,
  };
}

function hasAnyLocalProgress(p: DeviceUserPatch): boolean {
  return Boolean(
    (p.grammarCompleted && p.grammarCompleted.length > 0) ||
      (p.writingCompleted && p.writingCompleted.length > 0) ||
      (p.textbookCompleted && p.textbookCompleted.length > 0) ||
      (p.cheatsheetBookmarks && p.cheatsheetBookmarks.length > 0) ||
      (p.studyActivity && Object.keys(p.studyActivity).length > 0) ||
      (p.chapterNotes && Object.keys(p.chapterNotes).length > 0) ||
      (p.mistakes && Object.keys(p.mistakes).length > 0) ||
      (p.mockHistory && p.mockHistory.length > 0) ||
      (p.recentJumps && p.recentJumps.length > 0) ||
      (p.writingDrafts && Object.keys(p.writingDrafts).length > 0) ||
      (p.chapterAiChats && Object.keys(p.chapterAiChats).length > 0)
  );
}

/** Writes authoritative MongoDB user state into localStorage cache & broadcasts refresh events. */
export function applyServerStateToLocal(
  state: DeviceUserState,
  clearStaleDynamicKeys = false
) {
  if (!isBrowser()) return;

  try {
    localStorage.setItem("grammar-lang", state.lang);
    localStorage.setItem("lexicon-theme-v3", state.theme);
    localStorage.setItem(
      "grammar-reader-layout-v1",
      JSON.stringify(state.readerLayout)
    );
    localStorage.setItem("lexicon-textbook-font-v1", state.textbookFont);
    localStorage.setItem(
      "grammar-completed",
      JSON.stringify(state.grammarCompleted)
    );
    localStorage.setItem(
      "lexicon-writing-completed-v1",
      JSON.stringify(state.writingCompleted)
    );
    localStorage.setItem(
      "lexicon-textbook-completed-v1",
      JSON.stringify(state.textbookCompleted)
    );
    localStorage.setItem(
      "lexicon-cheatsheet-bookmarks-v1",
      JSON.stringify(state.cheatsheetBookmarks)
    );
    localStorage.setItem(
      "lexicon-study-activity-v1",
      JSON.stringify(state.studyActivity)
    );
    localStorage.setItem(
      "lexicon-chapter-notes-v1",
      JSON.stringify(state.chapterNotes)
    );
    localStorage.setItem("lexicon-mistakes-v1", JSON.stringify(state.mistakes));
    localStorage.setItem(
      "lexicon-mock-history-v1",
      JSON.stringify(state.mockHistory)
    );
    localStorage.setItem(
      "lexicon-recent-jumps-v1",
      JSON.stringify(state.recentJumps)
    );

    if (clearStaleDynamicKeys) {
      const toRemove: string[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (
          k &&
          (k.startsWith(WRITING_DRAFT_PREFIX) || k.startsWith(CHAPTER_AI_PREFIX))
        ) {
          toRemove.push(k);
        }
      }
      for (const k of toRemove) localStorage.removeItem(k);
    }

    for (const [slug, text] of Object.entries(state.writingDrafts || {})) {
      localStorage.setItem(`${WRITING_DRAFT_PREFIX}${slug}`, text);
    }
    for (const [chId, msgs] of Object.entries(state.chapterAiChats || {})) {
      if (Array.isArray(msgs) && msgs.length > 0) {
        localStorage.setItem(`${CHAPTER_AI_PREFIX}${chId}`, JSON.stringify(msgs));
      }
    }

    // Apply DOM theme immediately to match hydrated profile
    const root = document.documentElement;
    root.classList.toggle("dark", state.theme === "dark");
    root.classList.toggle("light", state.theme === "light");
    root.style.colorScheme = state.theme;
  } catch {
    // ignore quota errors
  }

  window.dispatchEvent(new Event("grammar-progress-updated"));
  window.dispatchEvent(new Event("lexicon-mistakes-updated"));
  window.dispatchEvent(new Event("lexicon-writing-progress-updated"));
  window.dispatchEvent(new Event("lexicon-study-stats-updated"));
  window.dispatchEvent(new Event(USER_STATE_HYDRATED_EVENT));
}

function mergePendingPatch(incoming: DeviceUserPatch) {
  pendingPatch = {
    ...pendingPatch,
    ...incoming,
    ...(incoming.writingDrafts
      ? {
          writingDrafts: {
            ...(pendingPatch.writingDrafts ?? {}),
            ...incoming.writingDrafts,
          },
        }
      : {}),
    ...(incoming.chapterAiChats
      ? {
          chapterAiChats: {
            ...(pendingPatch.chapterAiChats ?? {}),
            ...incoming.chapterAiChats,
          },
        }
      : {}),
  };
}

/** Flushes queued patches to MongoDB immediately. Safe for pagehide / visibilitychange. */
export async function flushPendingUserSync(useKeepalive = false): Promise<void> {
  if (!isBrowser()) return;
  if (flushTimer !== null) {
    window.clearTimeout(flushTimer);
    flushTimer = null;
  }

  const keys = Object.keys(pendingPatch);
  if (keys.length === 0) return;

  const payloadPatch = pendingPatch;
  pendingPatch = {};

  const deviceId = getCachedDeviceIdSync() || (await getStaticDeviceId());
  const deviceLabel = detectDeviceLabel();
  updateSnapshot({ deviceId, deviceLabel, status: "syncing" });

  try {
    const res = await fetch("/api/user/state", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "x-device-id": deviceId,
        "x-device-label": deviceLabel,
      },
      body: JSON.stringify({
        deviceId,
        deviceLabel,
        mode: "replace" satisfies DeviceSyncMode,
        patch: payloadPatch,
      }),
      keepalive: useKeepalive,
    });

    if (!res.ok) {
      updateSnapshot({ status: "offline", connected: false });
      return;
    }

    const json = (await res.json()) as { ok?: boolean; connected?: boolean };
    if (json.ok) {
      updateSnapshot({
        status: "synced",
        connected: true,
        lastSyncedAt: new Date().toISOString(),
      });
    } else {
      updateSnapshot({ status: "offline", connected: false });
    }
  } catch {
    updateSnapshot({ status: "offline", connected: false });
  }
}

/** Queues a debounced state update to MongoDB (450ms) so rapid typing never spams the DB. */
export function queueUserStatePatch(patch: DeviceUserPatch) {
  if (!isBrowser()) return;
  mergePendingPatch(patch);
  if (flushTimer !== null) {
    window.clearTimeout(flushTimer);
  }
  flushTimer = window.setTimeout(() => {
    void flushPendingUserSync(false);
  }, 450);
}

/** Pushes the entire current localStorage snapshot to MongoDB (merge or replace). */
export async function syncFullLocalStateToCloud(
  mode: DeviceSyncMode = "merge"
): Promise<{ ok: boolean; state?: DeviceUserState }> {
  if (!isBrowser()) return { ok: false };
  const deviceId = await getStaticDeviceId();
  const deviceLabel = detectDeviceLabel();
  const patch = collectLocalUserState();

  updateSnapshot({ deviceId, deviceLabel, status: "syncing" });
  try {
    const res = await fetch("/api/user/state", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "x-device-id": deviceId,
        "x-device-label": deviceLabel,
      },
      body: JSON.stringify({ deviceId, deviceLabel, mode, patch }),
    });
    if (!res.ok) {
      updateSnapshot({ status: "offline", connected: false });
      return { ok: false };
    }
    const json = (await res.json()) as {
      ok?: boolean;
      state?: DeviceUserState;
    };
    if (json.ok && json.state) {
      applyServerStateToLocal(json.state, mode === "replace");
      updateSnapshot({
        deviceId,
        deviceLabel,
        status: "synced",
        connected: true,
        lastSyncedAt: new Date().toISOString(),
      });
      return { ok: true, state: json.state };
    }
    updateSnapshot({ status: "offline", connected: false });
    return { ok: false };
  } catch {
    updateSnapshot({ status: "offline", connected: false });
    return { ok: false };
  }
}

/** Resets the user's progress inside MongoDB for this device ID. */
export async function syncResetToCloud(): Promise<boolean> {
  if (!isBrowser()) return false;
  pendingPatch = {};
  if (flushTimer !== null) {
    window.clearTimeout(flushTimer);
    flushTimer = null;
  }

  const deviceId = await getStaticDeviceId();
  const deviceLabel = detectDeviceLabel();
  updateSnapshot({ deviceId, deviceLabel, status: "syncing" });
  try {
    const res = await fetch("/api/user/state", {
      method: "DELETE",
      headers: {
        "x-device-id": deviceId,
        "x-device-label": deviceLabel,
      },
    });
    if (!res.ok) {
      updateSnapshot({ status: "offline", connected: false });
      return false;
    }
    updateSnapshot({
      deviceId,
      deviceLabel,
      status: "synced",
      connected: true,
      lastSyncedAt: new Date().toISOString(),
    });
    return true;
  } catch {
    updateSnapshot({ status: "offline", connected: false });
    return false;
  }
}

/**
 * Bootstraps Device ID -> fetches or creates MongoDB user -> merges any pre-existing localStorage
 * data on first connection so zero progress is lost -> hydrates localStorage & UI.
 */
export async function hydrateUserFromCloud(options?: {
  replaceLocalWithServer?: boolean;
}): Promise<{ ok: boolean; deviceId: string; connected: boolean }> {
  if (!isBrowser()) {
    return { ok: false, deviceId: "", connected: false };
  }

  const deviceId = await getStaticDeviceId();
  const deviceLabel = detectDeviceLabel();
  updateSnapshot({ deviceId, deviceLabel, status: "syncing" });

  try {
    const res = await fetch("/api/user/state", {
      method: "GET",
      headers: {
        "x-device-id": deviceId,
        "x-device-label": deviceLabel,
      },
      cache: "no-store",
    });

    if (!res.ok) {
      updateSnapshot({ deviceId, deviceLabel, status: "offline", connected: false });
      return { ok: false, deviceId, connected: false };
    }

    const json = (await res.json()) as {
      ok?: boolean;
      connected?: boolean;
      isNew?: boolean;
      state?: DeviceUserState;
    };

    if (!json.ok || !json.state) {
      updateSnapshot({ deviceId, deviceLabel, status: "offline", connected: false });
      return { ok: false, deviceId, connected: false };
    }

    const localSnapshot = collectLocalUserState();

    // When switching to another linked Device ID, replace local cache directly with that profile.
    if (options?.replaceLocalWithServer) {
      applyServerStateToLocal(json.state, true);
      updateSnapshot({
        deviceId,
        deviceLabel,
        status: "synced",
        connected: true,
        lastSyncedAt: new Date().toISOString(),
      });
      return { ok: true, deviceId, connected: true };
    }

    // If localStorage has existing data (e.g., first-time migration or offline study), merge into MongoDB!
    if (hasAnyLocalProgress(localSnapshot) || json.isNew) {
      const merged = await syncFullLocalStateToCloud("merge");
      if (merged.ok) {
        return { ok: true, deviceId, connected: true };
      }
    }

    applyServerStateToLocal(json.state, false);
    updateSnapshot({
      deviceId,
      deviceLabel,
      status: "synced",
      connected: true,
      lastSyncedAt: new Date().toISOString(),
    });
    return { ok: true, deviceId, connected: true };
  } catch {
    updateSnapshot({ deviceId, deviceLabel, status: "offline", connected: false });
    return { ok: false, deviceId, connected: false };
  }
}

export async function linkAndHydrateDeviceId(
  customId: string
): Promise<{ ok: boolean; deviceId?: string; error?: string }> {
  try {
    const saved = await setLinkedDeviceId(customId);
    const res = await hydrateUserFromCloud({ replaceLocalWithServer: true });
    return { ok: res.ok, deviceId: saved };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Invalid Device ID.",
    };
  }
}

export async function restoreAndHydrateHardwareId(): Promise<{
  ok: boolean;
  deviceId: string;
}> {
  const hwId = await restoreHardwareDeviceId();
  const res = await hydrateUserFromCloud({ replaceLocalWithServer: true });
  return { ok: res.ok, deviceId: hwId };
}
