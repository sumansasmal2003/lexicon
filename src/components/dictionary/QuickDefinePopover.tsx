"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BookA,
  Bookmark,
  BookmarkCheck,
  Loader2,
  Volume2,
  X,
} from "lucide-react";
import type { DictionaryEntry } from "@/lib/dictionary-types";
import { isWordSaved, toggleEntryInVocab } from "@/lib/vocab-store";
import { recordStudyActivity } from "@/lib/study-stats";
import { SpeakButton } from "@/components/SpeakButton";
import { PronunciationCheckButton } from "@/components/PronunciationCheckButton";
import { showToast } from "@/components/StudioToast";
import { useLanguage } from "@/components/LanguageProvider";

export function QuickDefinePopover({
  word,
  onClose,
}: {
  word: string | null;
  onClose: () => void;
}) {
  const { lang } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [entry, setEntry] = useState<DictionaryEntry | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [resolution, setResolution] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const fetchWord = async (target: string) => {
    const clean = target.trim();
    if (!clean) return;
    setLoading(true);
    setError(null);
    setResolution(null);
    setEntry(null);
    try {
      const res = await fetch(
        `/api/dictionary?q=${encodeURIComponent(clean)}`,
        { cache: "no-store" }
      );
      const json = (await res.json()) as {
        ok?: boolean;
        entry?: DictionaryEntry | null;
        error?: string;
        resolution?: string;
      };
      if (json.ok && json.entry) {
        setEntry(json.entry);
        setSaved(isWordSaved(json.entry.word));
      } else {
        setError(json.error || `No definition found for "${clean}".`);
        if (json.resolution) setResolution(json.resolution);
      }
    } catch {
      setError("Could not reach Free Dictionary API.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!word) return;
    const id = window.setTimeout(() => {
      void fetchWord(word);
    }, 0);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("keydown", onKey);
    };
  }, [word, onClose]);

  if (!word || typeof document === "undefined") return null;

  const firstAudio = entry?.phonetics.find((p) => p.audioUrl)?.audioUrl;

  const handleToggleSave = () => {
    if (!entry) return;
    const res = toggleEntryInVocab(entry);
    setSaved(res.saved);
    if (res.saved) {
      recordStudyActivity(1);
      showToast(`Saved "${entry.word}" to Vocab Deck`, "success");
    } else {
      showToast(`Removed "${entry.word}" from Vocab Deck`);
    }
  };

  return createPortal(
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        role="dialog"
        aria-modal="true"
        aria-label={`Dictionary definition for ${word}`}
        onClick={onClose}
        className="print-hidden fixed inset-0 z-[142] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      >
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.97 }}
          transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="studio-popover flex max-h-[82vh] w-full max-w-lg flex-col overflow-hidden rounded-3xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-ink-muted">
              <BookA className="h-4 w-4 text-ink" />
              <span>
                {lang === "bn" ? "দ্রুত অভিধান" : "Quick Dictionary"}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close definition"
              className="rounded-lg p-1.5 text-ink-muted hover:bg-tint-hover hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-5 text-xs">
            {loading ? (
              <div className="flex flex-col items-center justify-center gap-2.5 py-12 text-ink-muted">
                <Loader2 className="h-5 w-5 animate-spin text-ink" />
                <span>Looking up &ldquo;{word}&rdquo; on Free Dictionary API...</span>
              </div>
            ) : error || !entry ? (
              <div className="py-8 text-center">
                <p className="text-sm font-semibold text-ink">
                  {error || `No definition found for "${word}".`}
                </p>
                {resolution && (
                  <p className="mt-1.5 text-xs text-ink-muted">{resolution}</p>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {/* Word Header */}
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-2xl font-bold tracking-tight text-ink">
                      {entry.word}
                    </h3>
                    {entry.phonetic && (
                      <p className="mt-0.5 font-mono text-xs text-ink-muted">
                        {entry.phonetic}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    {firstAudio ? (
                      <button
                        type="button"
                        onClick={() => {
                          try {
                            void new Audio(firstAudio).play();
                          } catch {
                            // ignore
                          }
                        }}
                        title="Play dictionary pronunciation"
                        aria-label="Play dictionary audio"
                        className="inline-flex h-7 items-center gap-1 rounded-lg border border-line bg-surface-inset px-2 text-[11px] font-semibold text-ink hover:border-line-strong"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        <span>Audio</span>
                      </button>
                    ) : (
                      <SpeakButton text={entry.word} size="sm" />
                    )}
                    <PronunciationCheckButton
                      targetText={entry.word}
                      size="sm"
                    />
                    <button
                      type="button"
                      onClick={handleToggleSave}
                      className={`inline-flex h-7 items-center gap-1 rounded-lg border px-2.5 text-[11px] font-semibold transition ${
                        saved
                          ? "studio-btn-primary border-transparent"
                          : "border-line bg-surface-inset text-ink-body hover:border-line-strong hover:text-ink"
                      }`}
                    >
                      {saved ? (
                        <BookmarkCheck className="h-3.5 w-3.5" />
                      ) : (
                        <Bookmark className="h-3.5 w-3.5" />
                      )}
                      <span>{saved ? "Saved" : "Save"}</span>
                    </button>
                  </div>
                </div>

                {/* Top Meanings */}
                <div className="space-y-3">
                  {entry.meanings.slice(0, 3).map((m, mi) => (
                    <div key={mi} className="space-y-2">
                      <div className="flex items-center gap-1.5">
                        <span className="rounded-md bg-accent px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-accent-fg">
                          {m.partOfSpeech}
                        </span>
                        {m.partOfSpeechBn && (
                          <span className="text-[11px] font-medium text-ink-muted">
                            {m.partOfSpeechBn}
                          </span>
                        )}
                      </div>
                      <ol className="space-y-2 pl-1">
                        {m.definitions.slice(0, 2).map((d, di) => (
                          <li
                            key={di}
                            className="rounded-xl border border-line bg-surface-inset/70 p-3"
                          >
                            <p className="font-medium leading-relaxed text-ink">
                              {di + 1}. {d.definition}
                            </p>
                            {d.example && (
                              <p className="mt-1.5 border-l-2 border-line-strong pl-2.5 italic text-ink-muted">
                                &ldquo;{d.example}&rdquo;
                              </p>
                            )}
                          </li>
                        ))}
                      </ol>
                    </div>
                  ))}
                </div>

                {/* Clickable Synonyms */}
                {entry.synonyms.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10.5px] font-bold uppercase tracking-wider text-ink-muted">
                      Synonyms:
                    </span>
                    {entry.synonyms.slice(0, 8).map((syn) => (
                      <button
                        key={syn}
                        type="button"
                        onClick={() => void fetchWord(syn)}
                        className="rounded-full border border-line bg-surface-inset px-2.5 py-0.5 text-[11px] font-medium text-ink-body transition hover:border-line-strong hover:text-ink"
                      >
                        {syn}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between border-t border-line bg-surface-inset/60 px-5 py-3 text-xs">
            <span className="font-mono text-[10.5px] text-ink-muted">
              Free Dictionary API · dictionaryapi.dev
            </span>
            <Link
              href={`/dictionary?q=${encodeURIComponent(entry?.word || word)}`}
              onClick={onClose}
              className="inline-flex items-center gap-1 font-semibold text-ink hover:opacity-80"
            >
              <span>Open Full Entry</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>,
    document.body
  );
}
