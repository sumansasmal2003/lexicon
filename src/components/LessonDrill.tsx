"use client";

import Link from "next/link";
import { useState } from "react";
import {
  BookmarkCheck,
  CheckCircle2,
  RotateCcw,
  XCircle,
  ArrowRight,
} from "lucide-react";
import { PracticeQuestion } from "@/curriculum/types";
import { BiText } from "./BiText";
import { useLanguage } from "./LanguageProvider";
import { recordMistake } from "@/lib/mistake-store";
import { recordStudyActivity } from "@/lib/study-stats";
import { queueUserStatePatch } from "@/lib/user-sync";
import { showToast } from "./StudioToast";

interface Props {
  lessonKey: string;
  questions: PracticeQuestion[];
}

const OPTION_LETTERS = ["A", "B", "C", "D", "E", "F"];

export function LessonDrill({ lessonKey, questions }: Props) {
  const { lang } = useLanguage();
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [completedSaved, setCompletedSaved] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;
  const wrongCount = answeredCount - correctCount;

  const selectOption = (q: PracticeQuestion, optionIdx: number) => {
    if (answers[q.id] !== undefined) return;
    const next = { ...answers, [q.id]: optionIdx };
    setAnswers(next);

    // Auto-capture wrong answers into Mistake Notebook
    if (optionIdx !== q.correctIndex) {
      recordMistake(q.id, lessonKey, optionIdx, "drill");
    }

    if (Object.keys(next).length === questions.length) {
      const existing: string[] = JSON.parse(
        localStorage.getItem("grammar-completed") || "[]"
      );
      if (!existing.includes(lessonKey)) {
        const nextCompleted = [...existing, lessonKey];
        localStorage.setItem(
          "grammar-completed",
          JSON.stringify(nextCompleted)
        );
        queueUserStatePatch({ grammarCompleted: nextCompleted });
        window.dispatchEvent(new Event("grammar-progress-updated"));
      }
      recordStudyActivity(1);
      showToast(
        lang === "bn" ? "অনুশীলনী সম্পন্ন! অগ্রগতি সংরক্ষিত হয়েছে।" : "Drill complete — progress saved!",
        "success"
      );
      setCompletedSaved(true);
    }
  };

  return (
    <section
      id="practice-drill"
      className="studio-card scroll-mt-28 rounded-2xl p-5 sm:p-6"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <div>
          <h2 className="text-lg font-bold tracking-[-0.015em] text-ink">
            {lang === "bn"
              ? "অনুশীলনী (Quick Practice)"
              : "Quick Practice Check"}
          </h2>
          <p className="mt-0.5 text-xs text-ink-muted sm:text-sm">
            {lang === "bn"
              ? "সব প্রশ্নের উত্তর দিলে পাঠটি সম্পন্ন হবে; ভুল উত্তরগুলো স্বয়ংক্রিয়ভাবে Mistake Notebook-এ জমা হয়।"
              : "Complete all questions to finish this lesson; wrong answers auto-save to your Mistake Notebook."}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {answeredCount > 0 && (
            <span className="rounded-lg border border-line-strong bg-surface-inset px-2.5 py-1.5 font-mono text-xs font-semibold tabular-nums text-ink">
              {correctCount}/{answeredCount}
            </span>
          )}

          {answeredCount > 0 && (
            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setCompletedSaved(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-inset px-3 py-1.5 text-xs font-medium text-ink-body transition hover:border-line-strong hover:bg-surface-hover hover:text-ink"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {lang === "bn" ? "আবার চেষ্টা" : "Reset"}
            </button>
          )}
        </div>
      </div>

      <div className="space-y-7">
        {questions.map((q, idx) => {
          const picked = answers[q.id];
          const answered = picked !== undefined;
          const isCorrect = picked === q.correctIndex;

          return (
            <div key={q.id} className="space-y-3">
              <div className="text-sm font-semibold text-ink">
                <BiText
                  text={{
                    en: `${idx + 1}. ${q.prompt.en}`,
                    bn: `${idx + 1}. ${q.prompt.bn}`,
                  }}
                  bnClassName="mt-0.5 text-xs font-normal text-ink-muted"
                />
              </div>

              <div className="grid gap-2">
                {q.options.map((opt, optIdx) => {
                  let stateStyle =
                    "border-line bg-surface-inset text-ink-body hover:border-line-strong hover:bg-surface-elevated hover:text-ink";
                  let badgeStyle =
                    "border-line bg-surface text-ink-muted";

                  if (answered) {
                    if (optIdx === q.correctIndex) {
                      stateStyle =
                        "border-emerald-500/50 bg-emerald-500/[0.1] text-emerald-950 dark:text-emerald-100";
                      badgeStyle =
                        "border-emerald-500/40 bg-emerald-500/20 text-emerald-700 dark:text-emerald-300";
                    } else if (optIdx === picked) {
                      stateStyle =
                        "border-rose-500/50 bg-rose-500/[0.1] text-rose-950 dark:text-rose-100";
                      badgeStyle =
                        "border-rose-500/40 bg-rose-500/20 text-rose-700 dark:text-rose-300";
                    } else {
                      stateStyle =
                        "border-line bg-surface-inset/50 text-ink-muted opacity-50";
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={answered}
                      onClick={() => selectOption(q, optIdx)}
                      className={`flex min-h-[46px] items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${stateStyle}`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border font-mono text-[11px] font-bold ${badgeStyle}`}
                        >
                          {OPTION_LETTERS[optIdx] ?? optIdx + 1}
                        </span>
                        <span>{opt}</span>
                      </span>
                      {answered && optIdx === q.correctIndex && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      )}
                      {answered &&
                        optIdx === picked &&
                        optIdx !== q.correctIndex && (
                          <XCircle className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                        )}
                    </button>
                  );
                })}
              </div>

              {answered && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-xl border px-3.5 py-3 text-xs leading-relaxed ${
                    isCorrect
                      ? "border-emerald-500/25 bg-emerald-500/[0.08] text-emerald-900 dark:text-emerald-200"
                      : "border-line bg-surface-inset text-ink-body"
                  }`}
                >
                  <BiText
                    text={q.explanation}
                    bnClassName="mt-1 opacity-85"
                  />
                  {!isCorrect && (
                    <p className="mt-2 inline-flex items-center gap-1.5 font-medium text-amber-700 dark:text-amber-300">
                      <BookmarkCheck className="h-3.5 w-3.5" />
                      {lang === "bn"
                        ? "পুনরায় অনুশীলনের জন্য Mistake Notebook-এ সংরক্ষিত হয়েছে।"
                        : "Saved to your Mistake Notebook for active recall."}
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {completedSaved && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/[0.1] px-4 py-3.5 text-sm font-medium text-emerald-900 dark:text-emerald-200">
          <span>
            {lang === "bn"
              ? "দারুণ! এই পাঠের অগ্রগতি সংরক্ষিত হয়েছে।"
              : "Lesson progress saved!"}
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs font-bold tabular-nums">
              Score: {correctCount}/{questions.length}
            </span>
            {wrongCount > 0 && (
              <Link
                href="/mistakes"
                className="inline-flex items-center gap-1 rounded-lg border border-line-strong bg-surface-inset px-2.5 py-1 text-xs font-semibold text-ink transition hover:bg-surface-hover"
              >
                {lang === "bn"
                  ? `${wrongCount}টি ভুল রিভিউ করুন`
                  : `Review ${wrongCount} Mistake${wrongCount > 1 ? "s" : ""}`}
                <ArrowRight className="h-3 w-3" />
              </Link>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
