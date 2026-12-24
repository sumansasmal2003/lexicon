"use client";

import type { SpeechAccent, SpeechPrefs, SpeechRate } from "./user-state-types";
import {
  SPEECH_PREFS_KEY,
  SPEECH_PREFS_UPDATED_EVENT,
  queueUserStatePatch,
} from "./user-sync";

export const DEFAULT_SPEECH_PREFS: SpeechPrefs = {
  accent: "en-IN",
  rate: 1,
};

export const SPEECH_ACCENT_OPTIONS: {
  key: SpeechAccent;
  short: string;
  label: string;
}[] = [
  { key: "en-IN", short: "IN", label: "Indian English" },
  { key: "en-GB", short: "UK", label: "British English" },
  { key: "en-US", short: "US", label: "American English" },
];

export const SPEECH_RATE_OPTIONS: { key: SpeechRate; label: string }[] = [
  { key: 0.75, label: "0.75×" },
  { key: 1, label: "1×" },
  { key: 1.25, label: "1.25×" },
];

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

export function getSpeechPrefs(): SpeechPrefs {
  if (!isBrowser()) return DEFAULT_SPEECH_PREFS;
  try {
    const raw = localStorage.getItem(SPEECH_PREFS_KEY);
    if (!raw) return DEFAULT_SPEECH_PREFS;
    const parsed = JSON.parse(raw) as Partial<SpeechPrefs>;
    const accent: SpeechAccent =
      parsed.accent === "en-IN" ||
      parsed.accent === "en-GB" ||
      parsed.accent === "en-US"
        ? parsed.accent
        : DEFAULT_SPEECH_PREFS.accent;
    const rate: SpeechRate =
      parsed.rate === 0.75 || parsed.rate === 1 || parsed.rate === 1.25
        ? parsed.rate
        : DEFAULT_SPEECH_PREFS.rate;
    return { accent, rate };
  } catch {
    return DEFAULT_SPEECH_PREFS;
  }
}

export function saveSpeechPrefs(patch: Partial<SpeechPrefs>): SpeechPrefs {
  const next: SpeechPrefs = {
    ...getSpeechPrefs(),
    ...patch,
  };
  if (isBrowser()) {
    try {
      localStorage.setItem(SPEECH_PREFS_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
    queueUserStatePatch({ speechPrefs: next });
    window.dispatchEvent(new Event(SPEECH_PREFS_UPDATED_EVENT));
  }
  return next;
}

export function speakTextWithPrefs(
  text: string,
  options?: {
    lang?: "en" | "bn";
    rateOverride?: number;
    onEnd?: () => void;
  }
) {
  if (!isBrowser() || !("speechSynthesis" in window)) return;
  const clean = text.trim();
  if (!clean) return;

  const prefs = getSpeechPrefs();
  const targetLang = options?.lang === "bn" ? "bn-IN" : prefs.accent;

  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(clean);
  utter.lang = targetLang;
  utter.rate =
    typeof options?.rateOverride === "number" &&
    Number.isFinite(options.rateOverride)
      ? Math.max(0.5, Math.min(2, options.rateOverride))
      : prefs.rate;

  const voices = window.speechSynthesis.getVoices();
  let preferred: SpeechSynthesisVoice | null = null;
  if (options?.lang === "bn") {
    preferred =
      voices.find((v) => v.lang.toLowerCase() === "bn-in") ||
      voices.find((v) => v.lang.toLowerCase() === "bn-bd") ||
      voices.find((v) => v.lang.toLowerCase().startsWith("bn")) ||
      null;
  } else {
    preferred =
      voices.find((v) => v.lang.toLowerCase() === prefs.accent.toLowerCase()) ||
      voices.find((v) => v.lang.toLowerCase().startsWith("en-gb")) ||
      voices.find((v) => v.lang.toLowerCase().startsWith("en-")) ||
      null;
  }

  if (preferred) utter.voice = preferred;
  if (options?.onEnd) {
    utter.onend = options.onEnd;
    utter.onerror = options.onEnd;
  }
  window.speechSynthesis.speak(utter);
}
