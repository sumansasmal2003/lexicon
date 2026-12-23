"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  RotateCcw,
  Send,
  Sparkles,
  X,
  XCircle,
} from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import {
  GRAMMAR_AI_PREFIX,
  USER_STATE_HYDRATED_EVENT,
  queueUserStatePatch,
} from "@/lib/user-sync";

interface QuizItem {
  prompt: { en: string; bn: string };
  options: string[];
  correctIndex: number;
  explanation: { en: string; bn: string };
}

interface ChatMsg {
  id: string;
  role: "user" | "assistant";
  text: string;
  textBn?: string;
  keyTakeaways?: string[];
  quiz?: QuizItem[];
  modelUsed?: string;
}

let grammarMsgCounter = 0;
function nextGrammarMsgId(prefix: "u" | "a"): string {
  grammarMsgCounter += 1;
  return `${prefix}-${grammarMsgCounter}`;
}

function GrammarAiAssistantInner({
  stageSlug,
  slug,
  chapterTitle,
  hasBackTopButton = false,
}: {
  stageSlug: string;
  slug: string;
  chapterTitle: string;
  hasBackTopButton?: boolean;
}) {
  const { lang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"ask" | "quiz">("ask");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const scrollRef = useRef<HTMLDivElement>(null);
  const hydratedKeyRef = useRef<string | null>(null);
  const lessonKey = `${stageSlug}/${slug}`;
  const storageKey = `${GRAMMAR_AI_PREFIX}${lessonKey}`;

  // Hydrate saved Gemini tutor chat history for this grammar chapter
  useEffect(() => {
    const loadHistory = () => {
      try {
        const raw = localStorage.getItem(storageKey);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            hydratedKeyRef.current = storageKey;
            setMessages(parsed as ChatMsg[]);
            return;
          }
        }
      } catch {
        // ignore storage errors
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

  // Persist tutor chat history locally & to MongoDB after hydration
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
      // ignore quota errors
    }
    queueUserStatePatch({
      grammarAiChatEntry: { lessonKey, messages: trimmed },
    });
  }, [messages, storageKey, lessonKey]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const sendMessage = async (textToSend: string, targetMode: "ask" | "quiz") => {
    const clean = textToSend.trim();
    if (!clean || loading) return;

    const userMsg: ChatMsg = {
      id: nextGrammarMsgId("u"),
      role: "user",
      text: clean,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setError(null);
    setLoading(true);

    try {
      const res = await fetch(
        `/api/grammar/lessons/${stageSlug}/${slug}/assistant`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: clean,
            mode: targetMode,
            questionCount: 4,
            history: nextHistory
              .slice(-6)
              .map((m) => ({ role: m.role, text: m.text })),
          }),
        }
      );
      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error || "Gemini tutor failed to respond.");
      }

      setMessages((prev) => [
        ...prev,
        {
          id: nextGrammarMsgId("a"),
          role: "assistant",
          text: String(json.answer ?? ""),
          textBn: json.answerBn ? String(json.answerBn) : undefined,
          keyTakeaways: Array.isArray(json.keyTakeaways)
            ? json.keyTakeaways
            : [],
          quiz: Array.isArray(json.quiz) ? json.quiz : [],
          modelUsed: json.modelUsed ? String(json.modelUsed) : undefined,
        },
      ]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error.");
    } finally {
      setLoading(false);
    }
  };

  const quickPrompts = [
    {
      label: lang === "bn" ? "সহজ বাংলায় বোঝান" : "Explain simply in বাংলা",
      text: "Explain the core rules of this chapter very simply in English and Bengali with 3 everyday examples.",
      mode: "ask" as const,
    },
    {
      label: lang === "bn" ? "পরীক্ষার ফাঁদ" : "Common exam traps",
      text: "List the top 3 exam traps and confusing mistakes students make in this chapter.",
      mode: "ask" as const,
    },
    {
      label: lang === "bn" ? "৪টি MCQ কুইজ" : "Generate 4 MCQs",
      text: "Test the trickiest rules in this chapter",
      mode: "quiz" as const,
    },
  ];

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open Gemini Grammar Tutor"
          className={`studio-btn-primary print-hidden fixed right-4 z-[35] inline-flex h-11 items-center gap-2 rounded-full px-4 text-xs font-semibold transition md:right-6 ${
            hasBackTopButton
              ? "bottom-[8.5rem] md:bottom-[4.75rem]"
              : "bottom-20 md:bottom-6"
          }`}
        >
          <Sparkles className="h-4 w-4 shrink-0" />
          <span>{lang === "bn" ? "Gemini টিউটর" : "Ask Gemini"}</span>
        </button>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Gemini Grammar Tutor"
            onClick={() => setOpen(false)}
            className="print-hidden fixed inset-0 z-[125] flex justify-end bg-black/65 backdrop-blur-xs"
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-md flex-col border-l border-line-strong bg-surface-elevated shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between gap-2 border-b border-line px-4 py-3.5">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 shrink-0 text-ink" />
                    <h2 className="truncate text-sm font-bold text-ink">
                      Gemini Grammar Tutor
                    </h2>
                  </div>
                  <p className="truncate text-[11px] text-ink-muted">
                    {chapterTitle}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  {messages.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setMessages([]);
                        setQuizAnswers({});
                        setError(null);
                      }}
                      title="Clear chat"
                      aria-label="Clear chat"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface-inset text-ink-muted hover:text-ink"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close tutor"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface-inset text-ink-muted hover:text-ink"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Mode Switch */}
              <div className="border-b border-line bg-surface-inset/60 px-4 py-2">
                <div className="grid grid-cols-2 gap-1 rounded-xl border border-line bg-surface p-0.5 text-xs">
                  {(
                    [
                      { key: "ask" as const, label: "Ask Doubts" },
                      { key: "quiz" as const, label: "Generate Quiz" },
                    ] as const
                  ).map((m) => (
                    <button
                      key={m.key}
                      type="button"
                      onClick={() => setMode(m.key)}
                      className={`rounded-lg py-1.5 font-semibold transition ${
                        mode === m.key
                          ? "studio-btn-primary"
                          : "text-ink-muted hover:text-ink"
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Messages */}
              <div
                ref={scrollRef}
                className="flex-1 space-y-3 overflow-y-auto p-4 text-xs"
              >
                {messages.length === 0 && (
                  <div className="space-y-3 py-4">
                    <p className="text-ink-muted">
                      Ask any bilingual doubt about this chapter, or generate
                      fresh practice MCQs powered by Gemini AI.
                    </p>
                    <div className="space-y-1.5">
                      {quickPrompts.map((qp) => (
                        <button
                          key={qp.label}
                          type="button"
                          onClick={() => void sendMessage(qp.text, qp.mode)}
                          className="flex w-full items-center justify-between rounded-xl border border-line bg-surface-inset px-3.5 py-2.5 text-left font-medium text-ink transition hover:border-line-strong hover:bg-surface-hover"
                        >
                          <span>{qp.label}</span>
                          <Sparkles className="h-3 w-3 text-ink-muted" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`rounded-2xl p-3.5 ${
                      msg.role === "user"
                        ? "ml-8 bg-accent text-accent-fg"
                        : "mr-4 border border-line bg-surface-inset text-ink-body"
                    }`}
                  >
                    <p className="whitespace-pre-line leading-relaxed">
                      {msg.text}
                    </p>
                    {msg.textBn && (
                      <p className="mt-2 whitespace-pre-line border-t border-line pt-2 leading-relaxed text-ink">
                        {msg.textBn}
                      </p>
                    )}

                    {msg.keyTakeaways && msg.keyTakeaways.length > 0 && (
                      <ul className="mt-2 space-y-1 border-t border-line pt-2 text-[11px] text-ink-muted">
                        {msg.keyTakeaways.map((kt, ki) => (
                          <li key={ki}>• {kt}</li>
                        ))}
                      </ul>
                    )}

                    {msg.quiz && msg.quiz.length > 0 && (
                      <div className="mt-3 space-y-3 border-t border-line pt-3">
                        {msg.quiz.map((q, qi) => {
                          const qKey = `${msg.id}-${qi}`;
                          const picked = quizAnswers[qKey];
                          const answered = picked !== undefined;
                          return (
                            <div
                              key={qKey}
                              className="space-y-1.5 rounded-xl border border-line bg-surface p-3"
                            >
                              <p className="font-semibold text-ink">
                                {qi + 1}. {q.prompt.en}
                              </p>
                              {q.prompt.bn && (
                                <p className="text-[11px] text-ink-muted">
                                  {q.prompt.bn}
                                </p>
                              )}
                              <div className="space-y-1 pt-1">
                                {q.options.map((opt, oi) => {
                                  let cls =
                                    "border-line bg-surface-inset text-ink-body hover:border-line-strong";
                                  if (answered) {
                                    if (oi === q.correctIndex) {
                                      cls =
                                        "border-emerald-500/50 bg-emerald-500/12 text-emerald-900 dark:text-emerald-200";
                                    } else if (oi === picked) {
                                      cls =
                                        "border-rose-500/50 bg-rose-500/12 text-rose-900 dark:text-rose-200";
                                    } else {
                                      cls = "border-line opacity-55";
                                    }
                                  }
                                  return (
                                    <button
                                      key={oi}
                                      type="button"
                                      disabled={answered}
                                      onClick={() =>
                                        setQuizAnswers((p) => ({
                                          ...p,
                                          [qKey]: oi,
                                        }))
                                      }
                                      className={`flex w-full items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-left transition ${cls}`}
                                    >
                                      <span>{opt}</span>
                                      {answered && oi === q.correctIndex && (
                                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                                      )}
                                      {answered &&
                                        oi === picked &&
                                        oi !== q.correctIndex && (
                                          <XCircle className="h-3.5 w-3.5 shrink-0 text-rose-600 dark:text-rose-400" />
                                        )}
                                    </button>
                                  );
                                })}
                              </div>
                              {answered && (
                                <p className="pt-1 text-[11px] text-ink-muted">
                                  {lang === "bn"
                                    ? q.explanation.bn
                                    : q.explanation.en}
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {msg.modelUsed && (
                      <p className="mt-2 font-mono text-[10px] text-ink-muted">
                        {msg.modelUsed}
                      </p>
                    )}
                  </div>
                ))}

                {loading && (
                  <div className="mr-8 flex items-center gap-2 rounded-2xl border border-line bg-surface-inset px-3.5 py-3 text-ink-muted">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>Gemini AI is thinking...</span>
                  </div>
                )}

                {error && (
                  <div className="flex items-start gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-rose-700 dark:text-rose-300">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}
              </div>

              {/* Input Bar */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void sendMessage(input, mode);
                }}
                className="flex items-center gap-2 border-t border-line p-3"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={
                    mode === "quiz"
                      ? "Topic to quiz (e.g. pronoun rule)..."
                      : "Ask a grammar question..."
                  }
                  className="h-10 flex-1 rounded-xl border border-line bg-surface-inset px-3 text-xs text-ink outline-none placeholder:text-ink-muted focus:border-line-strong"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || loading}
                  aria-label="Send message"
                  className="studio-btn-primary flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition disabled:opacity-45"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function GrammarAiAssistant(props: {
  stageSlug: string;
  slug: string;
  chapterTitle: string;
  hasBackTopButton?: boolean;
}) {
  return (
    <GrammarAiAssistantInner
      key={`${props.stageSlug}/${props.slug}`}
      {...props}
    />
  );
}
