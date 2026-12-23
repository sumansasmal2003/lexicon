"use client";

import React, { useMemo, useState } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  Quote,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";
import type {
  SerializedActivity,
  SerializedQuestion,
} from "@/lib/textbook-types";

const OPTION_LETTERS = ["A", "B", "C", "D", "E", "F"];

const ACTIVITY_LABELS: Record<SerializedActivity["type"], string> = {
  MCQ: "Multiple Choice",
  FILL_BLANKS: "Fill in the Blanks",
  TRUE_FALSE: "True / False",
  MATCHING: "Match the Columns",
  QA: "Questions & Answers",
  WORD_BOX: "Word Box",
  REARRANGE: "Rearrange Sentences",
  UNDERLINE: "Underline Exercise",
  UNDERLINE_CIRCLE: "Underline & Circle",
  CATEGORIZE: "Categorize",
  CAUSE_EFFECT: "Cause & Effect",
  CHART_FILL: "Complete the Chart",
};

function normalizeAns(val?: string): string {
  return (val ?? "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/[.。]+$/, "");
}

/**
 * Matches MCQ correct answers reliably whether DB stores full option text,
 * option letter ("A", "b)", "(c)"), or 0/1-based index.
 */
function isMcqOptionCorrect(
  option: string,
  optionIdx: number,
  correctAnswer: string
): boolean {
  const normOpt = normalizeAns(option);
  const normAns = normalizeAns(correctAnswer);
  if (!normAns) return false;
  if (normOpt === normAns) return true;

  const letterMatch = normAns.match(/^\(?([a-f])\)?[.)]?$/);
  if (letterMatch) {
    const targetIdx = letterMatch[1].charCodeAt(0) - 97;
    if (targetIdx === optionIdx) return true;
  }

  // Handle "A. option text" prefix mismatch
  const strippedOpt = normOpt.replace(/^\(?[a-f0-9]\)?[.)]\s*/, "");
  const strippedAns = normAns.replace(/^\(?[a-f0-9]\)?[.)]\s*/, "");
  return Boolean(strippedAns && strippedOpt === strippedAns);
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Highlights target answer phrase(s) inline for UNDERLINE / UNDERLINE_CIRCLE activities.
 */
function HighlightedUnderlineSentence({
  sentence,
  answer,
  revealed,
}: {
  sentence: string;
  answer: string;
  revealed: boolean;
}) {
  if (!revealed || !answer.trim()) {
    return <>{sentence}</>;
  }

  // Split potential comma/slash separated answer tokens
  const targets = answer
    .split(/[,;/|]+/)
    .map((t) =>
      t
        .replace(/^(underline|circle|ans|answer)\s*[:\-]\s*/i, "")
        .trim()
    )
    .filter((t) => t.length >= 2)
    .sort((a, b) => b.length - a.length);

  if (targets.length === 0) return <>{sentence}</>;

  const regex = new RegExp(`(${targets.map(escapeRegExp).join("|")})`, "gi");
  const parts = sentence.split(regex);

  return (
    <>
      {parts.map((part, i) => {
        const matched = targets.some(
          (t) => t.toLowerCase() === part.toLowerCase()
        );
        return matched ? (
          <mark
            key={i}
            className="rounded-xs bg-accent-soft px-1 py-0.5 font-bold text-accent-text underline decoration-accent decoration-2 underline-offset-4"
          >
            {part}
          </mark>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        );
      })}
    </>
  );
}

/**
 * Renders fill-in-the-blank underscores cleanly as styled inline pills.
 */
function BlankSentence({ text }: { text: string }) {
  const parts = text.split(/(_{2,}|\.{3,})/g);
  return (
    <>
      {parts.map((part, idx) =>
        /^(_{2,}|\.{3,})$/.test(part) ? (
          <span
            key={idx}
            className="mx-1 inline-block min-w-[4.5rem] border-b-2 border-dashed border-accent-text/70 px-1 text-center font-mono text-xs text-accent-text"
          >
            &nbsp;
          </span>
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        )
      )}
    </>
  );
}

