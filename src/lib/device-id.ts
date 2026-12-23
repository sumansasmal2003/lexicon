"use client";

export const DEVICE_ID_LS_KEY = "lexicon-device-id-v1";
const DEVICE_COOKIE_NAME = "lexicon_device_id";
const IDB_NAME = "lexicon-device-store";
const IDB_STORE = "meta";
const IDB_KEY = "deviceId";
const DEVICE_ID_RE = /^[a-zA-Z0-9_-]{8,64}$/;

let cachedDeviceId: string | null = null;
let pendingResolve: Promise<string> | null = null;

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

export function isValidClientDeviceId(id: string): boolean {
  return DEVICE_ID_RE.test(id.trim());
}

export function detectDeviceLabel(): string {
  if (!isBrowser()) return "Web Browser";
  const ua = navigator.userAgent || "";
  let os = "Device";
  if (/Windows/i.test(ua)) os = "Windows";
  else if (/Android/i.test(ua)) os = "Android";
  else if (/iPhone|iPad|iPod/i.test(ua)) os = "iOS";
  else if (/Macintosh|Mac OS X/i.test(ua)) os = "macOS";
  else if (/Linux/i.test(ua)) os = "Linux";

  let browser = "Browser";
  if (/Edg\//i.test(ua)) browser = "Edge";
  else if (/OPR\//i.test(ua)) browser = "Opera";
  else if (/Firefox\//i.test(ua)) browser = "Firefox";
  else if (/Chrome\//i.test(ua) && !/Edg\//i.test(ua)) browser = "Chrome";
  else if (/Safari\//i.test(ua) && !/Chrome\//i.test(ua)) browser = "Safari";

  return `${os} · ${browser}`;
}

function readCookieDeviceId(): string | null {
  if (!isBrowser()) return null;
  try {
    const parts = document.cookie.split(";");
    for (const part of parts) {
      const [rawK, ...rest] = part.trim().split("=");
      if (rawK === DEVICE_COOKIE_NAME) {
        const val = decodeURIComponent(rest.join("=")).trim();
        if (isValidClientDeviceId(val)) return val;
      }
    }
  } catch {
    // ignore cookie restrictions
  }
  return null;
}

function writeCookieDeviceId(id: string) {
  if (!isBrowser()) return;
  try {
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${DEVICE_COOKIE_NAME}=${encodeURIComponent(id)}; Max-Age=31536000; Path=/; SameSite=Lax${secure}`;
  } catch {
    // ignore
  }
}

function readIdbDeviceId(): Promise<string | null> {
  if (!isBrowser() || typeof indexedDB === "undefined") {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => {
        try {
          const db = req.result;
          const tx = db.transaction(IDB_STORE, "readonly");
          const getReq = tx.objectStore(IDB_STORE).get(IDB_KEY);
          getReq.onsuccess = () => {
            const val = typeof getReq.result === "string" ? getReq.result.trim() : "";
            db.close();
            resolve(isValidClientDeviceId(val) ? val : null);
          };
          getReq.onerror = () => {
            db.close();
            resolve(null);
          };
        } catch {
          resolve(null);
        }
      };
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

function writeIdbDeviceId(id: string): Promise<void> {
  if (!isBrowser() || typeof indexedDB === "undefined") {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => {
        try {
          const db = req.result;
          const tx = db.transaction(IDB_STORE, "readwrite");
          tx.objectStore(IDB_STORE).put(id, IDB_KEY);
          tx.oncomplete = () => {
            db.close();
            resolve();
          };
          tx.onerror = () => {
            db.close();
            resolve();
          };
        } catch {
          resolve();
        }
      };
      req.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

function getWebGlSignature(): string {
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl") ||
      (canvas.getContext("experimental-webgl") as WebGLRenderingContext | null);
    if (!gl) return "no-webgl";
    const dbg = gl.getExtension("WEBGL_debug_renderer_info");
    if (!dbg) return String(gl.getParameter(gl.RENDERER) ?? "webgl");
    const vendor = String(gl.getParameter(dbg.UNMASKED_VENDOR_WEBGL) ?? "");
    const renderer = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) ?? "");
    return `${vendor}|${renderer}`;
  } catch {
    return "webgl-err";
  }
}

function getCanvasSignature(): string {
  try {
    const canvas = document.createElement("canvas");
    canvas.width = 220;
    canvas.height = 42;
    const ctx = canvas.getContext("2d");
    if (!ctx) return "no-2d";
    ctx.textBaseline = "top";
    ctx.font = "14px sans-serif";
    ctx.fillStyle = "#111111";
    ctx.fillRect(0, 0, 220, 42);
    ctx.fillStyle = "#fafafa";
    ctx.fillText("Lexicon-Device-ID-v1", 6, 10);
    ctx.strokeStyle = "#888888";
    ctx.beginPath();
    ctx.arc(192, 21, 11, 0, Math.PI * 1.5);
    ctx.stroke();
    return canvas.toDataURL().slice(-96);
  } catch {
    return "canvas-err";
  }
}

function fnv1aHex(input: string): string {
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < input.length; i++) {
    const c = input.charCodeAt(i);
    h1 ^= c;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= c + (i & 0xff);
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  const p1 = (h1 >>> 0).toString(16).padStart(8, "0");
  const p2 = (h2 >>> 0).toString(16).padStart(8, "0");
  const p3 = ((h1 ^ h2) >>> 0).toString(16).padStart(8, "0");
  return `${p1}${p2}${p3}`.slice(0, 20);
}

/**
 * Deterministically computes a static per-device ID from hardware/platform signals.
 * Always yields the exact same ID on the same device & browser, even if localStorage is cleared.
 */
export async function computeHardwareDeviceId(): Promise<string> {
  if (!isBrowser()) return "dev_serverfallback0001";

  let tz = "UTC";
  try {
    tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  } catch {
    // ignore
  }

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    userAgentData?: { platform?: string };
  };

  const signals = [
    "lexicon-static-device-v1",
    nav.userAgentData?.platform || navigator.platform || "",
    navigator.userAgent || "",
    `${screen.width}x${screen.height}x${screen.colorDepth}`,
    String(window.devicePixelRatio || 1),
    String(navigator.hardwareConcurrency || 0),
    String(nav.deviceMemory || 0),
    String(navigator.maxTouchPoints || 0),
    tz,
    navigator.language || "",
    getWebGlSignature(),
    getCanvasSignature(),
  ].join("||");

  try {
    if (window.crypto?.subtle) {
      const bytes = new TextEncoder().encode(signals);
      const digest = await window.crypto.subtle.digest("SHA-256", bytes);
      const hex = Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
      return `dev_${hex.slice(0, 20)}`;
    }
  } catch {
    // Fallback on non-HTTPS LAN origins where crypto.subtle is unavailable
  }

  return `dev_${fnv1aHex(signals)}`;
}

async function persistEverywhere(id: string) {
  cachedDeviceId = id;
  try {
    localStorage.setItem(DEVICE_ID_LS_KEY, id);
  } catch {
    // ignore
  }
  writeCookieDeviceId(id);
  await writeIdbDeviceId(id);
}

/**
 * Returns the cached device ID synchronously if already resolved or present in localStorage/cookie.
 */
export function getCachedDeviceIdSync(): string | null {
  if (cachedDeviceId) return cachedDeviceId;
  if (!isBrowser()) return null;
  try {
    const ls = localStorage.getItem(DEVICE_ID_LS_KEY)?.trim();
    if (ls && isValidClientDeviceId(ls)) {
      cachedDeviceId = ls;
      return ls;
    }
  } catch {
    // ignore
  }
  const ck = readCookieDeviceId();
  if (ck) {
    cachedDeviceId = ck;
    return ck;
  }
  return null;
}

/**
 * Resolves the static Device ID from localStorage -> Cookie -> IndexedDB -> deterministic hardware hash,
 * and replicates it across all three browser stores so it remains static across sessions.
 */
export async function getStaticDeviceId(): Promise<string> {
  if (cachedDeviceId) return cachedDeviceId;
  if (pendingResolve) return pendingResolve;

  pendingResolve = (async () => {
    const fromSync = getCachedDeviceIdSync();
    if (fromSync) {
      await persistEverywhere(fromSync);
      return fromSync;
    }

    const fromIdb = await readIdbDeviceId();
    if (fromIdb) {
      await persistEverywhere(fromIdb);
      return fromIdb;
    }

    const computed = await computeHardwareDeviceId();
    await persistEverywhere(computed);
    return computed;
  })().finally(() => {
    pendingResolve = null;
  });

  return pendingResolve;
}

export async function setLinkedDeviceId(newId: string): Promise<string> {
  const clean = newId.trim();
  if (!isValidClientDeviceId(clean)) {
    throw new Error(
      "Device ID must be 8–64 characters using only letters, numbers, dashes, or underscores."
    );
  }
  await persistEverywhere(clean);
  return clean;
}

export async function restoreHardwareDeviceId(): Promise<string> {
  const hw = await computeHardwareDeviceId();
  await persistEverywhere(hw);
  return hw;
}
