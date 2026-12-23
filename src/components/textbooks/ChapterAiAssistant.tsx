"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardList,
  Copy,
  Eye,
  EyeOff,
  Loader2,
  MessageSquare,
  Minus,
  Plus,
  Quote,
  RotateCcw,
  Send,
  Sparkles,
  Trash2,
  Wand2,
  X,
  XCircle,
} from "lucide-react";
import type { SerializedChapter } from "@/lib/textbook-types";
import type {
  AssistantChatMessage,
  AssistantGeneratedQuestion,
  AssistantQuestionPresetType,
  AssistantQuestionRequest,
} from "@/lib/chapter-assistant-types";
import { useLanguage } from "../LanguageProvider";
import { USER_STATE_HYDRATED_EVENT, queueUserStatePatch } from "@/lib/user-sync";

const OPTION_LETTERS = ["A", "B", "C", "D", "E", "F"];
const QUICK_COUNTS = [5, 10, 15, 20] as const;

const QUESTION_TYPE_OPTIONS: {
  key: AssistantQuestionPresetType;
  label: string;
  bnLabel: string;
}[] = [
  { key: "MIXED", label: "Mixed Exam Pack", bnLabel: "মিশ্র পরীক্ষা সেট" },
  { key: "MCQ", label: "MCQs", bnLabel: "বহুনির্বাচনী (MCQ)" },
  {
    key: "TRUE_FALSE",
    label: "True / False + Support",
    bnLabel: "সত্য/মিথ্যা + সমর্থন",
  },
  { key: "FILL_BLANKS", label: "Fill in the Blanks", bnLabel: "শূন্যস্থান পূরণ" },
  { key: "SAQ", label: "Short Answer (1M)", bnLabel: "সংক্ষিপ্ত প্রশ্ন (১)" },
  { key: "LAQ", label: "Long Answer (2M)", bnLabel: "ব্যাখ্যামূলক প্রশ্ন (২)" },
];

const Q_TYPE_BADGE: Record<AssistantGeneratedQuestion["type"], string> = {
  MCQ: "MCQ",
  TRUE_FALSE: "True / False",
  FILL_BLANKS: "Fill Blanks",
  SAQ: "Short Answer",
  LAQ: "Long Answer",
};

function normalizeAns(s?: string): string {
  return (s ?? "").trim().toLowerCase().replace(/[.。]+$/, "");
}

function formatQuestionsForCopy(
  questions: AssistantGeneratedQuestion[],
  chapterTitle: string,
  includeAnswers: boolean
): string {
  const lines: string[] = [
    `${chapterTitle} — ${includeAnswers ? "Questions & Answers" : "Practice Worksheet"} (${questions.length} Questions)`,
    "=".repeat(50),
    "",
  ];

  questions.forEach((q, idx) => {
    const marksTag = q.marks ? ` [${q.marks}M]` : "";
    const unitTag = q.unitRef ? ` (${q.unitRef})` : "";
    lines.push(
      `${idx + 1}. [${Q_TYPE_BADGE[q.type]}] ${q.question}${unitTag}${marksTag}`
    );
    if (q.options && q.options.length > 0) {
      q.options.forEach((opt, oi) => {
        lines.push(`   (${OPTION_LETTERS[oi] ?? oi + 1}) ${opt}`);
      });
    }
    if (includeAnswers) {
      if (q.type === "TRUE_FALSE") {
        lines.push(
          `   Ans: ${q.isTrue ? "True" : "False"}${
            q.supportingStatement
              ? ` — Supporting Statement: "${q.supportingStatement}"`
              : ""
          }`
        );
      } else {
        lines.push(`   Ans: ${q.answer}`);
      }
      if (q.explanation) {
        lines.push(`   Note: ${q.explanation}`);
      }
    }
    lines.push("");
  });

  return lines.join("\n").trim();
}

/**
 * Interactive Q&A Set rendered inside an assistant message.
 * Supports clickable MCQs, True/False self-check with Supporting Statements,
 * individual & master answer toggles, and 1-click Copy (Q&A or Worksheet).
 */