export function TextbookActivityRenderer({
  activity,
  index,
  forceRevealAll = false,
  anchorId,
}: {
  activity: SerializedActivity;
  index: number;
  forceRevealAll?: boolean;
  anchorId?: string;
}) {
  const [localRevealAll, setLocalRevealAll] = useState(false);
  const [revealedMap, setRevealedMap] = useState<Record<string, boolean>>({});
  const [mcqPicks, setMcqPicks] = useState<Record<string, number>>({});
  const [tfPicks, setTfPicks] = useState<Record<string, boolean>>({});
  const [typedInputs, setTypedInputs] = useState<Record<string, string>>({});
  const [checkedInputs, setCheckedInputs] = useState<Record<string, boolean>>(
    {}
  );
  const [focusedBlankId, setFocusedBlankId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const revealAll = forceRevealAll || localRevealAll;
  const isRevealed = (qId: string) => revealAll || Boolean(revealedMap[qId]);
  const toggleOne = (qId: string) =>
    setRevealedMap((prev) => ({ ...prev, [qId]: !prev[qId] }));

  const hasInteractions =
    Object.keys(mcqPicks).length > 0 ||
    Object.keys(tfPicks).length > 0 ||
    Object.keys(revealedMap).length > 0 ||
    Object.keys(typedInputs).length > 0 ||
    localRevealAll;

  const resetActivity = () => {
    setLocalRevealAll(false);
    setRevealedMap({});
    setMcqPicks({});
    setTfPicks({});
    setTypedInputs({});
    setCheckedInputs({});
  };

  // Compute live score for interactive MCQ / TRUE_FALSE / Fill-in-the-blanks
  const scoreBadge = useMemo(() => {
    if (activity.type === "MCQ") {
      const answered = Object.keys(mcqPicks).length;
      if (answered === 0) return null;
      const correct = activity.questions.filter((q) => {
        const pIdx = mcqPicks[q.id];
        if (pIdx === undefined) return false;
        return isMcqOptionCorrect(q.options[pIdx] ?? "", pIdx, q.correctAnswer);
      }).length;
      return { correct, total: activity.questions.length, answered };
    }
    if (activity.type === "TRUE_FALSE") {
      const answered = Object.keys(tfPicks).length;
      if (answered === 0) return null;
      const correct = activity.questions.filter((q) => {
        const p = tfPicks[q.id];
        if (p === undefined) return false;
        const actual =
          typeof q.isTrue === "boolean"
            ? q.isTrue
            : normalizeAns(q.correctAnswer) === "true" ||
              normalizeAns(q.correctAnswer) === "t";
        return p === actual;
      }).length;
      return { correct, total: activity.questions.length, answered };
    }
    return null;
  }, [activity, mcqPicks, tfPicks]);

  const sharedWordBox =
    activity.type === "WORD_BOX"
      ? Array.from(
          new Set(activity.questions.flatMap((q) => q.options ?? []))
        ).filter(Boolean)
      : [];

  const isTabular =
    activity.type === "MATCHING" ||
    activity.type === "CAUSE_EFFECT" ||
    activity.type === "CHART_FILL" ||
    activity.type === "CATEGORIZE";

  const isFillType =
    activity.type === "FILL_BLANKS" || activity.type === "WORD_BOX";

  const isUnderlineType =
    activity.type === "UNDERLINE" || activity.type === "UNDERLINE_CIRCLE";

  const handleCopyAnswer = async (qId: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(qId);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // ignore
    }
  };

  const handleWordBoxChipClick = (word: string) => {
    const targetId =
      focusedBlankId ||
      activity.questions.find((q) => !typedInputs[q.id]?.trim())?.id ||
      activity.questions[0]?.id;
    if (!targetId) return;
    setTypedInputs((prev) => ({ ...prev, [targetId]: word }));
    setCheckedInputs((prev) => ({ ...prev, [targetId]: false }));
  };

  const col1Label =
    activity.columnHeaders[0] ||
    (activity.type === "CAUSE_EFFECT"
      ? "Cause"
      : activity.type === "MATCHING"
        ? "Column A"
        : "Item / Prompt");

  const col2Label =
    activity.columnHeaders[1] ||
    (activity.type === "CAUSE_EFFECT"
      ? "Effect"
      : activity.type === "MATCHING"
        ? "Column B (Match)"
        : "Answer / Details");

  return (
    <section
      id={anchorId}
      className="chapter-print-card scroll-mt-32 overflow-hidden studio-bento rounded-2xl"
    >
      {/* Activity Header */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-line bg-surface-subtle/55 px-4 py-3 sm:px-5">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
          <span className="rounded-md border border-accent-border bg-accent-soft px-2 py-0.5 font-mono text-[11px] font-bold text-accent-text">
            Activity {index + 1}
          </span>
          <span className="rounded-md border border-line bg-bg px-2 py-0.5 font-mono text-[10.5px] font-semibold text-ink-muted">
            {ACTIVITY_LABELS[activity.type] ?? activity.type}
          </span>
          {scoreBadge && (
            <span className="rounded-md border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10.5px] font-bold text-emerald-700 dark:text-emerald-300">
              Score: {scoreBadge.correct}/{scoreBadge.total}
            </span>
          )}
        </div>

        <div className="print-hidden flex shrink-0 items-center gap-1.5">
          {hasInteractions && (
            <button
              type="button"
              onClick={resetActivity}
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-line bg-bg px-2.5 text-[11px] font-medium text-ink-muted transition hover:border-line-strong hover:text-ink"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          )}
          <button
            type="button"
            onClick={() => setLocalRevealAll((v) => !v)}
            aria-pressed={revealAll}
            className={`inline-flex h-8 items-center gap-1 rounded-lg border px-2.5 text-[11px] font-semibold transition ${
              revealAll
                ? "border-accent-border bg-accent-soft text-accent-text"
                : "border-line bg-bg text-ink-body hover:border-line-strong hover:text-ink"
            }`}
          >
            {revealAll ? (
              <>
                <EyeOff className="h-3 w-3" />
                Hide Answers
              </>
            ) : (
              <>
                <Eye className="h-3 w-3" />
                Show Answers
              </>
            )}
          </button>
        </div>

        <p className="w-full text-xs font-semibold leading-snug text-ink sm:text-sm">
          {activity.instruction}
        </p>
      </div>

      {/* Activity Body */}
      <div className="p-4 sm:p-5">
        {/* Interactive Word Bank for WORD_BOX */}
        {sharedWordBox.length > 0 && (
          <div className="mb-4 rounded-xl border border-dashed border-accent-border bg-accent-soft/30 p-3.5">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wider text-accent-text">
                <Sparkles className="h-3 w-3" />
                Word Box (Tap a word to fill active blank)
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {sharedWordBox.map((word, idx) => {
                const alreadyUsed = Object.values(typedInputs).some(
                  (v) => normalizeAns(v) === normalizeAns(word)
                );
                return (
                  <button
                    key={`${word}-${idx}`}
                    type="button"
                    onClick={() => handleWordBoxChipClick(word)}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                      alreadyUsed
                        ? "border-accent-border bg-accent-soft text-accent-text opacity-65"
                        : "border-line bg-surface text-ink hover:border-accent-border hover:bg-accent-soft hover:text-accent-text"
                    }`}
                  >
                    {word}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ===============================================================
            1. MCQ (Smart Answer Matching + Live Score)
           =============================================================== */}
        {activity.type === "MCQ" && (
          <div className="space-y-5">
            {activity.questions.map((q, qi) => {
              const pickedIdx = mcqPicks[q.id];
              const answered = pickedIdx !== undefined || revealAll;

              return (
                <div key={q.id} className="space-y-2.5">
                  <p className="text-sm font-semibold leading-relaxed text-ink">
                    <span className="mr-1.5 font-mono text-xs font-bold text-accent-text">
                      {qi + 1}.
                    </span>
                    {q.text}
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {q.options.map((opt, oi) => {
                      const isCorrect = isMcqOptionCorrect(
                        opt,
                        oi,
                        q.correctAnswer
                      );
                      const isPicked = pickedIdx === oi;
                      let style =
                        "border-line bg-bg text-ink-body hover:border-line-strong hover:text-ink";

                      if (answered) {
                        if (isCorrect) {
                          style =
                            "border-emerald-500/70 bg-emerald-500/12 text-emerald-900 dark:text-emerald-200 font-semibold bg-emerald-500/12 text-emerald-900 dark:text-emerald-200";
                        } else if (isPicked) {
                          style =
                            "border-rose-500/70 bg-rose-500/12 text-rose-900 dark:text-rose-200";
                        } else {
                          style =
                            "border-line bg-bg/50 text-ink-muted opacity-60";
                        }
                      }

                      return (
                        <button
                          key={oi}
                          type="button"
                          disabled={pickedIdx !== undefined}
                          onClick={() =>
                            setMcqPicks((prev) => ({ ...prev, [q.id]: oi }))
                          }
                          className={`flex min-h-[44px] items-center justify-between gap-2.5 rounded-xl border px-3.5 py-2 text-left text-xs transition sm:text-sm ${style}`}
                        >
                          <span className="flex items-baseline gap-2">
                            <span className="font-mono text-[11px] font-bold opacity-65">
                              {OPTION_LETTERS[oi] ?? oi + 1}.
                            </span>
                            <span>{opt}</span>
                          </span>
                          {answered && isCorrect && (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                          )}
                          {answered && isPicked && !isCorrect && (
                            <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ===============================================================
            2. TRUE / FALSE (Interactive + Supporting Statement Card)
           =============================================================== */}
        {activity.type === "TRUE_FALSE" && (
          <div className="space-y-3.5">
            {activity.questions.map((q, qi) => {
              const picked = tfPicks[q.id];
              const actualBool =
                typeof q.isTrue === "boolean"
                  ? q.isTrue
                  : normalizeAns(q.correctAnswer) === "true" ||
                    normalizeAns(q.correctAnswer) === "t";
              const answered = picked !== undefined || revealAll;

              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-line bg-bg p-4"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <p className="text-sm font-medium leading-relaxed text-ink">
                      <span className="mr-1.5 font-mono text-xs font-bold text-accent-text">
                        {qi + 1}.
                      </span>
                      {q.text}
                    </p>
                    <div className="flex shrink-0 items-center gap-1.5">
                      {[true, false].map((val) => {
                        const isPicked = picked === val;
                        const isCorrect = actualBool === val;
                        let btnStyle =
                          "border-line bg-surface text-ink-body hover:border-line-strong";
                        if (answered) {
                          if (isCorrect) {
                            btnStyle =
                              "border-emerald-500/75 bg-emerald-500/15 font-bold text-emerald-900 dark:text-emerald-200";
                          } else if (isPicked) {
                            btnStyle =
                              "border-rose-500/75 bg-rose-500/15 font-bold text-rose-900 dark:text-rose-200";
                          } else {
                            btnStyle =
                              "border-line bg-surface/50 text-ink-muted opacity-55";
                          }
                        }

                        return (
                          <button
                            key={String(val)}
                            type="button"
                            disabled={picked !== undefined}
                            onClick={() =>
                              setTfPicks((prev) => ({ ...prev, [q.id]: val }))
                            }
                            className={`min-h-[36px] rounded-lg border px-3.5 text-xs font-semibold transition ${btnStyle}`}
                          >
                            {val ? "True (T)" : "False (F)"}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {answered && q.supportingStatement && (
                    <div
                      role="status"
                      aria-live="polite"
                      className="mt-3 flex items-start gap-2 rounded-xl border border-line bg-surface px-3.5 py-2.5 text-xs leading-relaxed text-ink-body"
                    >
                      <Quote className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-text" />
                      <div>
                        <span className="font-bold text-accent-text">
                          Supporting Statement:{" "}
                        </span>
                        <span className="italic">
                          &ldquo;{q.supportingStatement}&rdquo;
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* ===============================================================
            3. TABULAR ACTIVITIES (Desktop Table + Mobile Stacked Cards)
           =============================================================== */}
        {isTabular && (
          <>
            {/* Desktop Table */}
            <div className="hidden overflow-x-auto rounded-xl border border-line sm:block">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-line bg-surface-subtle/75">
                    <th className="w-10 px-3 py-2.5 font-mono text-[11px] font-bold text-ink-muted">
                      #
                    </th>
                    <th className="px-4 py-2.5 font-semibold text-ink">
                      {col1Label}
                    </th>
                    <th className="px-4 py-2.5 font-semibold text-ink">
                      {col2Label}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {activity.questions.map((q, qi) => {
                    const left = q.leftItem || q.text || "—";
                    const right = q.rightItem || q.correctAnswer || "—";
                    const shown = isRevealed(q.id);

                    return (
                      <tr
                        key={q.id}
                        className="bg-bg/40 transition hover:bg-accent-soft/30"
                      >
                        <td className="px-3 py-3 align-top font-mono text-xs text-ink-muted">
                          {qi + 1}
                        </td>
                        <td className="px-4 py-3 align-top font-medium leading-relaxed text-ink">
                          {left}
                        </td>
                        <td className="px-4 py-3 align-top leading-relaxed">
                          {shown ? (
                            <span className="font-medium text-emerald-700 dark:text-emerald-300">
                              {right}
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => toggleOne(q.id)}
                              className="rounded-lg border border-dashed border-line-strong bg-surface px-3 py-1 text-[11px] font-semibold text-ink-muted transition hover:border-accent-border hover:text-accent-text"
                            >
                              Tap to reveal
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Stacked Cards (Zero horizontal overflow on 360px phones) */}
            <div className="space-y-3 sm:hidden">
              {activity.questions.map((q, qi) => {
                const left = q.leftItem || q.text || "—";
                const right = q.rightItem || q.correctAnswer || "—";
                const shown = isRevealed(q.id);

                return (
                  <div
                    key={q.id}
                    className="space-y-2.5 rounded-xl border border-line bg-bg p-3.5 text-xs"
                  >
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-accent-text">
                        #{qi + 1} · {col1Label}
                      </span>
                      <p className="mt-0.5 text-sm font-semibold leading-relaxed text-ink">
                        {left}
                      </p>
                    </div>
                    <div className="border-t border-line pt-2">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                        {col2Label}
                      </span>
                      {shown ? (
                        <p className="mt-1 text-sm font-medium leading-relaxed text-emerald-700 dark:text-emerald-300">
                          {right}
                        </p>
                      ) : (
                        <button
                          type="button"
                          onClick={() => toggleOne(q.id)}
                          className="mt-1.5 flex w-full items-center justify-center rounded-lg border border-dashed border-line-strong bg-surface py-2 text-xs font-semibold text-ink-muted transition hover:border-accent-border hover:text-accent-text"
                        >
                          Tap to reveal answer
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* ===============================================================
            4. FILL_BLANKS & WORD_BOX (Interactive Input Check + Reveal)
           =============================================================== */}
        {isFillType && (
          <div className="space-y-3.5">
            {activity.questions.map((q, qi) => {
              const shown = isRevealed(q.id);
              const val = typedInputs[q.id] ?? "";
              const checked = Boolean(checkedInputs[q.id]);
              const isMatch =
                checked &&
                normalizeAns(val) !== "" &&
                normalizeAns(val) === normalizeAns(q.correctAnswer);

              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-line bg-bg p-4"
                >
                  <p className="text-sm font-medium leading-relaxed text-ink">
                    <span className="mr-1.5 font-mono text-xs font-bold text-accent-text">
                      {qi + 1}.
                    </span>
                    <BlankSentence text={q.text || q.leftItem || ""} />
                  </p>

                  {/* Per-question inline choices (if stored on question) */}
                  {activity.type === "FILL_BLANKS" && q.options.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {q.options.map((opt, oi) => (
                        <button
                          key={oi}
                          type="button"
                          onClick={() => {
                            setTypedInputs((prev) => ({
                              ...prev,
                              [q.id]: opt,
                            }));
                            setCheckedInputs((prev) => ({
                              ...prev,
                              [q.id]: false,
                            }));
                          }}
                          className="rounded-md border border-line bg-surface px-2.5 py-0.5 text-[11px] font-medium text-ink-body transition hover:border-accent-border hover:bg-accent-soft hover:text-accent-text"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Interactive Check Row */}
                  <div className="print-hidden mt-3 flex flex-wrap items-center gap-2">
                    <input
                      value={val}
                      onFocus={() => setFocusedBlankId(q.id)}
                      onChange={(e) => {
                        setTypedInputs((prev) => ({
                          ...prev,
                          [q.id]: e.target.value,
                        }));
                        setCheckedInputs((prev) => ({
                          ...prev,
                          [q.id]: false,
                        }));
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && val.trim()) {
                          setCheckedInputs((prev) => ({
                            ...prev,
                            [q.id]: true,
                          }));
                        }
                      }}
                      placeholder="Type your answer..."
                      aria-label={`Answer for question ${qi + 1}`}
                      className={`min-h-[38px] flex-1 rounded-lg border bg-surface px-3 py-1.5 text-xs text-ink outline-none transition placeholder:text-ink-muted focus:border-accent-border sm:max-w-xs ${
                        checked
                          ? isMatch
                            ? "border-emerald-500/70"
                            : "border-rose-500/70"
                          : "border-line"
                      }`}
                    />
                    <button
                      type="button"
                      disabled={!val.trim()}
                      onClick={() =>
                        setCheckedInputs((prev) => ({ ...prev, [q.id]: true }))
                      }
                      className="h-[38px] rounded-lg bg-accent px-3 text-xs font-semibold text-accent-fg transition hover:bg-accent-hover disabled:opacity-45"
                    >
                      Check
                    </button>
                    {q.correctAnswer && (
                      <button
                        type="button"
                        onClick={() => toggleOne(q.id)}
                        className="h-[38px] rounded-lg border border-line bg-surface px-3 text-xs font-semibold text-accent-text transition hover:border-accent-border hover:bg-accent-soft"
                      >
                        {shown ? "Hide" : "Answer"}
                      </button>
                    )}
                  </div>

                  {checked && !shown && (
                    <p
                      role="status"
                      aria-live="polite"
                      className={`mt-2 inline-flex items-center gap-1.5 text-xs font-semibold ${
                        isMatch
                          ? "text-emerald-700 dark:text-emerald-300"
                          : "text-rose-600 dark:text-rose-400"
                      }`}
                    >
                      {isMatch ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Exact match! Well done.
                        </>
                      ) : (
                        <>
                          <XCircle className="h-3.5 w-3.5" />
                          Not quite — try again or tap Answer.
                        </>
                      )}
                    </p>
                  )}

                  {shown && q.correctAnswer && (
                    <div className="mt-2.5 rounded-lg border border-emerald-500/30 bg-emerald-500/[0.08] px-3 py-2 text-xs text-emerald-900 dark:text-emerald-200">
                      <span className="font-bold">Correct Answer: </span>
                      <span className="font-semibold">{q.correctAnswer}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* ===============================================================
            5. UNDERLINE / UNDERLINE_CIRCLE (Inline Smart Highlighting)
           =============================================================== */}
        {isUnderlineType && (
          <div className="space-y-3">
            {activity.questions.map((q, qi) => {
              const shown = isRevealed(q.id);
              const answerText = q.correctAnswer || q.rightItem || "";

              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-line bg-bg p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-medium leading-relaxed text-ink">
                      <span className="mr-1.5 font-mono text-xs font-bold text-accent-text">
                        {qi + 1}.
                      </span>
                      <HighlightedUnderlineSentence
                        sentence={q.text || q.leftItem || ""}
                        answer={answerText}
                        revealed={shown}
                      />
                    </p>
                    {answerText && (
                      <button
                        type="button"
                        onClick={() => toggleOne(q.id)}
                        className="print-hidden shrink-0 rounded-lg border border-line bg-surface px-2.5 py-1 text-[11px] font-semibold text-accent-text transition hover:border-accent-border hover:bg-accent-soft"
                      >
                        {shown ? "Hide" : "Reveal"}
                      </button>
                    )}
                  </div>

                  {shown && answerText && (
                    <div className="mt-2.5 rounded-lg border border-emerald-500/30 bg-emerald-500/[0.08] px-3 py-2 text-xs text-emerald-900 dark:text-emerald-200">
                      <span className="font-bold">Key: </span>
                      <span className="whitespace-pre-line">{answerText}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* ===============================================================
            6. QA & REARRANGE (Clean Cards + 1-Click Copy)
           =============================================================== */}
        {(activity.type === "QA" || activity.type === "REARRANGE") && (
          <div className="space-y-3">
            {activity.questions.map((q: SerializedQuestion, qi: number) => {
              const shown = isRevealed(q.id);
              const answerText = q.correctAnswer || q.rightItem || "";

              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-line bg-bg p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold leading-relaxed text-ink">
                        <span className="mr-1.5 font-mono text-xs font-bold text-accent-text">
                          {activity.type === "QA"
                            ? `Q${qi + 1}.`
                            : `${qi + 1}.`}
                        </span>
                        {q.text || q.leftItem}
                      </p>
                    </div>

                    {answerText && (
                      <div className="print-hidden flex shrink-0 items-center gap-1">
                        {shown && (
                          <button
                            type="button"
                            onClick={() => handleCopyAnswer(q.id, answerText)}
                            aria-label="Copy answer"
                            className="flex h-7 w-7 items-center justify-center rounded-lg border border-line bg-surface text-ink-muted transition hover:text-ink"
                          >
                            {copiedId === q.id ? (
                              <Check className="h-3.5 w-3.5 text-emerald-500" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => toggleOne(q.id)}
                          className="rounded-lg border border-line bg-surface px-2.5 py-1 text-[11px] font-semibold text-accent-text transition hover:border-accent-border hover:bg-accent-soft"
                        >
                          {shown ? "Hide" : "Answer"}
                        </button>
                      </div>
                    )}
                  </div>

                  {shown && answerText && (
                    <div className="mt-3 rounded-xl border border-emerald-500/30 bg-emerald-500/[0.08] px-3.5 py-2.5 text-xs leading-relaxed text-emerald-900 dark:text-emerald-200 sm:text-sm">
                      <span className="font-bold">
                        {activity.type === "REARRANGE"
                          ? "Correct Order: "
                          : "Ans: "}
                      </span>
                      <span className="whitespace-pre-line">{answerText}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
