"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Check, Mic, MicOff, RotateCcw } from "lucide-react";
import { getSpeechPrefs } from "@/lib/speech-prefs";
import { recordStudyActivity } from "@/lib/study-stats";
import { showToast } from "./StudioToast";

interface SpeechRecognitionAlternativeLike {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
  isFinal: boolean;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionInstanceLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((ev: SpeechRecognitionEventLike) => void) | null;
  onerror: ((ev: { error?: string }) => void) | null;
  onend: (() => void) | null;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstanceLike;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const win = window as Window & {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

function normalizeForSpeech(text: string): string {
  return text
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  let curr = new Array<number>(n + 1).fill(0);
  for (let i = 1; i <= m; i++) {
    curr[0] = i;
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    [prev, curr] = [curr, prev];
  }
  return prev[n];
}

function computeSpeechSimilarity(target: string, spoken: string): number {
  const tNorm = normalizeForSpeech(target);
  const sNorm = normalizeForSpeech(spoken);
  if (!tNorm || !sNorm) return 0;
  if (tNorm === sNorm) return 100;

  const tWords = tNorm.split(" ");
  const sWords = sNorm.split(" ");
  const sSet = new Set(sWords);
  let matchedWords = 0;
  for (const w of tWords) {
    if (sSet.has(w)) {
      matchedWords += 1;
    } else if (
      sWords.some((sw) => levenshtein(w, sw) <= (w.length > 4 ? 1 : 0))
    ) {
      matchedWords += 0.85;
    }
  }
  const wordScore = (matchedWords / tWords.length) * 100;
  const maxLen = Math.max(tNorm.length, sNorm.length);
  const charScore = Math.max(0, (1 - levenshtein(tNorm, sNorm) / maxLen) * 100);
  return Math.round(Math.min(100, wordScore * 0.65 + charScore * 0.35));
}

export function PronunciationCheckButton({
  targetText,
  size = "xs",
  label,
}: {
  targetText: string;
  size?: "xs" | "sm";
  label?: string;
}) {
  const supported = useSyncExternalStore(
    () => () => {},
    () => getSpeechRecognitionCtor() !== null,
    () => false
  );

  const [listening, setListening] = useState(false);
  const [feedback, setFeedback] = useState<{
    score: number;
    transcript: string;
    passed: boolean;
  } | null>(null);

  const recRef = useRef<SpeechRecognitionInstanceLike | null>(null);
  const clearTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      try {
        recRef.current?.abort();
      } catch {
        // ignore
      }
      if (clearTimerRef.current !== null) {
        window.clearTimeout(clearTimerRef.current);
      }
    };
  }, []);

  if (!supported) return null;

  const stopListening = () => {
    try {
      recRef.current?.stop();
    } catch {
      // ignore
    }
    setListening(false);
  };

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (listening) {
      stopListening();
      return;
    }

    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) return;

    if (clearTimerRef.current !== null) {
      window.clearTimeout(clearTimerRef.current);
      clearTimerRef.current = null;
    }

    try {
      const rec = new Ctor();
      rec.lang = getSpeechPrefs().accent;
      rec.interimResults = false;
      rec.maxAlternatives = 2;
      rec.continuous = false;

      rec.onresult = (ev) => {
        const transcript = ev.results?.[0]?.[0]?.transcript?.trim() ?? "";
        if (!transcript) return;
        const score = computeSpeechSimilarity(targetText, transcript);
        const passed = score >= 78;
        setFeedback({ score, transcript, passed });
        if (passed) {
          recordStudyActivity(1);
          showToast(`Pronunciation matched (${score}%)`, "success");
        }
        clearTimerRef.current = window.setTimeout(() => {
          setFeedback(null);
        }, 5500);
      };

      rec.onerror = (ev) => {
        setListening(false);
        if (ev?.error === "not-allowed") {
          showToast("Microphone permission denied", "warn");
        } else if (ev?.error && ev.error !== "no-speech" && ev.error !== "aborted") {
          showToast("Speech check unavailable right now", "warn");
        }
      };

      rec.onend = () => {
        setListening(false);
        recRef.current = null;
      };

      recRef.current = rec;
      setFeedback(null);
      setListening(true);
      rec.start();
    } catch {
      setListening(false);
      showToast("Could not start microphone", "warn");
    }
  };

  return (
    <span className="print-hidden inline-flex items-center gap-1.5">
      <button
        type="button"
        onClick={handleToggle}
        title={
          listening
            ? "Stop listening"
            : label ?? "Practice speaking aloud (Mic check)"
        }
        aria-label={
          listening
            ? "Stop pronunciation check"
            : label ?? `Speak aloud: ${targetText}`
        }
        className={`inline-flex shrink-0 items-center justify-center rounded-lg border transition ${
          size === "xs" ? "h-6 w-6" : "h-7 w-7"
        } ${
          listening
            ? "border-rose-500/60 bg-rose-500/15 text-rose-700 animate-pulse dark:text-rose-300"
            : feedback?.passed
              ? "border-emerald-500/45 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300"
              : "border-line bg-surface-inset text-ink-muted hover:border-line-strong hover:text-ink"
        }`}
      >
        {listening ? (
          <MicOff className={size === "xs" ? "h-3 w-3" : "h-3.5 w-3.5"} />
        ) : feedback?.passed ? (
          <Check className={size === "xs" ? "h-3 w-3" : "h-3.5 w-3.5"} />
        ) : (
          <Mic className={size === "xs" ? "h-3 w-3" : "h-3.5 w-3.5"} />
        )}
      </button>

      {feedback && (
        <span
          title={`Heard: "${feedback.transcript}"`}
          className={`inline-flex max-w-[160px] items-center gap-1 truncate rounded-md border px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
            feedback.passed
              ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
              : "border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-300"
          }`}
        >
          {feedback.passed ? (
            <span>{feedback.score}%</span>
          ) : (
            <>
              <RotateCcw className="h-2.5 w-2.5 shrink-0" />
              <span className="truncate">{feedback.score}% · {feedback.transcript}</span>
            </>
          )}
        </span>
      )}
    </span>
  );
}
