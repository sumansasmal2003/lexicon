"use client";

import Link from "next/link";
import React, { useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  GitCompare,
  Loader2,
  RotateCcw,
  ScanSearch,
  Sparkles,
  Wand2,
} from "lucide-react";
import type { SentenceAnalysisResult } from "@/lib/checker-rules";
import { computeWordDiff } from "@/lib/text-diff";
import { recordStudyActivity } from "@/lib/study-stats";
import { SpeakButton, VoiceControlsBar } from "./SpeakButton";
import { PronunciationCheckButton } from "./PronunciationCheckButton";
import { useLanguage } from "./LanguageProvider";
import { showToast } from "./StudioToast";
import { StudioCornerTicks, StudioPageGraphic } from "./StudioGraphics";

const SAMPLE_SENTENCES: { label: string; text: string }[] = [
  {
    label: "Past Tense + Preposition",
    text: "Yesterday I didn't went to school because we discussed about the exam since two hours.",
  },
  {
    label: "WBCS Exam Traps",
    text: "Despite of being an university topper, he couldn't cope up with the stress and returned back home.",
  },
  {
    label: "Agreement & Comparison",
    text: "She don't think this book is more better than the one I have wrote last year.",
  },
  {
    label: "Appropriate Prepositions",
    text: "My cousin is very good in mathematics and she is married with a doctor.",
  },
  {
    label: "Complex Clause Check",
    text: "No sooner had we reached the station than the train left, leaving all of us surprised.",
  },
];

