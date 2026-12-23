"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Volume2, VolumeX } from "lucide-react";
import {
  DEFAULT_SPEECH_PREFS,
  SPEECH_ACCENT_OPTIONS,
  SPEECH_RATE_OPTIONS,
  getSpeechPrefs,
  saveSpeechPrefs,
  speakTextWithPrefs,
} from "@/lib/speech-prefs";
import {
  SPEECH_PREFS_UPDATED_EVENT,
  USER_STATE_HYDRATED_EVENT,
} from "@/lib/user-sync";
import type { SpeechPrefs } from "@/lib/user-state-types";

export function speakEnglishText(text: string, onEnd?: () => void) {
  speakTextWithPrefs(text, { lang: "en", onEnd });
}

export function SpeakButton({
  text,
  size = "sm",
  label,
  speechLang = "en",
}: {
  text: string;
  size?: "xs" | "sm";
  label?: string;
  speechLang?: "en" | "bn";
}) {
  const supported = useSyncExternalStore(
    () => () => {},
    () => typeof window !== "undefined" && "speechSynthesis" in window,
    () => false
  );
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      if (
        typeof window !== "undefined" &&
        "speechSynthesis" in window &&
        speaking
      ) {
        window.speechSynthesis.cancel();
      }
    };
  }, [speaking]);

  if (!supported) return null;

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    setSpeaking(true);
    speakTextWithPrefs(text, {
      lang: speechLang,
      onEnd: () => setSpeaking(false),
    });
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      title={
        speaking
          ? "Stop audio"
          : speechLang === "bn"
            ? "বাংলায় শুনুন"
            : "Listen to pronunciation"
      }
      aria-label={
        label ??
        (speaking
          ? "Stop pronunciation"
          : speechLang === "bn"
            ? `Listen in Bengali: ${text}`
            : `Listen: ${text}`)
      }
      className={`print-hidden inline-flex shrink-0 items-center justify-center rounded-lg border transition ${
        size === "xs" ? "h-6 w-6" : "h-7 w-7"
      } ${
        speaking
          ? "studio-btn-primary border-transparent"
          : "border-line bg-surface-inset text-ink-muted hover:border-line-strong hover:text-ink"
      }`}
    >
      {speaking ? (
        <VolumeX className={size === "xs" ? "h-3 w-3" : "h-3.5 w-3.5"} />
      ) : (
        <Volume2 className={size === "xs" ? "h-3 w-3" : "h-3.5 w-3.5"} />
      )}
    </button>
  );
}

/** Compact Accent (IN/UK/US) & Playback Speed (0.75×/1×/1.25×) selector synced to MongoDB */
export function VoiceControlsBar({ compact = false }: { compact?: boolean }) {
  const [prefs, setPrefs] = useState<SpeechPrefs>(DEFAULT_SPEECH_PREFS);

  useEffect(() => {
    const sync = () => setPrefs(getSpeechPrefs());
    const id = window.setTimeout(sync, 0);
    window.addEventListener(SPEECH_PREFS_UPDATED_EVENT, sync);
    window.addEventListener(USER_STATE_HYDRATED_EVENT, sync);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener(SPEECH_PREFS_UPDATED_EVENT, sync);
      window.removeEventListener(USER_STATE_HYDRATED_EVENT, sync);
    };
  }, []);

  return (
    <div
      className={`print-hidden flex flex-wrap items-center justify-between gap-2 ${
        compact
          ? "rounded-xl border border-line bg-surface-inset p-2 text-[11px]"
          : "rounded-xl border border-line bg-surface-inset px-3 py-2 text-xs"
      }`}
    >
      <div className="flex items-center gap-1.5">
        <Volume2 className="h-3.5 w-3.5 shrink-0 text-ink-muted" />
        <div
          role="group"
          aria-label="English voice accent"
          className="inline-flex rounded-lg border border-line bg-surface p-0.5"
        >
          {SPEECH_ACCENT_OPTIONS.map((opt) => {
            const active = prefs.accent === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                title={opt.label}
                aria-pressed={active}
                onClick={() => setPrefs(saveSpeechPrefs({ accent: opt.key }))}
                className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-semibold transition ${
                  active
                    ? "studio-btn-primary"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {opt.short}
              </button>
            );
          })}
        </div>
      </div>

      <div
        role="group"
        aria-label="Audio playback speed"
        className="inline-flex rounded-lg border border-line bg-surface p-0.5"
      >
        {SPEECH_RATE_OPTIONS.map((opt) => {
          const active = prefs.rate === opt.key;
          return (
            <button
              key={opt.key}
              type="button"
              aria-pressed={active}
              onClick={() => setPrefs(saveSpeechPrefs({ rate: opt.key }))}
              className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-semibold transition ${
                active
                  ? "studio-btn-primary"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
