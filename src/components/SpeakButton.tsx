"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Volume2, VolumeX } from "lucide-react";

export function speakEnglishText(text: string, onEnd?: () => void) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  const clean = text.trim();
  if (!clean) return;

  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(clean);
  utter.lang = "en-GB";
  utter.rate = 0.94;
  const voices = window.speechSynthesis.getVoices();
  const preferred =
    voices.find((v) => v.lang === "en-GB") ||
    voices.find((v) => v.lang.startsWith("en-")) ||
    null;
  if (preferred) utter.voice = preferred;
  if (onEnd) {
    utter.onend = onEnd;
    utter.onerror = onEnd;
  }
  window.speechSynthesis.speak(utter);
}

export function SpeakButton({
  text,
  size = "sm",
  label,
}: {
  text: string;
  size?: "xs" | "sm";
  label?: string;
}) {
  const supported = useSyncExternalStore(
    () => () => {},
    () => typeof window !== "undefined" && "speechSynthesis" in window,
    () => false
  );
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window && speaking) {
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
    speakEnglishText(text, () => setSpeaking(false));
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      title={speaking ? "Stop audio" : "Listen to pronunciation"}
      aria-label={label ?? (speaking ? "Stop pronunciation" : `Listen: ${text}`)}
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