export function SentenceCheckerStudio() {
  const { lang } = useLanguage();
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);
  const [result, setResult] = useState<SentenceAnalysisResult | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const wordCount = useMemo(() => {
    const clean = input.trim();
    return clean ? clean.split(/\s+/).length : 0;
  }, [input]);

  const diffTokens = useMemo(() => {
    if (!result) return [];
    return computeWordDiff(result.originalText, result.correctedText);
  }, [result]);

  const handleAnalyze = async (overrideText?: string) => {
    const target = (overrideText ?? input).trim();
    if (target.length < 3) {
      showToast("Enter an English sentence first", "warn");
      return;
    }
    if (overrideText !== undefined) {
      setInput(overrideText);
    }
    setLoading(true);
    setError(null);
    setWarning(null);
    try {
      const res = await fetch("/api/checker/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: target }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        analysis?: SentenceAnalysisResult;
        warning?: string;
        error?: string;
      };
      if (!res.ok || !json.ok || !json.analysis) {
        throw new Error(json.error || "Could not analyze sentence.");
      }
      setResult(json.analysis);
      if (json.warning) setWarning(json.warning);
      recordStudyActivity(1);
      showToast(
        json.analysis.isCorrect
          ? "Looks grammatically sound!"
          : `Found ${json.analysis.issues.length} grammar point(s)`,
        "success"
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Analysis failed.";
      setError(msg);
      showToast(msg, "warn");
    } finally {
      setLoading(false);
    }
  };

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      showToast("Copied to clipboard", "success");
      window.setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      showToast("Clipboard unavailable", "warn");
    }
  };

  return (
    <main className="mx-auto max-w-5xl px-4 pb-24 pt-8 sm:px-6 lg:py-12">
      {/* Hero Header */}
      <header className="studio-bento relative overflow-hidden rounded-3xl p-6 sm:p-8">
        <StudioCornerTicks />
        <StudioPageGraphic
          variant="checker"
          className="pointer-events-none absolute -right-6 -top-4 hidden h-48 w-68 opacity-50 lg:block"
        />
        <div className="relative z-10 flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface-inset px-3.5 py-1 text-xs font-semibold text-ink">
              <ScanSearch className="h-3.5 w-3.5" />
              <span>
                {lang === "bn"
                  ? "AI বাক্য বিশ্লেষক ও গ্রামার চেকার"
                  : "AI Sentence Analyzer & Grammar Checker"}
              </span>
            </div>
            <h1 className="text-2xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">
              {lang === "bn"
                ? "যেকোনো ইংরেজি বাক্যের ভুল, Tense ও গঠন যাচাই করুন।"
                : "Inspect any sentence for grammar, tense & clause rules."}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {lang === "bn"
                ? "বাক্য বা ছোট অনুচ্ছেদ লিখুন—ভুলের তুলনা, বাংলা ব্যাখ্যা, Part of Speech বিশ্লেষণ এবং সংশ্লিষ্ট Lexicon অধ্যায়ের সরাসরি লিংক পান।"
                : "Paste any English sentence or paragraph to get inline diff highlights, tense/voice anatomy, bilingual explanations, and direct links to the exact Lexicon chapter."}
            </p>
          </div>

          <div className="w-full sm:w-auto">
            <VoiceControlsBar compact />
          </div>
        </div>

        {/* Input Editor */}
        <div className="mt-6 space-y-3">
          <textarea
            rows={4}
            maxLength={1200}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              lang === "bn"
                ? "এখানে আপনার ইংরেজি বাক্য বা ছোট অনুচ্ছেদ লিখুন..."
                : "Paste or type any English sentence or short paragraph here..."
            }
            aria-label="English sentence to analyze"
            className="w-full rounded-2xl border border-line-strong bg-surface-inset p-4 text-sm leading-relaxed text-ink outline-none transition placeholder:text-ink-muted focus:border-accent"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-ink-muted">
              <span>{wordCount} words</span>
              <span>·</span>
              <span>{input.length}/1200 chars</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {input.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setInput("");
                    setResult(null);
                    setError(null);
                    setWarning(null);
                  }}
                  className="studio-btn-secondary inline-flex h-10 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Clear</span>
                </button>
              )}

              <button
                type="button"
                disabled={loading || input.trim().length < 3}
                onClick={() => void handleAnalyze()}
                className="studio-btn-primary inline-flex h-10 items-center gap-2 rounded-xl px-5 text-xs font-semibold transition disabled:opacity-45"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <>
                    <Wand2 className="h-3.5 w-3.5" />
                    <span>
                      {lang === "bn"
                        ? "বাক্য বিশ্লেষণ করুন"
                        : "Analyze & Check Grammar"}
                    </span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Quick Exam-Trap Samples */}
          <div className="flex flex-wrap items-center gap-1.5 border-t border-line pt-3 text-[11px]">
            <span className="font-semibold text-ink-muted">Try a sample:</span>
            {SAMPLE_SENTENCES.map((s) => (
              <button
                key={s.label}
                type="button"
                onClick={() => void handleAnalyze(s.text)}
                className="rounded-full border border-line bg-surface-inset px-2.5 py-1 font-medium text-ink-body transition hover:border-line-strong hover:text-ink"
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {error && (
        <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-rose-500/40 bg-rose-500/10 p-4 text-xs text-rose-800 dark:text-rose-200">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {warning && (
        <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-amber-500/35 bg-amber-500/10 p-3.5 text-xs text-amber-900 dark:text-amber-200">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{warning}</span>
        </div>
      )}

      {/* Results Bento */}
      {result && (
        <div className="mt-6 space-y-5">
          {/* 1. Score + Summary + Sentence Anatomy */}
          <section className="studio-bento rounded-3xl p-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
              <div className="flex items-start gap-4">
                <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl border border-line-strong bg-surface-inset font-mono">
                  <span className="text-xl font-bold leading-none tabular-nums text-ink">
                    {result.accuracyScore}
                  </span>
                  <span className="text-[10px] text-ink-muted">/100</span>
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        result.isCorrect
                          ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                          : "bg-amber-500/15 text-amber-800 dark:text-amber-200"
                      }`}
                    >
                      {result.isCorrect ? (
                        <CheckCircle2 className="h-3 w-3" />
                      ) : (
                        <Sparkles className="h-3 w-3" />
                      )}
                      {result.isCorrect
                        ? "Grammatically Sound"
                        : `${result.issues.length} Issue${result.issues.length === 1 ? "" : "s"} Found`}
                    </span>
                    <span className="rounded-md border border-line bg-surface-inset px-2 py-0.5 font-mono text-[10.5px] font-bold text-ink">
                      Est. {result.cefrEstimate}
                    </span>
                    <span className="font-mono text-[10px] text-ink-muted">
                      {result.mode === "gemini"
                        ? result.modelUsed || "Gemini AI"
                        : "Local Rule Scanner"}
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-ink">
                    {lang === "bn"
                      ? result.summary.bn || result.summary.en
                      : result.summary.en}
                  </p>
                  {lang === "both" && result.summary.bn && (
                    <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                      {result.summary.bn}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Sentence Structure Anatomy Strip */}
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-line bg-surface-inset p-3.5">
                <span className="text-[10.5px] font-bold uppercase tracking-wider text-ink-muted">
                  Tense &amp; Aspect
                </span>
                <p className="mt-1 text-xs font-bold text-ink">
                  {result.structure.tense}
                </p>
              </div>
              <div className="rounded-2xl border border-line bg-surface-inset p-3.5">
                <span className="text-[10.5px] font-bold uppercase tracking-wider text-ink-muted">
                  Voice
                </span>
                <p className="mt-1 text-xs font-bold text-ink">
                  {result.structure.voice}
                </p>
              </div>
              <div className="rounded-2xl border border-line bg-surface-inset p-3.5">
                <span className="text-[10.5px] font-bold uppercase tracking-wider text-ink-muted">
                  Sentence Type
                </span>
                <p className="mt-1 text-xs font-bold text-ink">
                  {result.structure.sentenceType}
                </p>
              </div>
            </div>

            {(result.structure.clauseSummaryEn ||
              result.structure.clauseSummaryBn) && (
              <div className="mt-3 rounded-2xl border border-line bg-surface-inset/60 p-3.5 text-xs">
                <span className="text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                  Clause Breakdown
                </span>
                {result.structure.clauseSummaryEn && (
                  <p className="mt-1 leading-relaxed text-ink-body">
                    {result.structure.clauseSummaryEn}
                  </p>
                )}
                {lang !== "en" && result.structure.clauseSummaryBn && (
                  <p className="mt-0.5 leading-relaxed text-ink-muted">
                    {result.structure.clauseSummaryBn}
                  </p>
                )}
              </div>
            )}
          </section>

          {/* 2. Inline Word-Level Visual Diff + Clean Corrected & Natural Upgrade */}
          <section className="studio-bento space-y-4 rounded-3xl p-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-ink-muted">
              <GitCompare className="h-3.5 w-3.5 text-ink" />
              <span>Visual Word-by-Word Correction</span>
            </div>

            {/* Inline Diff Box */}
            <div className="rounded-2xl border border-line bg-surface-inset p-4 text-sm leading-8">
              {diffTokens.map((tok, i) => {
                if (tok.type === "equal") {
                  return (
                    <span key={i} className="text-ink">
                      {tok.text}{" "}
                    </span>
                  );
                }
                if (tok.type === "remove") {
                  return (
                    <span
                      key={i}
                      className="mr-1 inline-block rounded bg-rose-500/15 px-1.5 py-0.5 text-rose-700 line-through dark:text-rose-300"
                    >
                      {tok.text}
                    </span>
                  );
                }
                return (
                  <span
                    key={i}
                    className="mr-1 inline-block rounded bg-emerald-500/15 px-1.5 py-0.5 font-semibold text-emerald-800 dark:text-emerald-200"
                  >
                    {tok.text}
                  </span>
                );
              })}
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              {/* Corrected Text */}
              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.05] p-4">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                    Corrected Sentence
                  </span>
                  <div className="flex items-center gap-1">
                    <SpeakButton text={result.correctedText} size="xs" />
                    <PronunciationCheckButton
                      targetText={result.correctedText}
                      size="xs"
                    />
                    <button
                      type="button"
                      onClick={() => void copyText("corr", result.correctedText)}
                      aria-label="Copy corrected text"
                      className="inline-flex h-6 w-6 items-center justify-center rounded-lg border border-line bg-surface text-ink-muted hover:text-ink"
                    >
                      {copiedKey === "corr" ? (
                        <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                    </button>
                  </div>
                </div>
                <p className="text-sm font-medium leading-relaxed text-ink">
                  {result.correctedText}
                </p>
              </div>

              {/* Natural / Fluent Upgrade */}
              <div className="rounded-2xl border border-line-strong bg-surface-inset p-4">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-ink-muted">
                    Fluent / Exam-Grade Upgrade
                  </span>
                  <div className="flex items-center gap-1">
                    <SpeakButton text={result.naturalUpgrade} size="xs" />
                    <button
                      type="button"
                      onClick={() => void copyText("upg", result.naturalUpgrade)}
                      aria-label="Copy upgraded text"
                      className="inline-flex h-6 w-6 items-center justify-center rounded-lg border border-line bg-surface text-ink-muted hover:text-ink"
                    >
                      {copiedKey === "upg" ? (
                        <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                    </button>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-ink">
                  {result.naturalUpgrade}
                </p>
              </div>
            </div>
          </section>

          {/* 3. Grammar Issues with Direct Lexicon Chapter Links */}
          {result.issues.length > 0 && (
            <section className="studio-bento rounded-3xl p-6">
              <h2 className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-ink-muted">
                <BookOpen className="h-3.5 w-3.5 text-ink" />
                <span>
                  Rule-by-Rule Diagnostics ({result.issues.length})
                </span>
              </h2>

              <div className="space-y-3">
                {result.issues.map((issue, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-line bg-surface-inset p-4 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-md bg-accent px-2 py-0.5 font-mono text-[10.5px] font-bold text-accent-fg">
                        {issue.category}
                      </span>
                      <Link
                        href={issue.chapter.href}
                        className="inline-flex items-center gap-1 rounded-full border border-line-strong bg-surface px-2.5 py-1 text-[11px] font-semibold text-ink transition hover:bg-tint-hover"
                      >
                        <span>
                          Study Ch. {issue.chapter.number}:{" "}
                          {lang === "bn"
                            ? issue.chapter.titleBn
                            : issue.chapter.titleEn}
                        </span>
                        <ArrowUpRight className="h-3 w-3 shrink-0" />
                      </Link>
                    </div>

                    {(issue.original || issue.corrected) && (
                      <div className="mt-2.5 flex flex-wrap items-center gap-2 font-mono text-xs">
                        {issue.original && (
                          <span className="rounded bg-rose-500/12 px-2 py-0.5 text-rose-700 line-through dark:text-rose-300">
                            {issue.original}
                          </span>
                        )}
                        <span className="text-ink-muted">→</span>
                        {issue.corrected && (
                          <span className="rounded bg-emerald-500/12 px-2 py-0.5 font-bold text-emerald-700 dark:text-emerald-300">
                            {issue.corrected}
                          </span>
                        )}
                      </div>
                    )}

                    {issue.explanationEn && (
                      <p className="mt-2 leading-relaxed text-ink-body">
                        {issue.explanationEn}
                      </p>
                    )}
                    {lang !== "en" && issue.explanationBn && (
                      <p className="mt-1 leading-relaxed text-ink-muted">
                        {issue.explanationBn}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 4. Part-of-Speech & Syntactic Role Breakdown */}
          {result.tokens.length > 0 && (
            <section className="studio-bento rounded-3xl p-6">
              <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-ink-muted">
                Part-of-Speech &amp; Syntactic Role Breakdown
              </h2>
              <div className="flex flex-wrap gap-2">
                {result.tokens.map((tok, idx) => (
                  <div
                    key={`${tok.word}-${idx}`}
                    className="flex flex-col rounded-xl border border-line bg-surface-inset px-3 py-2"
                  >
                    <span className="text-xs font-bold text-ink">
                      {tok.word}
                    </span>
                    <span className="mt-0.5 font-mono text-[10px] font-semibold text-ink-body">
                      {tok.pos}
                    </span>
                    {tok.role && (
                      <span className="text-[10px] text-ink-muted">
                        {tok.role}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </main>
  );
}
