"use client";

import Link from "next/link";
import React, { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Languages,
  Lightbulb,
  Loader2,
  RotateCcw,
  Sparkles,
  Wand2,
} from "lucide-react";
import {
  TRANSLATION_ITEMS,
  type TranslationCategory,
} from "@/lib/translation-data";
import {
  evaluateTranslationOffline,
  type OfflineTranslationResult,
} from "@/lib/text-diff";
import { recordStudyActivity } from "@/lib/study-stats";
import { SpeakButton } from "./SpeakButton";
import { PronunciationCheckButton } from "./PronunciationCheckButton";
import { useLanguage } from "./LanguageProvider";
import { showToast } from "./StudioToast";

const TRANSLATION_DONE_KEY = "lexicon-translation-done-v1";

interface AiGradeResult {
  scoreOutOf10: number;
  verdictEn: string;
  verdictBn: string;
  naturalTranslation: string;
  fixes: { issue: string; suggestion: string; reasonBn: string }[];
  modelUsed?: string;
}

export function TranslationLab() {
  const { lang } = useLanguage();
  const [category, setCategory] = useState<TranslationCategory | "all">("all");
  const [index, setIndex] = useState(0);
  const [attempt, setAttempt] = useState("");
  const [showHints, setShowHints] = useState(false);
  const [showModel, setShowModel] = useState(false);

  const [offlineResult, setOfflineResult] =
    useState<OfflineTranslationResult | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiResult, setAiResult] = useState<AiGradeResult | null>(null);
  const [doneIds, setDoneIds] = useState<string[]>([]);

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const raw = localStorage.getItem(TRANSLATION_DONE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) setDoneIds(parsed);
        }
      } catch {
        // ignore
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const filtered = useMemo(
    () =>
      category === "all"
        ? TRANSLATION_ITEMS
        : TRANSLATION_ITEMS.filter((it) => it.category === category),
    [category]
  );

  const safeIdx = Math.min(index, Math.max(0, filtered.length - 1));
  const current = filtered[safeIdx] ?? TRANSLATION_ITEMS[0];

  const markDone = (itemId: string) => {
    setDoneIds((prev) => {
      if (prev.includes(itemId)) return prev;
      const next = [...prev, itemId];
      try {
        localStorage.setItem(TRANSLATION_DONE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const resetForCard = (nextIndex: number) => {
    setIndex(nextIndex);
    setAttempt("");
    setShowHints(false);
    setShowModel(false);
    setOfflineResult(null);
    setAiResult(null);
    setAiError(null);
  };

  const handleInstantCheck = () => {
    if (attempt.trim().length < 3) {
      showToast("Write your English translation first", "warn");
      return;
    }
    const res = evaluateTranslationOffline(
      attempt,
      [current.modelAnswer, ...current.alternatives],
      current.keywords
    );
    setOfflineResult(res);
    setShowModel(true);
    if (res.scorePct >= 65) {
      markDone(current.id);
      recordStudyActivity(1);
      showToast(`Instant score: ${res.scorePct}% (${res.gradeLabel})`, "success");
    } else {
      showToast(`Instant score: ${res.scorePct}% — compare with model below`);
    }
  };

  const handleAiGrade = async () => {
    if (attempt.trim().length < 3) {
      showToast("Write your English translation first", "warn");
      return;
    }
    setAiLoading(true);
    setAiError(null);
    try {
      const res = await fetch("/api/labs/translate-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bengali: current.bengali,
          userTranslation: attempt.trim(),
          modelAnswer: current.modelAnswer,
          grammarFocus: current.grammarFocus,
        }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        feedback?: AiGradeResult;
        modelUsed?: string;
        error?: string;
      };
      if (!res.ok || !json.ok || !json.feedback) {
        throw new Error(json.error || "AI grading unavailable.");
      }
      setAiResult({ ...json.feedback, modelUsed: json.modelUsed });
      setShowModel(true);
      if (json.feedback.scoreOutOf10 >= 7) {
        markDone(current.id);
        recordStudyActivity(1);
      }
      showToast(`AI Examiner: ${json.feedback.scoreOutOf10}/10`, "success");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "AI grading failed.";
      setAiError(msg);
      showToast(msg, "warn");
    } finally {
      setAiLoading(false);
    }
  };

  const isCurrentDone = doneIds.includes(current.id);

  return (
    <div className="studio-bento space-y-5 rounded-3xl p-5 sm:p-6">
      {/* Top Controls: Category Filter + Progress */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { key: "all" as const, en: `All (${TRANSLATION_ITEMS.length})`, bn: `সব (${TRANSLATION_ITEMS.length})` },
              { key: "board" as const, en: "Board (WBBSE/HS)", bn: "বোর্ড পরীক্ষা" },
              { key: "competitive" as const, en: "WBCS / PSC / SSC", bn: "WBCS / PSC" },
              { key: "passage" as const, en: "Short Passages", bn: "ছোট অনুচ্ছেদ" },
            ] as const
          ).map((c) => (
            <button
              key={c.key}
              type="button"
              onClick={() => {
                setCategory(c.key);
                resetForCard(0);
              }}
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                category === c.key
                  ? "studio-btn-primary border-transparent"
                  : "border-line bg-surface-inset text-ink-muted hover:text-ink"
              }`}
            >
              {lang === "bn" ? c.bn : c.en}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
          <span className="rounded-lg border border-line bg-surface-inset px-2.5 py-1 font-bold text-ink">
            {doneIds.length}/{TRANSLATION_ITEMS.length} mastered
          </span>
          <span>
            #{safeIdx + 1} of {filtered.length}
          </span>
        </div>
      </div>

      {/* Bengali Prompt Card */}
      <div className="rounded-2xl border border-line-strong bg-surface-inset p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-md bg-accent px-2 py-0.5 font-mono font-bold text-accent-fg">
              <Languages className="h-3 w-3" />
              বাংলা → EN
            </span>
            <span className="rounded-md border border-line-strong bg-surface px-2 py-0.5 font-mono font-bold text-ink">
              {current.cefr}
            </span>
            <span className="rounded-md border border-line bg-surface px-2 py-0.5 font-mono text-ink-muted">
              {current.examTag}
            </span>
            {isCurrentDone && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 font-semibold text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-3 w-3" />
                Practiced
              </span>
            )}
          </div>

          <Link
            href={current.chapterHref}
            className="inline-flex items-center gap-1 font-semibold text-ink-muted hover:text-ink"
          >
            <span>{current.chapterLabel}</span>
            <ArrowUpRight className="h-3 w-3" />
          </Link>
        </div>

        <div className="mt-4 flex items-start justify-between gap-3">
          <p className="text-lg font-bold leading-relaxed text-ink sm:text-xl">
            {current.bengali}
          </p>
          <SpeakButton text={current.bengali} speechLang="bn" size="sm" />
        </div>

        <p className="mt-2 font-mono text-[11px] text-ink-muted">
          Focus: {current.grammarFocus}
        </p>

        {/* Toggleable Vocab Hints */}
        <div className="mt-3">
          <button
            type="button"
            onClick={() => setShowHints((v) => !v)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted hover:text-ink"
          >
            <Lightbulb className="h-3.5 w-3.5" />
            <span>
              {showHints ? "Hide Vocabulary Hints" : "Show Vocabulary Hints"}
            </span>
          </button>
          {showHints && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {current.vocabHints.map((vh, i) => (
                <span
                  key={i}
                  className="rounded-lg border border-line bg-surface px-2.5 py-1 text-xs text-ink-body"
                >
                  <strong className="text-ink">{vh.bn}</strong> = {vh.en}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Student Translation Input */}
      <div className="space-y-3">
        <textarea
          rows={current.category === "passage" ? 4 : 2}
          value={attempt}
          onChange={(e) => setAttempt(e.target.value)}
          placeholder="Type your English translation here..."
          aria-label="Your English translation"
          className="w-full rounded-2xl border border-line-strong bg-bg p-4 text-sm leading-relaxed text-ink outline-none transition placeholder:text-ink-muted focus:border-accent"
        />

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleInstantCheck}
              disabled={attempt.trim().length < 3}
              className="studio-btn-primary inline-flex h-10 items-center gap-1.5 rounded-xl px-4 text-xs font-semibold transition disabled:opacity-45"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Instant Check</span>
            </button>

            <button
              type="button"
              onClick={() => void handleAiGrade()}
              disabled={aiLoading || attempt.trim().length < 3}
              className="studio-btn-secondary inline-flex h-10 items-center gap-1.5 rounded-xl px-4 text-xs font-semibold transition disabled:opacity-45"
            >
              {aiLoading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Wand2 className="h-3.5 w-3.5" />
              )}
              <span>AI Examiner Grade</span>
            </button>

            <button
              type="button"
              onClick={() => setShowModel((v) => !v)}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-line bg-surface-inset px-3.5 text-xs font-semibold text-ink-body hover:border-line-strong hover:text-ink"
            >
              {showModel ? (
                <EyeOff className="h-3.5 w-3.5" />
              ) : (
                <Eye className="h-3.5 w-3.5" />
              )}
              <span>{showModel ? "Hide Model" : "Reveal Model"}</span>
            </button>
          </div>

          {attempt && (
            <button
              type="button"
              onClick={() => {
                setAttempt("");
                setOfflineResult(null);
                setAiResult(null);
                setAiError(null);
              }}
              className="inline-flex h-9 items-center gap-1 rounded-lg px-2.5 text-xs font-medium text-ink-muted hover:text-ink"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Offline Instant Check Result */}
      {offlineResult && (
        <div className="rounded-2xl border border-line bg-surface-inset p-4 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="font-mono text-base font-bold text-ink">
                {offlineResult.scorePct}%
              </span>
              <span className="rounded-md bg-accent px-2 py-0.5 font-mono text-[10.5px] font-bold text-accent-fg">
                {offlineResult.gradeLabel}
              </span>
            </div>
            <span className="font-mono text-[10.5px] text-ink-muted">
              Offline Key-Concept Match
            </span>
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {offlineResult.matchedKeywords.map((kw) => (
              <span
                key={`ok-${kw}`}
                className="rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300"
              >
                ✓ {kw}
              </span>
            ))}
            {offlineResult.missingKeywords.map((kw) => (
              <span
                key={`miss-${kw}`}
                className="rounded-full border border-amber-500/35 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 dark:text-amber-200"
              >
                Missing: {kw}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* AI Examiner Feedback */}
      {aiError && (
        <div className="flex items-start gap-2 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-300">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{aiError}</span>
        </div>
      )}

      {aiResult && (
        <div className="rounded-2xl border border-line-strong bg-surface-inset p-4 text-xs space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 font-bold text-ink">
                <Sparkles className="h-3.5 w-3.5" />
                AI Examiner Score:
              </span>
              <span className="rounded-md bg-accent px-2 py-0.5 font-mono font-bold text-accent-fg">
                {aiResult.scoreOutOf10}/10
              </span>
            </div>
            {aiResult.modelUsed && (
              <span className="font-mono text-[10px] text-ink-muted">
                {aiResult.modelUsed}
              </span>
            )}
          </div>

          <p className="leading-relaxed text-ink">{aiResult.verdictEn}</p>
          {lang !== "en" && aiResult.verdictBn && (
            <p className="leading-relaxed text-ink-muted">{aiResult.verdictBn}</p>
          )}

          {aiResult.fixes.length > 0 && (
            <ul className="space-y-1.5 border-t border-line pt-2.5">
              {aiResult.fixes.map((f, i) => (
                <li key={i} className="rounded-lg bg-surface p-2.5">
                  <span className="text-rose-700 line-through dark:text-rose-300">
                    {f.issue}
                  </span>{" "}
                  →{" "}
                  <strong className="text-emerald-700 dark:text-emerald-300">
                    {f.suggestion}
                  </strong>
                  {f.reasonBn && (
                    <span className="mt-0.5 block text-[11px] text-ink-muted">
                      {f.reasonBn}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          )}

          {aiResult.naturalTranslation && (
            <div className="rounded-xl border border-line bg-surface p-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                Natural Examiner Version
              </span>
              <p className="mt-1 font-medium text-ink">
                {aiResult.naturalTranslation}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Model Answer Card */}
      {showModel && (
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.06] p-4 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[10.5px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              Model English Translation
            </span>
            <div className="flex items-center gap-1">
              <SpeakButton text={current.modelAnswer} size="xs" />
              <PronunciationCheckButton
                targetText={current.modelAnswer}
                size="xs"
              />
            </div>
          </div>
          <p className="mt-1.5 text-sm font-semibold leading-relaxed text-ink">
            {current.modelAnswer}
          </p>
          {current.alternatives.length > 0 && (
            <div className="mt-2.5 border-t border-emerald-500/20 pt-2 text-ink-body">
              <span className="font-semibold text-ink-muted">
                Also acceptable:
              </span>
              <ul className="mt-1 space-y-1">
                {current.alternatives.map((alt, i) => (
                  <li key={i}>• {alt}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Prev / Next Bar */}
      <div className="flex items-center justify-between gap-2 border-t border-line pt-4 text-xs">
        <button
          type="button"
          disabled={safeIdx === 0}
          onClick={() => resetForCard(Math.max(0, safeIdx - 1))}
          className="studio-btn-secondary inline-flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold disabled:opacity-40"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Previous</span>
        </button>

        <span className="font-mono text-ink-muted">
          Prompt {safeIdx + 1} / {filtered.length}
        </span>

        <button
          type="button"
          disabled={safeIdx >= filtered.length - 1}
          onClick={() => resetForCard(Math.min(filtered.length - 1, safeIdx + 1))}
          className="studio-btn-secondary inline-flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold disabled:opacity-40"
        >
          <span>Next</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
