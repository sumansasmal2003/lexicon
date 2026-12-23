"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Sparkles,
  Wand2,
  X,
} from "lucide-react";
import { useLanguage } from "../LanguageProvider";
import { showToast } from "../StudioToast";

interface EvaluationData {
  overallScore: number;
  gradeBand: string;
  cefrEstimate: string;
  wordCount: number;
  wordCountVerdict: { en: string; bn: string };
  summary: { en: string; bn: string };
  rubricScores: {
    criterion: string;
    weight: string;
    scoreOutOf10: number;
    feedback: { en: string; bn: string };
  }[];
  grammarFixes: {
    original: string;
    corrected: string;
    reason: { en: string; bn: string };
  }[];
  strengths: { en: string; bn: string }[];
  improvements: { en: string; bn: string }[];
  upgradedSample: string;
  modelUsed: string;
}

export function WritingAiFeedbackPanel({
  slug,
  draft,
  promptTitle,
  promptText,
}: {
  slug: string;
  draft: string;
  promptTitle?: string;
  promptText?: string;
}) {
  const { lang } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<EvaluationData | null>(null);

  const handleEvaluate = async () => {
    if (draft.trim().length < 25) {
      showToast("Write at least 25 characters first", "warn");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/writing/${slug}/evaluate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ draft, promptTitle, promptText }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok || !json.evaluation) {
        throw new Error(json.error || "Gemini AI evaluation failed.");
      }
      setResult(json.evaluation as EvaluationData);
      showToast(
        `Evaluated: ${json.evaluation.overallScore}/100 (${json.evaluation.gradeBand})`,
        "success"
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Evaluation failed.";
      setError(msg);
      showToast(msg, "warn");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="print-hidden mt-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface-inset p-3.5">
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 text-xs font-bold text-ink">
            <Sparkles className="h-3.5 w-3.5" />
            <span>
              {lang === "bn"
                ? "Gemini AI রুব্রিক মূল্যায়ন"
                : "Gemini AI Rubric Evaluation"}
            </span>
          </p>
          <p className="mt-0.5 text-[11px] text-ink-muted">
            {lang === "bn"
              ? "আপনার ড্রাফট ফরম্যাট, গ্রামার ও নম্বর বণ্টন অনুযায়ী যাচাই করুন।"
              : "Scores your draft against this exact format's rubric, word limit & grammar rules."}
          </p>
        </div>

        <button
          type="button"
          disabled={loading || draft.trim().length < 25}
          onClick={() => void handleEvaluate()}
          className="studio-btn-primary inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl px-4 text-xs font-semibold transition disabled:opacity-45"
        >
          {loading ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              <span>Evaluating...</span>
            </>
          ) : (
            <>
              <Wand2 className="h-3.5 w-3.5" />
              <span>
                {result
                  ? lang === "bn"
                    ? "পুনরায় যাচাই করুন"
                    : "Re-evaluate with Gemini"
                  : lang === "bn"
                    ? "AI দিয়ে যাচাই করুন"
                    : "Evaluate with Gemini AI"}
              </span>
            </>
          )}
        </button>
      </div>

      {error && (
        <div className="flex items-start gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-300">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {result && (
        <div className="studio-bento space-y-5 rounded-2xl p-5 text-xs">
          {/* Score Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 flex-col items-center justify-center rounded-2xl border border-line-strong bg-surface-inset font-mono">
                <span className="text-lg font-bold leading-none tabular-nums text-ink">
                  {result.overallScore}
                </span>
                <span className="text-[10px] text-ink-muted">/100</span>
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded-md bg-accent px-2 py-0.5 font-mono text-[11px] font-bold text-accent-fg">
                    Grade {result.gradeBand}
                  </span>
                  <span className="rounded-md border border-line bg-surface-inset px-2 py-0.5 font-mono text-[11px] font-medium text-ink">
                    Est. {result.cefrEstimate}
                  </span>
                  <span className="font-mono text-[10px] text-ink-muted">
                    {result.modelUsed}
                  </span>
                </div>
                <p className="mt-1.5 leading-relaxed text-ink-body">
                  {lang === "bn" ? result.summary.bn : result.summary.en}
                </p>
                {lang === "both" && result.summary.bn && (
                  <p className="mt-0.5 text-ink-muted">{result.summary.bn}</p>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setResult(null)}
              aria-label="Close evaluation"
              className="rounded-lg p-1.5 text-ink-muted hover:bg-tint-hover hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Rubric Breakdown */}
          {result.rubricScores.length > 0 && (
            <div className="space-y-2.5">
              <h3 className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-ink-muted">
                Rubric Breakdown
              </h3>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {result.rubricScores.map((r, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-line bg-surface-inset p-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-ink">
                        {r.criterion}
                        {r.weight && (
                          <span className="ml-1 font-mono text-[10px] text-ink-muted">
                            ({r.weight})
                          </span>
                        )}
                      </span>
                      <span className="font-mono font-bold tabular-nums text-ink">
                        {r.scoreOutOf10}/10
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-surface">
                      <div
                        style={{ width: `${r.scoreOutOf10 * 10}%` }}
                        className="h-full rounded-full bg-accent"
                      />
                    </div>
                    <p className="mt-1.5 leading-relaxed text-ink-muted">
                      {lang === "bn" ? r.feedback.bn : r.feedback.en}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Grammar Fixes */}
          {result.grammarFixes.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-ink-muted">
                Specific Fixes ({result.grammarFixes.length})
              </h3>
              <div className="space-y-2">
                {result.grammarFixes.map((fix, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-line bg-surface-inset p-3"
                  >
                    <p className="text-rose-700 line-through dark:text-rose-300">
                      {fix.original}
                    </p>
                    <p className="mt-0.5 font-medium text-emerald-700 dark:text-emerald-300">
                      → {fix.corrected}
                    </p>
                    <p className="mt-1 text-ink-muted">
                      {lang === "bn" ? fix.reason.bn : fix.reason.en}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Strengths & Improvements */}
          <div className="grid gap-3 sm:grid-cols-2">
            {result.strengths.length > 0 && (
              <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] p-3.5">
                <h4 className="mb-2 flex items-center gap-1.5 font-bold text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Strengths
                </h4>
                <ul className="space-y-1.5 text-ink-body">
                  {result.strengths.map((s, i) => (
                    <li key={i}>• {lang === "bn" ? s.bn : s.en}</li>
                  ))}
                </ul>
              </div>
            )}

            {result.improvements.length > 0 && (
              <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-3.5">
                <h4 className="mb-2 font-bold text-amber-700 dark:text-amber-300">
                  Next Improvements
                </h4>
                <ul className="space-y-1.5 text-ink-body">
                  {result.improvements.map((imp, i) => (
                    <li key={i}>• {lang === "bn" ? imp.bn : imp.en}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Upgraded Rewrite */}
          {result.upgradedSample && (
            <div className="rounded-xl border border-line-strong bg-surface-inset p-4">
              <h4 className="mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-ink-muted">
                Polished Rewrite Suggestion
              </h4>
              <p className="whitespace-pre-line leading-relaxed text-ink">
                {result.upgradedSample}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