function GeneratedQuestionsBlock({
  questions,
  chapterTitle,
}: {
  questions: AssistantGeneratedQuestion[];
  chapterTitle: string;
}) {
  const [revealAll, setRevealAll] = useState(true);
  const [revealedMap, setRevealedMap] = useState<Record<string, boolean>>({});
  const [mcqPicks, setMcqPicks] = useState<Record<string, number>>({});
  const [tfPicks, setTfPicks] = useState<Record<string, boolean>>({});
  const [copiedMode, setCopiedMode] = useState<"qa" | "qs" | null>(null);

  const totalMarks = questions.reduce((s, q) => s + (q.marks || 1), 0);

  const isShown = (qId: string) => revealAll || Boolean(revealedMap[qId]);
  const toggleOne = (qId: string) =>
    setRevealedMap((prev) => ({ ...prev, [qId]: !prev[qId] }));

  const handleCopy = async (mode: "qa" | "qs") => {
    try {
      const text = formatQuestionsForCopy(
        questions,
        chapterTitle,
        mode === "qa"
      );
      await navigator.clipboard.writeText(text);
      setCopiedMode(mode);
      setTimeout(() => setCopiedMode(null), 1600);
    } catch {
      // ignore
    }
  };

  return (
    <div className="mt-3 overflow-hidden rounded-xl border border-accent-border bg-bg">
      {/* Set Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surface-subtle/50 px-3 py-2.5">
        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
          <span className="inline-flex items-center gap-1 rounded-md border border-accent-border bg-accent-soft px-2 py-0.5 font-mono font-bold text-accent-text">
            <ClipboardList className="h-3 w-3" />
            {questions.length} Qs
          </span>
          <span className="rounded-md border border-line bg-surface px-2 py-0.5 font-mono font-semibold text-ink-muted">
            {totalMarks} Marks
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1">
          <button
            type="button"
            onClick={() => {
              setRevealAll((v) => !v);
              setRevealedMap({});
            }}
            className="inline-flex h-7 items-center gap-1 rounded-lg border border-line bg-surface px-2 text-[11px] font-semibold text-ink-body transition hover:border-line-strong hover:text-ink"
          >
            {revealAll ? (
              <>
                <EyeOff className="h-3 w-3" />
                Quiz Mode
              </>
            ) : (
              <>
                <Eye className="h-3 w-3" />
                Show Answers
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleCopy("qs")}
            title="Copy questions only (for testing)"
            className="inline-flex h-7 items-center gap-1 rounded-lg border border-line bg-surface px-2 text-[11px] font-medium text-ink-muted transition hover:border-line-strong hover:text-ink"
          >
            {copiedMode === "qs" ? (
              <Check className="h-3 w-3 text-emerald-500" />
            ) : (
              <Copy className="h-3 w-3" />
            )}
            Qs
          </button>

          <button
            type="button"
            onClick={() => handleCopy("qa")}
            title="Copy all questions with answers"
            className="inline-flex h-7 items-center gap-1 rounded-lg border border-accent-border bg-accent-soft px-2 text-[11px] font-semibold text-accent-text transition hover:bg-accent hover:text-accent-fg"
          >
            {copiedMode === "qa" ? (
              <Check className="h-3 w-3" />
            ) : (
              <Copy className="h-3 w-3" />
            )}
            {copiedMode === "qa" ? "Copied" : "Copy Q&A"}
          </button>
        </div>
      </div>

      {/* Questions List */}
      <div className="divide-y divide-line">
        {questions.map((q, qi) => {
          const shown = isShown(q.id);
          const pickedMcq = mcqPicks[q.id];
          const pickedTf = tfPicks[q.id];

          return (
            <div key={q.id} className="space-y-2 p-3 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-mono text-[11px] font-bold text-accent-text">
                    Q{qi + 1}
                  </span>
                  <span className="rounded bg-surface-subtle px-1.5 py-0.5 font-mono text-[10px] font-semibold text-ink-muted">
                    {Q_TYPE_BADGE[q.type]}
                  </span>
                  {q.unitRef && (
                    <span className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[10px] text-ink-muted">
                      {q.unitRef}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  {q.marks && (
                    <span className="font-mono text-[10px] font-semibold text-ink-muted">
                      [{q.marks}M]
                    </span>
                  )}
                  {!revealAll && q.type !== "MCQ" && q.type !== "TRUE_FALSE" && (
                    <button
                      type="button"
                      onClick={() => toggleOne(q.id)}
                      className="rounded-md border border-line bg-surface px-2 py-0.5 text-[10.5px] font-semibold text-accent-text transition hover:border-accent-border"
                    >
                      {shown ? "Hide" : "Answer"}
                    </button>
                  )}
                </div>
              </div>

              <p className="text-xs font-semibold leading-relaxed text-ink sm:text-sm">
                {q.question}
              </p>

              {/* MCQ Options */}
              {q.type === "MCQ" && q.options && q.options.length > 0 && (
                <div className="grid gap-1.5 pt-0.5">
                  {q.options.map((opt, oi) => {
                    const answered = pickedMcq !== undefined || shown;
                    const isCorrect =
                      normalizeAns(opt) === normalizeAns(q.answer);
                    const isPicked = pickedMcq === oi;
                    let cls =
                      "border-line bg-surface text-ink-body hover:border-line-strong hover:text-ink";
                    if (answered) {
                      if (isCorrect) {
                        cls =
                          "border-emerald-500/70 bg-emerald-500/12 text-emerald-900 dark:text-emerald-200 font-semibold bg-emerald-500/12 text-emerald-900 dark:text-emerald-200";
                      } else if (isPicked) {
                        cls =
                          "border-rose-500/70 bg-rose-500/12 text-rose-900 dark:text-rose-200";
                      } else {
                        cls = "border-line bg-surface/50 text-ink-muted opacity-65";
                      }
                    }

                    return (
                      <button
                        key={oi}
                        type="button"
                        disabled={pickedMcq !== undefined}
                        onClick={() =>
                          setMcqPicks((prev) => ({ ...prev, [q.id]: oi }))
                        }
                        className={`flex items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-left text-xs transition ${cls}`}
                      >
                        <span>
                          <strong className="mr-1.5 font-mono text-[10.5px] opacity-65">
                            ({OPTION_LETTERS[oi] ?? oi + 1})
                          </strong>
                          {opt}
                        </span>
                        {answered && isCorrect && (
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                        )}
                        {answered && isPicked && !isCorrect && (
                          <XCircle className="h-3.5 w-3.5 shrink-0 text-rose-500" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* True / False Interactive Buttons */}
              {q.type === "TRUE_FALSE" && (
                <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                  {[true, false].map((val) => {
                    const answered = pickedTf !== undefined || shown;
                    const actual = Boolean(q.isTrue);
                    const isCorrect = actual === val;
                    const isPicked = pickedTf === val;

                    let cls =
                      "border-line bg-surface text-ink-body hover:border-line-strong";
                    if (answered) {
                      if (isCorrect) {
                        cls =
                          "border-emerald-500/70 bg-emerald-500/12 font-bold text-emerald-900 dark:text-emerald-200";
                      } else if (isPicked) {
                        cls =
                          "border-rose-500/70 bg-rose-500/10 font-bold text-rose-900 dark:text-rose-200";
                      } else {
                        cls = "border-line bg-surface/50 text-ink-muted opacity-55";
                      }
                    }

                    return (
                      <button
                        key={String(val)}
                        type="button"
                        disabled={pickedTf !== undefined}
                        onClick={() =>
                          setTfPicks((prev) => ({ ...prev, [q.id]: val }))
                        }
                        className={`h-7 rounded-lg border px-3 text-xs font-semibold transition ${cls}`}
                      >
                        {val ? "True (T)" : "False (F)"}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Supporting Statement for True / False */}
              {q.type === "TRUE_FALSE" &&
                (shown || pickedTf !== undefined) &&
                q.supportingStatement && (
                  <div className="flex items-start gap-1.5 rounded-lg border border-line bg-surface px-2.5 py-2 text-[11px] leading-relaxed text-ink-body">
                    <Quote className="mt-0.5 h-3 w-3 shrink-0 text-accent-text" />
                    <span>
                      <strong className="text-accent-text">Support: </strong>
                      <em>&ldquo;{q.supportingStatement}&rdquo;</em>
                    </span>
                  </div>
                )}

              {/* Answer Box for FILL_BLANKS / SAQ / LAQ / MCQ Explanation */}
              {((q.type !== "MCQ" && q.type !== "TRUE_FALSE" && shown) ||
                ((q.type === "MCQ" || q.type === "TRUE_FALSE") &&
                  (shown ||
                    pickedMcq !== undefined ||
                    pickedTf !== undefined) &&
                  q.explanation)) && (
                <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/[0.08] px-2.5 py-2 text-xs leading-relaxed text-emerald-900 dark:text-emerald-200">
                  {q.type !== "MCQ" && q.type !== "TRUE_FALSE" && (
                    <p>
                      <strong className="font-bold">Ans: </strong>
                      <span className="whitespace-pre-line">{q.answer}</span>
                    </p>
                  )}
                  {q.explanation && (
                    <p className="mt-0.5 text-[11px] opacity-85">
                      <strong>Note: </strong>
                      {q.explanation}
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface ChapterAiAssistantProps {
  chapter: SerializedChapter;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  hasBackTopButton?: boolean;
}

let chapterAiMsgSeq = 0;
function nextChapterAiMsgId(prefix: "u" | "a"): string {
  chapterAiMsgSeq += 1;
  return `${prefix}-${chapterAiMsgSeq}`;
}

export function ChapterAiAssistant({
  chapter,
  open,
  onOpenChange,
  hasBackTopButton = false,
}: ChapterAiAssistantProps) {
  const { lang } = useLanguage();
  const [panelTab, setPanelTab] = useState<"chat" | "generator">("chat");
  const [messages, setMessages] = useState<AssistantChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Quick Question Generator Studio state
  const [qCount, setQCount] = useState<number>(10);
  const [qType, setQType] = useState<AssistantQuestionPresetType>("MIXED");
  const [qUnitIndex, setQUnitIndex] = useState<number | "all">("all");
  const [qFocus, setQFocus] = useState<string>("");

  const scrollEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const hydratedKeyRef = useRef<string | null>(null);
  const storageKey = `lexicon-chapter-ai-v1:${chapter.id}`;

  // Hydrate per-chapter chat history (from localStorage & MongoDB sync)
  useEffect(() => {
    const loadHistory = () => {
      try {
        const saved = localStorage.getItem(storageKey);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            hydratedKeyRef.current = storageKey;
            setMessages(parsed as AssistantChatMessage[]);
            return;
          }
        }
      } catch {
        // ignore
      }
      hydratedKeyRef.current = storageKey;
      setMessages([]);
    };
    const id = window.setTimeout(loadHistory, 0);
    window.addEventListener(USER_STATE_HYDRATED_EVENT, loadHistory);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener(USER_STATE_HYDRATED_EVENT, loadHistory);
    };
  }, [storageKey]);

  // Persist per-chapter chat history locally & to MongoDB (after hydration completes)
  useEffect(() => {
    if (hydratedKeyRef.current !== storageKey) return;
    const trimmed = messages.slice(-24);
    try {
      if (trimmed.length === 0) {
        localStorage.removeItem(storageKey);
      } else {
        localStorage.setItem(storageKey, JSON.stringify(trimmed));
      }
    } catch {
      // ignore
    }
    queueUserStatePatch({
      chapterAiChatEntry: { chapterId: chapter.id, messages: trimmed },
    });
  }, [messages, storageKey, chapter.id]);

  // Scroll to newest message & focus input when drawer opens
  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => {
      scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
      if (panelTab === "chat") {
        inputRef.current?.focus();
      }
    }, 80);
    return () => window.clearTimeout(t);
  }, [open, messages.length, loading, panelTab]);

  // Esc closes drawer
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  const sendMessage = async (
    textToSend: string,
    questionRequest?: AssistantQuestionRequest
  ) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const userMsg: AssistantChatMessage = {
      id: nextChapterAiMsgId("u"),
      role: "user",
      text: trimmed,
    };

    const recentHistory = messages.slice(-8).map((m) => ({
      role: m.role,
      text: m.text,
    }));

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setError(null);
    setPanelTab("chat");
    setLoading(true);

    try {
      const res = await fetch(
        `/api/textbooks/chapter/${encodeURIComponent(chapter.id)}/assistant`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: trimmed,
            lang,
            history: recentHistory,
            questionRequest,
          }),
        }
      );

      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error || `Request failed (HTTP ${res.status})`);
      }

      const aiMsg: AssistantChatMessage = {
        id: nextChapterAiMsgId("a"),
        role: "assistant",
        text: String(json.reply ?? ""),
        bengaliSummary: json.bengaliSummary || undefined,
        questions:
          Array.isArray(json.questions) && json.questions.length > 0
            ? json.questions
            : undefined,
        followUps:
          Array.isArray(json.followUps) && json.followUps.length > 0
            ? json.followUps
            : undefined,
        modelUsed: json.modelUsed || undefined,
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to reach Chapter AI."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateQuestionSet = () => {
    const typeLabel =
      QUESTION_TYPE_OPTIONS.find((o) => o.key === qType)?.label ?? qType;
    const scopeLabel =
      qUnitIndex === "all"
        ? "the whole chapter (all units)"
        : `Unit ${qUnitIndex + 1} (${chapter.units[qUnitIndex]?.title || `Unit ${qUnitIndex + 1}`})`;

    const promptText = `Generate ${qCount} ${typeLabel} questions with complete answers from ${scopeLabel}.${
      qFocus.trim() ? ` Focus on: ${qFocus.trim()}` : ""
    }`;

    sendMessage(promptText, {
      count: qCount,
      type: qType,
      unitIndex: qUnitIndex,
      customFocus: qFocus.trim() || undefined,
    });
  };

  const starterPrompts = [
    {
      en: "Summarize the whole chapter in simple points",
      bn: "পুরো অধ্যায়টির সহজ সারাংশ দাও",
      qReq: undefined,
    },
    {
      en: "Generate 10 mixed exam questions with answers from the whole chapter",
      bn: "পুরো অধ্যায় থেকে উত্তরসহ ১০টি মিশ্র প্রশ্ন তৈরি করো",
      qReq: { count: 10, type: "MIXED" as const, unitIndex: "all" as const },
    },
    {
      en: "List important hard words from this chapter with Bengali meanings",
      bn: "এই অধ্যায়ের কঠিন শব্দগুলোর বাংলা অর্থ দাও",
      qReq: undefined,
    },
    {
      en: "Generate 5 True/False with supporting statements from the chapter",
      bn: "সমর্থনকারী বাক্যসহ ৫টি সত্য/মিথ্যা প্রশ্ন তৈরি করো",
      qReq: { count: 5, type: "TRUE_FALSE" as const, unitIndex: "all" as const },
    },
  ];

  return (
    <>
      {/* Floating Launcher Pill (Hidden when Drawer is Open or Printing) */}
      {!open && (
        <button
          type="button"
          onClick={() => onOpenChange(true)}
          aria-label="Open Chapter AI Assistant"
          className={`print-hidden studio-btn-primary fixed right-4 z-[35] inline-flex h-11 items-center gap-2 rounded-full px-4 text-xs font-semibold transition md:right-6 ${
            hasBackTopButton
              ? "bottom-[8.5rem] md:bottom-[4.75rem]"
              : "bottom-20 md:bottom-6"
          }`}
        >
          <Sparkles className="h-4 w-4 shrink-0" />
          <span>{lang === "bn" ? "অধ্যায় AI সহায়ক" : "Ask Chapter AI"}</span>
          {messages.length > 0 && (
            <span className="rounded-full bg-bg text-accent-text px-1.5 py-0.5 font-mono text-[10px] font-bold">
              {messages.filter((m) => m.role === "assistant").length}
            </span>
          )}
        </button>
      )}

      {/* Slide-Over AI Assistant Drawer */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Chapter AI Assistant for ${chapter.title}`}
          className="print-hidden fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs"
          onClick={() => onOpenChange(false)}
        >
          <div
            style={{ width: "min(540px, 100vw)" }}
            className="flex h-full flex-col border-l border-line bg-bg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer Header */}
            <div className="border-b border-line bg-surface px-4 py-3.5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-fg shadow-2xs">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <h2 className="truncate text-sm font-bold text-ink">
                      {lang === "bn"
                        ? "অধ্যায় AI টিউটর ও প্রশ্ন নির্মাতা"
                        : "Chapter AI Assistant"}
                    </h2>
                    <p className="truncate text-[11px] text-ink-muted">
                      Class {chapter.classLevel} · {chapter.title} (
                      {chapter.unitCount} Units)
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  {messages.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setMessages([]);
                        setError(null);
                      }}
                      title="Clear chat history for this chapter"
                      aria-label="Clear chat history"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-bg text-ink-muted transition hover:border-rose-500/40 hover:text-rose-600 dark:hover:text-rose-600 dark:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onOpenChange(false)}
                    aria-label="Close Chapter AI Assistant"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-bg text-ink-muted transition hover:border-line-strong hover:text-ink"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Chat vs. Quick Question Generator Tabs */}
              <div className="mt-3 grid grid-cols-2 gap-1 rounded-xl border border-line bg-bg p-1 text-xs">
                <button
                  type="button"
                  onClick={() => setPanelTab("chat")}
                  aria-pressed={panelTab === "chat"}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-1.5 font-semibold transition ${
                    panelTab === "chat"
                      ? "bg-accent text-accent-fg shadow-2xs"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>{lang === "bn" ? "যেকোনো প্রশ্ন করুন" : "Ask Anything"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPanelTab("generator")}
                  aria-pressed={panelTab === "generator"}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-1.5 font-semibold transition ${
                    panelTab === "generator"
                      ? "bg-accent text-accent-fg shadow-2xs"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  <Wand2 className="h-3.5 w-3.5" />
                  <span>
                    {lang === "bn" ? "প্রশ্ন তৈরি করুন" : "Generate Questions"}
                  </span>
                </button>
              </div>
            </div>

            {/* =============================================================
                TAB A: QUICK QUESTION SET GENERATOR PANEL
               ============================================================= */}
            {panelTab === "generator" ? (
              <div className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-5">
                <div className="rounded-xl border border-accent-border bg-accent-soft/50 p-3.5 text-xs leading-relaxed text-ink-body">
                  <p className="font-bold text-accent-text">
                    Instant Chapter Question Generator
                  </p>
                  <p className="mt-1">
                    Pick how many questions you want and their format — Lexicon AI
                    reads the entire chapter from MongoDB and creates questions
                    with complete answers and supporting statements.
                  </p>
                </div>

                {/* 1. Number of Questions */}
                <div>
                  <label className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                    1. Number of Questions (1–25)
                  </label>
                  <div className="flex flex-wrap items-center gap-2">
                    {QUICK_COUNTS.map((cnt) => (
                      <button
                        key={cnt}
                        type="button"
                        onClick={() => setQCount(cnt)}
                        aria-pressed={qCount === cnt}
                        className={`h-9 rounded-xl border px-3.5 font-mono text-xs font-bold transition ${
                          qCount === cnt
                            ? "border-accent bg-accent text-accent-fg shadow-2xs"
                            : "border-line bg-surface text-ink-body hover:border-line-strong hover:text-ink"
                        }`}
                      >
                        {cnt} Qs
                      </button>
                    ))}

                    <div className="ml-auto inline-flex items-center gap-1 rounded-xl border border-line bg-surface p-1">
                      <button
                        type="button"
                        onClick={() => setQCount((c) => Math.max(1, c - 1))}
                        aria-label="Decrease question count"
                        className="flex h-7 w-7 items-center justify-center rounded-lg bg-bg text-ink hover:bg-surface-subtle"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-8 text-center font-mono text-xs font-bold text-ink">
                        {qCount}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQCount((c) => Math.min(25, c + 1))}
                        aria-label="Increase question count"
                        className="flex h-7 w-7 items-center justify-center rounded-lg bg-bg text-ink hover:bg-surface-subtle"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* 2. Question Type */}
                <div>
                  <label className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                    2. Question Format
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {QUESTION_TYPE_OPTIONS.map((opt) => {
                      const active = qType === opt.key;
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => setQType(opt.key)}
                          aria-pressed={active}
                          className={`rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition ${
                            active
                              ? "border-accent-border bg-accent-soft text-accent-text"
                              : "border-line bg-surface text-ink-body hover:border-line-strong hover:text-ink"
                          }`}
                        >
                          {lang === "bn" ? opt.bnLabel : opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Scope (Whole Chapter vs Specific Unit) */}
                <div>
                  <label className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                    3. Coverage Scope
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => setQUnitIndex("all")}
                      aria-pressed={qUnitIndex === "all"}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                        qUnitIndex === "all"
                          ? "border-accent-border bg-accent-soft text-accent-text"
                          : "border-line bg-surface text-ink-body hover:border-line-strong hover:text-ink"
                      }`}
                    >
                      Whole Chapter ({chapter.units.length} Units)
                    </button>
                    {chapter.units.map((u, idx) => (
                      <button
                        key={u.id}
                        type="button"
                        onClick={() => setQUnitIndex(idx)}
                        aria-pressed={qUnitIndex === idx}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                          qUnitIndex === idx
                            ? "border-accent-border bg-accent-soft font-semibold text-accent-text"
                            : "border-line bg-surface text-ink-body hover:border-line-strong hover:text-ink"
                        }`}
                      >
                        {u.title || `Unit ${idx + 1}`}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 4. Optional Focus */}
                <div>
                  <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                    4. Custom Focus (Optional)
                  </label>
                  <input
                    value={qFocus}
                    onChange={(e) => setQFocus(e.target.value)}
                    placeholder="e.g. Focus on vocabulary, grammar from text, or tricky exam questions..."
                    className="w-full rounded-xl border border-line bg-surface px-3.5 py-2.5 text-xs text-ink outline-none placeholder:text-ink-muted focus:border-accent-border"
                  />
                </div>

                <button
                  type="button"
                  disabled={loading}
                  onClick={handleGenerateQuestionSet}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 text-sm font-semibold text-accent-fg shadow-xs transition hover:bg-accent-hover disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Generating {qCount} Questions...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      <span>Generate {qCount} Questions With Answers</span>
                    </>
                  )}
                </button>
              </div>
            ) : (
              /* ===========================================================
                 TAB B: CONVERSATIONAL CHAPTER TUTOR + Q&A CARDS
                 =========================================================== */
              <>
                <div className="flex-1 space-y-4 overflow-y-auto p-4">
                  {/* Empty State with Grounded Starter Prompts */}
                  {messages.length === 0 && !loading && (
                    <div className="space-y-4 py-2">
                      <div className="studio-bento rounded-2xl p-4 text-xs leading-relaxed text-ink-body">
                        <div className="mb-2 inline-flex items-center gap-1.5 font-bold text-accent-text">
                          <BookOpen className="h-3.5 w-3.5" />
                          <span>Grounded in &ldquo;{chapter.title}&rdquo;</span>
                        </div>
                        <p>
                          {lang === "bn"
                            ? "এই অধ্যায় সম্পর্কে যেকোনো প্রশ্ন করুন—কঠিন শব্দের অর্থ, চরিত্র বিশ্লেষণ, সারাংশ, বাংলা ব্যাখ্যা অথবা পুরো অধ্যায় থেকে যতগুলো ইচ্ছা প্রশ্ন ও উত্তর তৈরি করতে বলুন।"
                            : "Ask me anything about this chapter—word meanings, Bengali explanations, character sketches, summaries, or ask me to generate any number of questions with answers from the whole chapter."}
                        </p>
                      </div>

                      <div className="space-y-2">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                          Try Asking
                        </p>
                        {starterPrompts.map((sp, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() =>
                              sendMessage(
                                lang === "bn" ? sp.bn : sp.en,
                                sp.qReq
                              )
                            }
                            className="flex w-full items-center justify-between gap-2 rounded-xl border border-line bg-surface px-3.5 py-2.5 text-left text-xs font-medium text-ink transition hover:border-accent-border hover:bg-accent-soft"
                          >
                            <span>{lang === "bn" ? sp.bn : sp.en}</span>
                            <Sparkles className="h-3.5 w-3.5 shrink-0 text-accent-text" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Chat Message Bubbles */}
                  {messages.map((msg) => {
                    const isUser = msg.role === "user";
                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${
                          isUser ? "items-end" : "items-start"
                        }`}
                      >
                        <div
                          style={isUser ? { maxWidth: "88%" } : undefined}
                          className={`rounded-2xl px-4 py-3 text-xs leading-relaxed sm:text-sm ${
                            isUser
                              ? "bg-accent text-accent-fg shadow-2xs"
                              : "w-full border border-line bg-surface text-ink shadow-2xs"
                          }`}
                        >
                          <p className="whitespace-pre-line">{msg.text}</p>

                          {/* Optional Bengali Summary */}
                          {!isUser && msg.bengaliSummary && (
                            <div className="mt-2.5 rounded-xl border-l-3 border-l-accent bg-bg px-3 py-2 text-xs leading-relaxed text-ink-body">
                              <span className="font-bold text-accent-text">
                                বাংলা সারাংশ:{" "}
                              </span>
                              <span className="whitespace-pre-line">
                                {msg.bengaliSummary}
                              </span>
                            </div>
                          )}

                          {/* Interactive Generated Questions Block */}
                          {!isUser &&
                            msg.questions &&
                            msg.questions.length > 0 && (
                              <GeneratedQuestionsBlock
                                questions={msg.questions}
                                chapterTitle={chapter.title}
                              />
                            )}

                          {/* Model Tag */}
                          {!isUser && msg.modelUsed && (
                            <p className="mt-2 font-mono text-[10px] text-ink-muted">
                              {msg.modelUsed}
                            </p>
                          )}
                        </div>

                        {/* Smart Follow-Up Suggestions */}
                        {!isUser &&
                          msg.followUps &&
                          msg.followUps.length > 0 &&
                          !loading && (
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {msg.followUps.map((fu, fi) => (
                                <button
                                  key={fi}
                                  type="button"
                                  onClick={() => sendMessage(fu)}
                                  className="rounded-lg border border-line bg-surface px-2.5 py-1 text-[11px] font-medium text-ink-body transition hover:border-accent-border hover:bg-accent-soft hover:text-accent-text"
                                >
                                  {fu}
                                </button>
                              ))}
                            </div>
                          )}
                      </div>
                    );
                  })}

                  {/* Loading Bubble */}
                  {loading && (
                    <div className="flex items-center gap-2.5 studio-bento rounded-2xl px-4 py-3 text-xs font-medium text-ink-muted">
                      <Loader2 className="h-4 w-4 animate-spin text-accent-text" />
                      <span>
                        Reading all {chapter.unitCount} unit
                        {chapter.unitCount === 1 ? "" : "s"} &amp; preparing
                        response...
                      </span>
                    </div>
                  )}

                  {/* Error Banner */}
                  {error && (
                    <div className="flex items-start justify-between gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-xs font-semibold text-rose-700 dark:text-rose-300">
                      <span className="inline-flex items-start gap-2">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        {error}
                      </span>
                      <button
                        type="button"
                        onClick={() => setError(null)}
                        aria-label="Dismiss error"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}

                  <div ref={scrollEndRef} />
                </div>

                {/* Chat Composer Footer */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendMessage(input);
                  }}
                  className="border-t border-line bg-surface p-3"
                >
                  <div className="flex items-end gap-2">
                    <textarea
                      ref={inputRef}
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          sendMessage(input);
                        }
                      }}
                      rows={2}
                      placeholder={
                        lang === "bn"
                          ? "যেকোনো প্রশ্ন করুন বা লিখুন: 'পুরো অধ্যায় থেকে ১০টি প্রশ্ন উত্তরসহ দাও'..."
                          : "Ask anything or type: 'Generate 12 questions with answers from the whole chapter'..."
                      }
                      aria-label="Ask Chapter AI Assistant"
                      className="flex-1 rounded-xl border border-line bg-bg px-3.5 py-2 text-xs leading-relaxed text-ink outline-none placeholder:text-ink-muted focus:border-accent-border"
                    />
                    <button
                      type="submit"
                      disabled={!input.trim() || loading}
                      aria-label="Send message"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-fg shadow-2xs transition hover:bg-accent-hover disabled:opacity-45"
                    >
                      {loading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Send className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between text-[10.5px] text-ink-muted">
                    <span>Press Enter to send · Shift+Enter for new line</span>
                    <button
                      type="button"
                      onClick={() => setPanelTab("generator")}
                      className="inline-flex items-center gap-1 font-semibold text-accent-text hover:underline"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Question Builder
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
