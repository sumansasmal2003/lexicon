"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Headphones,
  Info,
  RotateCcw,
  Square,
  Volume2,
} from "lucide-react";
import {
  DICTATION_ITEMS,
  type DictationCategory,
  type DictationItem,
} from "@/lib/dictation-data";
import {
  evaluateDictation,
  type DictationEvaluation,
} from "@/lib/text-diff";
import { speakTextWithPrefs } from "@/lib/speech-prefs";
import { getSavedVocab } from "@/lib/vocab-store";
import { recordStudyActivity } from "@/lib/study-stats";
import {
  SAVED_VOCAB_UPDATED_EVENT,
  USER_STATE_HYDRATED_EVENT,
} from "@/lib/user-sync";
import { VoiceControlsBar } from "./SpeakButton";
import { useLanguage } from "./LanguageProvider";
import { showToast } from "./StudioToast";

type SourceMode = DictationCategory | "all" | "vocab";

export function DictationLab() {
  const { lang } = useLanguage();
  const [source, setSource] = useState<SourceMode>("all");
  const [vocabDeckItems, setVocabDeckItems] = useState<DictationItem[]>([]);
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [speaking, setSpeaking] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [evaluation, setEvaluation] = useState<DictationEvaluation | null>(
    null
  );

  useEffect(() => {
    const syncVocab = () => {
      const saved = getSavedVocab();
      const mapped: DictationItem[] = saved.map((v, i) => ({
        id: `vocab-dic-${i}-${v.word}`,
        category: "exam-sentences",
        cefr: v.cefr === "A1" ? "A2" : v.cefr === "C2" ? "C1" : (v.cefr ?? "B1"),
        text: v.exampleEn?.trim() ? v.exampleEn.trim() : v.word,
        bn: v.meaningBn || v.meaningEn,
        focusTip: `From your Saved Vocab Deck: "${v.word}" (${v.partOfSpeech})`,
      }));
      setVocabDeckItems(mapped);
    };
    const id = window.setTimeout(syncVocab, 0);
    window.addEventListener(SAVED_VOCAB_UPDATED_EVENT, syncVocab);
    window.addEventListener(USER_STATE_HYDRATED_EVENT, syncVocab);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener(SAVED_VOCAB_UPDATED_EVENT, syncVocab);
      window.removeEventListener(USER_STATE_HYDRATED_EVENT, syncVocab);
    };
  }, []);

  const pool = useMemo(() => {
    if (source === "vocab") return vocabDeckItems;
    if (source === "all") return DICTATION_ITEMS;
    return DICTATION_ITEMS.filter((it) => it.category === source);
  }, [source, vocabDeckItems]);

  const safeIdx = Math.min(index, Math.max(0, pool.length - 1));
  const current = pool[safeIdx] ?? null;

  const stopAudio = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  }, []);

  const playCurrent = useCallback(
    (slow = false) => {
      if (!current) return;
      setSpeaking(true);
      speakTextWithPrefs(current.text, {
        lang: "en",
        rateOverride: slow ? 0.72 : undefined,
        onEnd: () => setSpeaking(false),
      });
    },
    [current]
  );

  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, [stopAudio]);

  // Ctrl+Space quick replay while typing
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.code === "Space") {
        e.preventDefault();
        playCurrent(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [playCurrent]);

  const switchCard = (nextIdx: number) => {
    stopAudio();
    setIndex(nextIdx);
    setTyped("");
    setRevealed(false);
    setEvaluation(null);
  };

  const handleCheck = () => {
    if (!current || !typed.trim()) {
      showToast("Listen and type what you heard first", "warn");
      return;
    }
    const res = evaluateDictation(current.text, typed);
    setEvaluation(res);
    setRevealed(true);
    if (res.accuracyPct >= 80) {
      recordStudyActivity(1);
      showToast(`Dictation accuracy: ${res.accuracyPct}%!`, "success");
    } else {
      showToast(`Accuracy: ${res.accuracyPct}% — review missed words below`);
    }
  };

  return (
    <div className="studio-bento space-y-5 rounded-3xl p-5 sm:p-6">
      {/* Top Filters + Voice Accent/Speed Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { key: "all" as const, label: `All (${DICTATION_ITEMS.length})` },
              { key: "everyday" as const, label: "Everyday" },
              { key: "homophones" as const, label: "Homophones" },
              { key: "exam-sentences" as const, label: "Exam Spellings" },
              { key: "punctuation" as const, label: "Punctuation" },
              {
                key: "vocab" as const,
                label: `My Vocab (${vocabDeckItems.length})`,
              },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                setSource(tab.key);
                switchCard(0);
              }}
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                source === tab.key
                  ? "studio-btn-primary border-transparent"
                  : "border-line bg-surface-inset text-ink-muted hover:text-ink"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <VoiceControlsBar compact />
      </div>

      {!current ? (
        <div className="rounded-2xl border border-line bg-surface-inset p-10 text-center">
          <p className="text-sm font-bold text-ink">
            No saved words in your Vocab Deck yet.
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            Save words from the A–Z Dictionary or switch back to the 24 curated exam dictation sentences.
          </p>
          <button
            type="button"
            onClick={() => {
              setSource("all");
              switchCard(0);
            }}
            className="studio-btn-primary mt-4 rounded-xl px-4 py-2 text-xs font-semibold"
          >
            Practice Curated Sentences
          </button>
        </div>
      ) : (
        <>
          {/* Audio Player Stage */}
          <div className="rounded-2xl border border-line-strong bg-surface-inset p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-accent px-2.5 py-0.5 font-mono text-[11px] font-bold text-accent-fg">
                  <Headphones className="h-3 w-3" />
                  Dictation #{safeIdx + 1} / {pool.length}
                </span>
                <span className="rounded-md border border-line bg-surface px-2 py-0.5 font-mono text-[10.5px] font-bold text-ink">
                  {current.cefr}
                </span>
              </div>
              <span className="font-mono text-[10.5px] text-ink-muted">
                Tip: press Ctrl+Space to replay
              </span>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => playCurrent(false)}
                className="studio-btn-primary inline-flex h-11 items-center gap-2 rounded-2xl px-5 text-xs font-semibold transition"
              >
                <Volume2 className="h-4 w-4" />
                <span>
                  {lang === "bn" ? "বাক্যটি শুনুন" : "Play Sentence"}
                </span>
              </button>

              <button
                type="button"
                onClick={() => playCurrent(true)}
                className="studio-btn-secondary inline-flex h-11 items-center gap-2 rounded-2xl px-4 text-xs font-semibold transition"
              >
                <Volume2 className="h-3.5 w-3.5" />
                <span>Slow (0.72×)</span>
              </button>

              {speaking && (
                <button
                  type="button"
                  onClick={stopAudio}
                  className="inline-flex h-11 items-center gap-1.5 rounded-2xl border border-rose-500/40 bg-rose-500/10 px-4 text-xs font-semibold text-rose-700 dark:text-rose-300"
                >
                  <Square className="h-3 w-3 fill-current" />
                  <span>Stop</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setRevealed((v) => !v)}
                className="ml-auto inline-flex h-10 items-center gap-1.5 rounded-xl border border-line bg-surface px-3 text-xs font-semibold text-ink-muted hover:text-ink"
              >
                {revealed ? (
                  <EyeOff className="h-3.5 w-3.5" />
                ) : (
                  <Eye className="h-3.5 w-3.5" />
                )}
                <span>{revealed ? "Hide Script" : "Peek Script"}</span>
              </button>
            </div>

            {revealed && (
              <div className="mt-4 rounded-xl border border-line bg-surface p-3.5 text-xs">
                <p className="text-sm font-semibold text-ink">{current.text}</p>
                {current.bn && (
                  <p className="mt-1 text-ink-muted">{current.bn}</p>
                )}
              </div>
            )}
          </div>

          {/* Typing Box */}
          <div className="space-y-3">
            <textarea
              rows={3}
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              placeholder="Listen carefully and type the exact sentence (including spelling & punctuation)..."
              aria-label="Dictation answer input"
              className="w-full rounded-2xl border border-line-strong bg-bg p-4 text-sm leading-relaxed text-ink outline-none transition placeholder:text-ink-muted focus:border-accent"
            />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={handleCheck}
                disabled={!typed.trim()}
                className="studio-btn-primary inline-flex h-10 items-center gap-1.5 rounded-xl px-5 text-xs font-semibold transition disabled:opacity-45"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Check Dictation</span>
              </button>

              {typed && (
                <button
                  type="button"
                  onClick={() => {
                    setTyped("");
                    setEvaluation(null);
                  }}
                  className="inline-flex h-9 items-center gap-1 rounded-lg px-2.5 text-xs font-medium text-ink-muted hover:text-ink"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Try Again</span>
                </button>
              )}
            </div>
          </div>

          {/* Word-by-Word Evaluation Diff */}
          {evaluation && (
            <div className="space-y-3 rounded-2xl border border-line bg-surface-inset p-4 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-lg font-bold text-ink">
                    {evaluation.accuracyPct}%
                  </span>
                  <span className="rounded-md bg-surface px-2 py-0.5 font-mono text-[11px] font-semibold text-ink-body">
                    {evaluation.matchedCount}/{evaluation.totalExpected} words
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-semibold ${
                      evaluation.punctuationMatch
                        ? "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300"
                        : "bg-amber-500/12 text-amber-800 dark:text-amber-200"
                    }`}
                  >
                    {evaluation.punctuationMatch
                      ? "Punctuation Exact"
                      : "Check Punctuation"}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 rounded-xl border border-line bg-surface p-3.5 text-sm leading-7">
                {evaluation.items.map((it, idx) => {
                  if (it.status === "correct") {
                    return (
                      <span
                        key={idx}
                        className="rounded bg-emerald-500/12 px-1.5 py-0.5 font-medium text-emerald-800 dark:text-emerald-200"
                      >
                        {it.expected}
                      </span>
                    );
                  }
                  if (it.status === "wrong") {
                    return (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 rounded bg-rose-500/12 px-1.5 py-0.5 text-xs"
                      >
                        <span className="text-rose-700 line-through dark:text-rose-300">
                          {it.typed}
                        </span>
                        <span className="font-bold text-emerald-700 dark:text-emerald-300">
                          {it.expected}
                        </span>
                      </span>
                    );
                  }
                  if (it.status === "missing") {
                    return (
                      <span
                        key={idx}
                        title="Missed word"
                        className="rounded border border-dashed border-rose-500/50 bg-rose-500/10 px-1.5 py-0.5 font-semibold text-rose-700 dark:text-rose-300"
                      >
                        +{it.expected}
                      </span>
                    );
                  }
                  return (
                    <span
                      key={idx}
                      title="Extra word"
                      className="rounded bg-amber-500/15 px-1.5 py-0.5 text-amber-800 line-through dark:text-amber-200"
                    >
                      {it.typed}
                    </span>
                  );
                })}
              </div>

              {current.focusTip && (
                <div className="flex items-start gap-2 rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-3 text-amber-950 dark:text-amber-100">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                  <span>{current.focusTip}</span>
                </div>
              )}
            </div>
          )}

          {/* Prev / Next Navigation */}
          <div className="flex items-center justify-between gap-2 border-t border-line pt-4 text-xs">
            <button
              type="button"
              disabled={safeIdx === 0}
              onClick={() => switchCard(Math.max(0, safeIdx - 1))}
              className="studio-btn-secondary inline-flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold disabled:opacity-40"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Previous</span>
            </button>

            <span className="font-mono text-ink-muted">
              Item {safeIdx + 1} / {pool.length}
            </span>

            <button
              type="button"
              disabled={safeIdx >= pool.length - 1}
              onClick={() => switchCard(Math.min(pool.length - 1, safeIdx + 1))}
              className="studio-btn-secondary inline-flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold disabled:opacity-40"
            >
              <span>Next</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
