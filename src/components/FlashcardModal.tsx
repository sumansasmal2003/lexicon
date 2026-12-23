"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  RotateCcw,
  Shuffle,
  X,
} from "lucide-react";
import { SpeakButton } from "./SpeakButton";
import { useLanguage } from "./LanguageProvider";

export interface FlashcardItem {
  id: string;
  badge: string;
  front: string;
  frontSub?: string;
  backTitle: string;
  backDetail?: string;
  speakText?: string;
}

export type Sm2RatingQuality = 1 | 3 | 4 | 5;

function FlashcardDeckModalInner({
  onClose,
  title,
  cards,
  onRateSm2,
}: {
  onClose: () => void;
  title: string;
  cards: FlashcardItem[];
  onRateSm2?: (cardId: string, quality: Sm2RatingQuality) => void;
}) {
  const { lang } = useLanguage();
  const [deck, setDeck] = useState<FlashcardItem[]>(cards);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [gotItIds, setGotItIds] = useState<string[]>([]);
  const [missedIds, setMissedIds] = useState<string[]>([]);

  const isDone = deck.length > 0 && index >= deck.length;
  const active = deck[index];

  const gradeCard = useCallback(
    (knew: boolean, sm2Quality?: Sm2RatingQuality) => {
      if (!active || isDone) return;
      if (onRateSm2) {
        const q: Sm2RatingQuality = sm2Quality ?? (knew ? 4 : 1);
        onRateSm2(active.id, q);
      }
      if (knew) {
        setGotItIds((prev) => [...prev, active.id]);
      } else {
        setMissedIds((prev) => [...prev, active.id]);
      }
      setFlipped(false);
      window.setTimeout(() => setIndex((i) => i + 1), 100);
    },
    [active, isDone, onRateSm2]
  );

  const shuffleDeck = useCallback(() => {
    const arr = [...deck];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    setDeck(arr);
    setIndex(0);
    setFlipped(false);
    setGotItIds([]);
    setMissedIds([]);
  }, [deck]);

  const retryMissed = () => {
    const missedSet = new Set(missedIds);
    const subset = cards.filter((c) => missedSet.has(c.id));
    setDeck(subset.length > 0 ? subset : cards);
    setIndex(0);
    setFlipped(false);
    setGotItIds([]);
    setMissedIds([]);
  };

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === " " || e.key === "Enter") {
        if (!isDone) {
          e.preventDefault();
          setFlipped((f) => !f);
        }
      } else if (onRateSm2 && !isDone && e.key === "1") {
        gradeCard(false, 1);
      } else if (onRateSm2 && !isDone && e.key === "2") {
        gradeCard(true, 3);
      } else if (onRateSm2 && !isDone && e.key === "3") {
        gradeCard(true, 4);
      } else if (onRateSm2 && !isDone && e.key === "4") {
        gradeCard(true, 5);
      } else if (e.key === "ArrowRight") {
        if (!isDone) gradeCard(true, 4);
      } else if (e.key === "ArrowLeft") {
        if (!isDone) gradeCard(false, 1);
      } else if (e.key.toLowerCase() === "s") {
        shuffleDeck();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose, isDone, gradeCard, shuffleDeck, onRateSm2]);

  const pct =
    deck.length > 0 ? Math.round((Math.min(index, deck.length) / deck.length) * 100) : 0;

  return createPortal(
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={onClose}
        className="print-hidden fixed inset-0 z-[135] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      >
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.97 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="studio-popover flex w-full max-w-xl flex-col rounded-3xl p-5 sm:p-6"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h2 className="truncate text-base font-bold text-ink">{title}</h2>
              <p className="font-mono text-[11px] tabular-nums text-ink-muted">
                {deck.length === 0
                  ? "0 cards"
                  : isDone
                    ? `Done · ${gotItIds.length}/${deck.length} mastered`
                    : `Card ${index + 1} / ${deck.length} · ${gotItIds.length} known · ${missedIds.length} review`}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={shuffleDeck}
                title="Shuffle deck (S)"
                aria-label="Shuffle deck"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface-inset text-ink-muted transition hover:border-line-strong hover:text-ink"
              >
                <Shuffle className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close flashcards"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface-inset text-ink-muted transition hover:border-line-strong hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-3.5 h-1 w-full overflow-hidden rounded-full bg-surface-inset">
            <div
              style={{ width: `${pct}%` }}
              className="h-full rounded-full bg-accent transition-all duration-300"
            />
          </div>

          {/* Card Stage or Completion */}
          <div className="mt-5">
            {deck.length === 0 ? (
              <div className="rounded-2xl border border-line bg-surface-inset p-10 text-center text-sm text-ink-muted">
                No cards available for the current filter.
              </div>
            ) : isDone ? (
              <div className="rounded-2xl border border-line bg-surface-inset p-8 text-center">
                <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-emerald-500/35 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300">
                  <Check className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-ink">
                  {lang === "bn" ? "ডেক সম্পন্ন হয়েছে!" : "Session Complete"}
                </h3>
                <p className="mt-1 text-xs text-ink-muted">
                  Got It: <strong className="text-ink">{gotItIds.length}</strong>{" "}
                  · Still Learning:{" "}
                  <strong className="text-ink">{missedIds.length}</strong>
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  {missedIds.length > 0 && (
                    <button
                      type="button"
                      onClick={retryMissed}
                      className="studio-btn-primary rounded-full px-5 py-2 text-xs font-semibold transition"
                    >
                      Study Missed ({missedIds.length})
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setDeck(cards);
                      setIndex(0);
                      setFlipped(false);
                      setGotItIds([]);
                      setMissedIds([]);
                    }}
                    className="studio-btn-secondary inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Restart All
                  </button>
                </div>
              </div>
            ) : (
              active && (
                <>
                  <div
                    className="flashcard-stage h-64 w-full cursor-pointer sm:h-72"
                    onClick={() => setFlipped((f) => !f)}
                    role="button"
                    tabIndex={0}
                    aria-label={flipped ? "Show front of card" : "Flip card to reveal answer"}
                    onKeyDown={(e) => {
                      if (e.key === " ") {
                        e.preventDefault();
                        setFlipped((f) => !f);
                      }
                    }}
                  >
                    <div
                      className={`flashcard-inner h-full w-full ${
                        flipped ? "is-flipped" : ""
                      }`}
                    >
                      {/* Front Face */}
                      <div className="flashcard-face flex h-full flex-col justify-between rounded-2xl border border-line-strong bg-surface p-6 shadow-xl">
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-md border border-line bg-surface-inset px-2 py-0.5 font-mono text-[10.5px] font-bold text-ink-body">
                            {active.badge}
                          </span>
                          {active.speakText && (
                            <SpeakButton text={active.speakText} size="xs" />
                          )}
                        </div>

                        <div className="my-auto text-center">
                          <p className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
                            {active.front}
                          </p>
                          {active.frontSub && (
                            <p className="mt-2 text-xs text-ink-muted sm:text-sm">
                              {active.frontSub}
                            </p>
                          )}
                        </div>

                        <p className="text-center font-mono text-[10.5px] uppercase tracking-widest text-ink-muted">
                          {lang === "bn" ? "উত্তর দেখতে ট্যাপ / Space চাপুন" : "Tap or press Space to flip"}
                        </p>
                      </div>

                      {/* Back Face */}
                      <div className="flashcard-face flashcard-back flex h-full flex-col justify-between rounded-2xl border border-accent-border bg-surface-elevated p-6 shadow-xl">
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-md border border-accent-border bg-accent-soft px-2 py-0.5 font-mono text-[10.5px] font-bold text-ink">
                            ANSWER
                          </span>
                          {active.speakText && (
                            <SpeakButton text={active.speakText} size="xs" />
                          )}
                        </div>

                        <div className="my-auto overflow-y-auto text-center">
                          <p className="font-mono text-lg font-bold text-ink sm:text-xl">
                            {active.backTitle}
                          </p>
                          {active.backDetail && (
                            <p className="mt-2.5 text-xs leading-relaxed text-ink-body sm:text-sm">
                              {active.backDetail}
                            </p>
                          )}
                        </div>

                        <p className="text-center font-mono text-[10.5px] uppercase tracking-widest text-ink-muted">
                          ← Review · Got It →
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Grading Buttons (SM-2 4-button mode when onRateSm2 is wired) */}
                  {onRateSm2 ? (
                    <div className="mt-4 grid grid-cols-4 gap-2">
                      {(
                        [
                          {
                            q: 1 as const,
                            knew: false,
                            label: lang === "bn" ? "আবার" : "Again",
                            sub: "Now",
                            keyHint: "1",
                            cls: "border-rose-500/35 bg-rose-500/10 text-rose-700 hover:bg-rose-500/15 dark:text-rose-300",
                          },
                          {
                            q: 3 as const,
                            knew: true,
                            label: lang === "bn" ? "কঠিন" : "Hard",
                            sub: "1–3d",
                            keyHint: "2",
                            cls: "border-amber-500/35 bg-amber-500/10 text-amber-700 hover:bg-amber-500/15 dark:text-amber-300",
                          },
                          {
                            q: 4 as const,
                            knew: true,
                            label: lang === "bn" ? "ভালো" : "Good",
                            sub: "1–6d",
                            keyHint: "3",
                            cls: "border-emerald-500/35 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/15 dark:text-emerald-300",
                          },
                          {
                            q: 5 as const,
                            knew: true,
                            label: lang === "bn" ? "সহজ" : "Easy",
                            sub: "3–8d+",
                            keyHint: "4",
                            cls: "studio-btn-primary border-transparent",
                          },
                        ] as const
                      ).map((btn) => (
                        <button
                          key={btn.q}
                          type="button"
                          onClick={() => gradeCard(btn.knew, btn.q)}
                          className={`flex h-12 flex-col items-center justify-center rounded-xl border text-xs font-semibold transition ${btn.cls}`}
                        >
                          <span className="flex items-center gap-1">
                            <span>{btn.label}</span>
                            <kbd className="hidden rounded border border-current/25 px-1 font-mono text-[9px] opacity-75 sm:inline">
                              {btn.keyHint}
                            </kbd>
                          </span>
                          <span className="font-mono text-[9.5px] opacity-75">
                            {btn.sub}
                          </span>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="mt-4 grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => gradeCard(false)}
                        className="flex h-11 items-center justify-center gap-2 rounded-xl border border-line bg-surface-inset text-xs font-semibold text-ink-body transition hover:border-amber-500/40 hover:bg-amber-500/10 hover:text-amber-700 dark:hover:text-amber-300"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>
                          {lang === "bn" ? "আবার শিখতে হবে" : "Still Learning"}
                        </span>
                        <kbd className="hidden rounded border border-line px-1 py-0.5 font-mono text-[10px] sm:inline">
                          ←
                        </kbd>
                      </button>
                      <button
                        type="button"
                        onClick={() => gradeCard(true)}
                        className="studio-btn-primary flex h-11 items-center justify-center gap-2 rounded-xl text-xs font-semibold transition"
                      >
                        <Check className="h-3.5 w-3.5" />
                        <span>{lang === "bn" ? "জানা হয়ে গেছে" : "Got It"}</span>
                        <kbd className="hidden rounded border border-accent-fg/25 px-1 py-0.5 font-mono text-[10px] sm:inline">
                          →
                        </kbd>
                      </button>
                    </div>
                  )}
                </>
              )
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>,
    document.body
  );
}

export function FlashcardModal({
  open,
  onClose,
  title,
  cards,
  onRateSm2,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  cards: FlashcardItem[];
  onRateSm2?: (cardId: string, quality: Sm2RatingQuality) => void;
}) {
  if (!open || typeof document === "undefined") return null;
  const deckKey = `${cards.length}-${cards[0]?.id ?? "empty"}-${cards[cards.length - 1]?.id ?? "empty"}`;
  return (
    <FlashcardDeckModalInner
      key={deckKey}
      onClose={onClose}
      title={title}
      cards={cards}
      onRateSm2={onRateSm2}
    />
  );
}
