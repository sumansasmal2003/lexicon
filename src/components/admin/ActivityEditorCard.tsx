"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Check,
  ChevronDown,
  Image as ImageIcon,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import type {
  AdminDraftActivity,
  AdminUnitOption,
} from "@/lib/admin-activity-types";
import {
  ADMIN_ACTIVITY_TYPE_OPTIONS,
  TABULAR_ACTIVITY_TYPES,
} from "@/lib/admin-activity-types";
import type {
  SerializedQuestion,
  TextbookActivityType,
} from "@/lib/textbook-types";

interface Props {
  activity: AdminDraftActivity;
  index: number;
  total: number;
  units: AdminUnitOption[];
  showUnitPicker?: boolean;
  onChange: (updated: AdminDraftActivity) => void;
  onDelete: () => void;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  footerAction?: React.ReactNode;
}

/** Custom accessible Activity Type dropdown (zero native select elements) */
function ActivityTypeDropdown({
  value,
  onChange,
}: {
  value: TextbookActivityType;
  onChange: (next: TextbookActivityType) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current =
    ADMIN_ACTIVITY_TYPE_OPTIONS.find((o) => o.value === value) ??
    ADMIN_ACTIVITY_TYPE_OPTIONS[0];

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-accent-border bg-accent-soft px-2.5 text-xs font-bold text-accent-text transition hover:bg-accent hover:text-accent-fg"
      >
        <span>{current.label}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute left-0 z-40 mt-1.5 max-h-72 w-80 overflow-y-auto rounded-xl border border-line bg-surface p-1.5 shadow-xl">
          {ADMIN_ACTIVITY_TYPE_OPTIONS.map((opt) => {
            const active = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`flex w-full items-start justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition ${
                  active
                    ? "bg-accent-soft font-semibold text-accent-text"
                    : "text-ink-body hover:bg-surface-subtle hover:text-ink"
                }`}
              >
                <div className="min-w-0">
                  <p className="font-semibold text-ink">{opt.label}</p>
                  <p className="text-[10.5px] text-ink-muted">{opt.hint}</p>
                </div>
                {active && (
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-text" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function ActivityEditorCard({
  activity,
  index,
  total,
  units,
  showUnitPicker = true,
  onChange,
  onDelete,
  onMoveUp,
  onMoveDown,
  footerAction,
}: Props) {
  const isTabular = TABULAR_ACTIVITY_TYPES.has(activity.type);
  const isTrueFalse = activity.type === "TRUE_FALSE";
  const isMcq = activity.type === "MCQ";
  const isWordBox = activity.type === "WORD_BOX";

  const wordBoxText =
    isWordBox && activity.questions.length > 0
      ? Array.from(
          new Set(activity.questions.flatMap((q) => q.options ?? []))
        ).join(", ")
      : "";

  const updateQuestion = (
    qIdx: number,
    patch: Partial<SerializedQuestion>
  ) => {
    const nextQuestions = activity.questions.map((q, i) =>
      i === qIdx ? { ...q, ...patch } : q
    );
    onChange({ ...activity, questions: nextQuestions });
  };

  const addQuestion = () => {
    const baseWordOptions =
      isWordBox && activity.questions[0]?.options
        ? [...activity.questions[0].options]
        : isMcq
          ? ["Option 1", "Option 2", "Option 3", "Option 4"]
          : [];

    const blankQ: SerializedQuestion = {
      id: `q-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      text: "",
      options: baseWordOptions,
      correctAnswer: isTrueFalse ? "True" : "",
      isTrue: isTrueFalse ? true : undefined,
      supportingStatement: isTrueFalse ? "" : undefined,
      leftItem: isTabular ? "" : undefined,
      rightItem: isTabular ? "" : undefined,
    };
    onChange({
      ...activity,
      questions: [...activity.questions, blankQ],
    });
  };

  const removeQuestion = (qIdx: number) => {
    onChange({
      ...activity,
      questions: activity.questions.filter((_, i) => i !== qIdx),
    });
  };

  const toggleTargetUnit = (uIdx: number) => {
    const exists = activity.targetUnitIndices.includes(uIdx);
    if (exists && activity.targetUnitIndices.length === 1) return; // keep at least 1 unit
    const next = exists
      ? activity.targetUnitIndices.filter((i) => i !== uIdx)
      : [...activity.targetUnitIndices, uIdx].sort((a, b) => a - b);
    onChange({ ...activity, targetUnitIndices: next });
  };

  const handleWordBoxChange = (raw: string) => {
    const words = raw
      .split(/[,\n]+/)
      .map((w) => w.trim())
      .filter(Boolean);
    const nextQuestions = activity.questions.map((q, idx) =>
      idx === 0 ? { ...q, options: words } : { ...q, options: [] }
    );
    onChange({ ...activity, questions: nextQuestions });
  };

  return (
    <article className="overflow-hidden studio-bento rounded-2xl">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surface-subtle/50 px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md border border-line bg-bg px-2 py-0.5 font-mono text-[11px] font-bold text-ink">
            #{index + 1}
          </span>
          <ActivityTypeDropdown
            value={activity.type}
            onChange={(nextType) => {
              const nextHeaders =
                TABULAR_ACTIVITY_TYPES.has(nextType) &&
                activity.columnHeaders.length < 2
                  ? nextType === "CAUSE_EFFECT"
                    ? ["Cause", "Effect"]
                    : ["Column A", "Column B"]
                  : activity.columnHeaders;
              onChange({
                ...activity,
                type: nextType,
                columnHeaders: nextHeaders,
              });
            }}
          />
          {activity.detectedLabel && (
            <span className="rounded-md border border-line bg-bg px-2 py-0.5 font-mono text-[10.5px] font-semibold text-ink-muted">
              {activity.detectedLabel}
            </span>
          )}
          {activity.sourceImageName && (
            <span className="inline-flex items-center gap-1 rounded-md bg-bg px-2 py-0.5 text-[10.5px] text-ink-muted">
              <ImageIcon className="h-3 w-3 text-accent-text" />
              <span className="max-w-[180px] truncate">
                {activity.sourceImageName}
              </span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-1">
          {onMoveUp && (
            <button
              type="button"
              disabled={index === 0}
              onClick={onMoveUp}
              aria-label="Move activity up"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-line bg-bg text-ink-muted transition hover:text-ink disabled:opacity-40"
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          )}
          {onMoveDown && (
            <button
              type="button"
              disabled={index >= total - 1}
              onClick={onMoveDown}
              aria-label="Move activity down"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-line bg-bg text-ink-muted transition hover:text-ink disabled:opacity-40"
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={onDelete}
            aria-label="Delete activity"
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-line bg-bg text-ink-muted transition hover:border-rose-500/40 hover:text-rose-600 dark:hover:text-rose-600 dark:text-rose-400"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        {/* Per-Activity Target Unit(s) Selector */}
        {showUnitPicker && units.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-line bg-bg px-3 py-2">
            <span className="mr-1.5 text-[11px] font-bold uppercase tracking-wider text-ink-muted">
              Appears in Unit(s):
            </span>
            {units.map((u) => {
              const selected = activity.targetUnitIndices.includes(u.unitIndex);
              return (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => toggleTargetUnit(u.unitIndex)}
                  aria-pressed={selected}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                    selected
                      ? "border-accent bg-accent text-accent-fg shadow-2xs"
                      : "border-line bg-surface text-ink-muted hover:border-line-strong hover:text-ink"
                  }`}
                >
                  {selected && <Check className="h-3 w-3" />}
                  <span>{u.title || `Unit ${u.unitIndex + 1}`}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Instruction Field */}
        <div>
          <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-ink-muted">
            Activity Instruction / Heading
          </label>
          <input
            value={activity.instruction}
            onChange={(e) =>
              onChange({ ...activity, instruction: e.target.value })
            }
            placeholder="e.g. Activity 1 [A]: Write 'T' for true and 'F' for false sentences:"
            className="w-full rounded-xl border border-line bg-bg px-3.5 py-2 text-xs font-medium text-ink outline-none focus:border-accent-border sm:text-sm"
          />
        </div>

        {/* Column Headers (for Tabular Activities) */}
        {isTabular && (
          <div className="grid gap-2.5 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-ink-muted">
                Left Column Header
              </label>
              <input
                value={activity.columnHeaders[0] ?? ""}
                onChange={(e) =>
                  onChange({
                    ...activity,
                    columnHeaders: [
                      e.target.value,
                      activity.columnHeaders[1] ?? "Column B",
                    ],
                  })
                }
                placeholder="Column A / Cause"
                className="w-full rounded-xl border border-line bg-bg px-3 py-1.5 text-xs text-ink outline-none focus:border-accent-border"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-ink-muted">
                Right Column Header
              </label>
              <input
                value={activity.columnHeaders[1] ?? ""}
                onChange={(e) =>
                  onChange({
                    ...activity,
                    columnHeaders: [
                      activity.columnHeaders[0] ?? "Column A",
                      e.target.value,
                    ],
                  })
                }
                placeholder="Column B / Effect"
                className="w-full rounded-xl border border-line bg-bg px-3 py-1.5 text-xs text-ink outline-none focus:border-accent-border"
              />
            </div>
          </div>
        )}

        {/* Word Box Input (for WORD_BOX type) */}
        {isWordBox && (
          <div>
            <label className="mb-1 block text-[11px] font-semibold text-ink-muted">
              Help Box / Word Box Words (comma separated)
            </label>
            <input
              value={wordBoxText}
              onChange={(e) => handleWordBoxChange(e.target.value)}
              placeholder="e.g. gently, surprised, sacrifice, freedom"
              className="w-full rounded-xl border border-line bg-bg px-3 py-2 text-xs text-ink outline-none focus:border-accent-border"
            />
          </div>
        )}

        {/* Questions List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-ink-muted">
              Questions &amp; Answers ({activity.questions.length})
            </span>
            <button
              type="button"
              onClick={addQuestion}
              className="inline-flex h-7 items-center gap-1 rounded-lg border border-accent-border bg-accent-soft px-2.5 text-[11px] font-semibold text-accent-text transition hover:bg-accent hover:text-accent-fg"
            >
              <Plus className="h-3 w-3" />
              Add Question
            </button>
          </div>

          {activity.questions.map((q, qi) => (
            <div
              key={q.id || qi}
              className="rounded-xl border border-line bg-bg p-3.5 text-xs"
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold text-accent-text">
                  Q{qi + 1}
                </span>
                <button
                  type="button"
                  onClick={() => removeQuestion(qi)}
                  aria-label={`Remove question ${qi + 1}`}
                  className="rounded p-1 text-ink-muted hover:bg-surface-subtle hover:text-rose-600 dark:hover:text-rose-600 dark:text-rose-400"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* TABULAR ROW */}
              {isTabular ? (
                <div className="grid gap-2 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-[10.5px] text-ink-muted">
                      {activity.columnHeaders[0] || "Left Item"}
                    </label>
                    <input
                      value={q.leftItem ?? q.text ?? ""}
                      onChange={(e) =>
                        updateQuestion(qi, {
                          leftItem: e.target.value,
                          text: e.target.value,
                        })
                      }
                      className="w-full rounded-lg border border-line bg-surface px-2.5 py-1.5 text-xs text-ink outline-none focus:border-accent-border"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[10.5px] text-ink-muted">
                      {activity.columnHeaders[1] || "Right Item / Match"}
                    </label>
                    <input
                      value={q.rightItem ?? q.correctAnswer ?? ""}
                      onChange={(e) =>
                        updateQuestion(qi, {
                          rightItem: e.target.value,
                          correctAnswer: e.target.value,
                        })
                      }
                      className="w-full rounded-lg border border-line bg-surface px-2.5 py-1.5 text-xs text-ink outline-none focus:border-accent-border"
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {/* Question / Statement Text */}
                  <div>
                    <label className="mb-1 block text-[10.5px] text-ink-muted">
                      {isTrueFalse ? "Statement" : "Question / Sentence"}
                    </label>
                    <textarea
                      value={q.text}
                      onChange={(e) =>
                        updateQuestion(qi, { text: e.target.value })
                      }
                      rows={2}
                      className="w-full rounded-lg border border-line bg-surface px-3 py-2 text-xs leading-relaxed text-ink outline-none focus:border-accent-border"
                    />
                  </div>

                  {/* TRUE / FALSE Verdict + Supporting Statement */}
                  {isTrueFalse && (
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10.5px] font-semibold text-ink-muted">
                          Answer:
                        </span>
                        {[true, false].map((val) => {
                          const active = q.isTrue === val;
                          return (
                            <button
                              key={String(val)}
                              type="button"
                              onClick={() =>
                                updateQuestion(qi, {
                                  isTrue: val,
                                  correctAnswer: val ? "True" : "False",
                                })
                              }
                              className={`h-7 rounded-lg border px-3 text-xs font-semibold transition ${
                                active
                                  ? val
                                    ? "border-emerald-500/60 bg-emerald-500/12 text-emerald-900 dark:text-emerald-200"
                                    : "border-rose-500/60 bg-rose-500/10 text-rose-900 dark:text-rose-200"
                                  : "border-line bg-surface text-ink-muted hover:text-ink"
                              }`}
                            >
                              {val ? "True (T)" : "False (F)"}
                            </button>
                          );
                        })}
                      </div>

                      <div>
                        <label className="mb-1 block text-[10.5px] text-ink-muted">
                          Supporting Statement (from chapter text)
                        </label>
                        <input
                          value={q.supportingStatement ?? ""}
                          onChange={(e) =>
                            updateQuestion(qi, {
                              supportingStatement: e.target.value,
                            })
                          }
                          placeholder="Exact sentence from the textbook..."
                          className="w-full rounded-lg border border-line bg-surface px-3 py-1.5 text-xs text-ink outline-none focus:border-accent-border"
                        />
                      </div>
                    </div>
                  )}

                  {/* MCQ Options Editor */}
                  {isMcq && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10.5px] font-semibold text-ink-muted">
                          Options (click checkmark to mark correct answer)
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuestion(qi, {
                              options: [...(q.options ?? []), ""],
                            })
                          }
                          className="text-[11px] font-semibold text-accent-text hover:underline"
                        >
                          + Option
                        </button>
                      </div>
                      <div className="grid gap-1.5 sm:grid-cols-2">
                        {(q.options ?? []).map((opt, oi) => {
                          const isCorrect =
                            opt.trim() !== "" &&
                            opt.trim().toLowerCase() ===
                              q.correctAnswer.trim().toLowerCase();
                          return (
                            <div key={oi} className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuestion(qi, { correctAnswer: opt })
                                }
                                title="Mark as correct option"
                                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs transition ${
                                  isCorrect
                                    ? "border-emerald-500 bg-emerald-600 text-white"
                                    : "border-line bg-surface text-ink-muted hover:border-emerald-500/50"
                                }`}
                              >
                                <Check className="h-3.5 w-3.5" />
                              </button>
                              <input
                                value={opt}
                                onChange={(e) => {
                                  const nextVal = e.target.value;
                                  const nextOpts = q.options.map((o, idx) =>
                                    idx === oi ? nextVal : o
                                  );
                                  updateQuestion(qi, {
                                    options: nextOpts,
                                    ...(isCorrect
                                      ? { correctAnswer: nextVal }
                                      : {}),
                                  });
                                }}
                                placeholder={`Option ${oi + 1}`}
                                className="min-w-0 flex-1 rounded-lg border border-line bg-surface px-2.5 py-1 text-xs text-ink outline-none focus:border-accent-border"
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuestion(qi, {
                                    options: q.options.filter(
                                      (_, idx) => idx !== oi
                                    ),
                                  })
                                }
                                aria-label="Remove option"
                                className="rounded p-1 text-ink-muted hover:text-rose-600 dark:hover:text-rose-600 dark:text-rose-400"
                              >
                                <X className="h-3 w-3" />
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Standard Correct Answer Field (QA, FILL_BLANKS, WORD_BOX, REARRANGE, UNDERLINE, etc.) */}
                  {!isTrueFalse && (
                    <div>
                      <label className="mb-1 block text-[10.5px] font-semibold text-emerald-700 dark:text-emerald-300">
                        Correct Answer
                      </label>
                      <textarea
                        value={q.correctAnswer}
                        onChange={(e) =>
                          updateQuestion(qi, { correctAnswer: e.target.value })
                        }
                        rows={activity.type === "QA" ? 2 : 1}
                        placeholder="Enter model answer..."
                        className="w-full rounded-lg border border-emerald-500/35 bg-surface px-3 py-1.5 text-xs leading-relaxed text-ink outline-none focus:border-accent-border"
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {footerAction && (
          <div className="flex justify-end border-t border-line pt-3">
            {footerAction}
          </div>
        )}
      </div>
    </article>
  );
}
