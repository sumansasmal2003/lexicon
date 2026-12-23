"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Copy, Download, NotebookPen, Trash2, X } from "lucide-react";
import { getChapterNote, saveChapterNote } from "@/lib/study-stats";
import { showToast } from "./StudioToast";
import { useLanguage } from "./LanguageProvider";

function ChapterNotesDrawerBody({
  onClose,
  lessonKey,
  chapterTitle,
}: {
  onClose: () => void;
  lessonKey: string;
  chapterTitle: string;
}) {
  const { lang } = useLanguage();
  const [text, setText] = useState(() => getChapterNote(lessonKey));

  const handleChange = (val: string) => {
    setText(val);
    saveChapterNote(lessonKey, val);
  };

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  const handleCopy = async () => {
    if (!text.trim()) return;
    try {
      await navigator.clipboard.writeText(text);
      showToast("Notes copied to clipboard", "success");
    } catch {
      showToast("Clipboard unavailable", "warn");
    }
  };

  const handleExport = () => {
    if (!text.trim()) return;
    const blob = new Blob([`${chapterTitle}\n${"=".repeat(32)}\n\n${text}`], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${lessonKey.replace("/", "-")}-notes.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Notes exported as .txt", "success");
  };

  return (
    <motion.aside
      role="dialog"
      aria-modal="true"
      aria-label="Chapter study notes"
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ type: "spring", stiffness: 360, damping: 34 }}
      onClick={(e) => e.stopPropagation()}
      className="flex h-full w-96 max-w-[92vw] flex-col border-l border-line-strong bg-surface-elevated shadow-2xl"
    >
      <div className="flex items-center justify-between border-b border-line px-5 py-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <NotebookPen className="h-4 w-4 shrink-0 text-ink" />
            <h2 className="truncate text-sm font-bold text-ink">
              {lang === "bn" ? "অধ্যায় নোটস" : "Chapter Notes"}
            </h2>
          </div>
          <p className="mt-0.5 truncate text-[11px] text-ink-muted">
            {chapterTitle}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close chapter notes"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-inset text-ink-muted transition hover:border-line-strong hover:text-ink"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex-1 p-4">
        <textarea
          value={text}
          onChange={(e) => handleChange(e.target.value)}
          placeholder={
            lang === "bn"
              ? "নিজের নোটস লিখুন অথবা যেকোনো বাক্য সিলেক্ট করে 'Save' চাপুন..."
              : "Write your own notes here, or highlight any sentence in the lesson and click Save..."
          }
          className="h-full w-full resize-none rounded-2xl border border-line bg-surface-inset p-4 text-sm leading-relaxed text-ink outline-none transition placeholder:text-ink-muted focus:border-line-strong"
        />
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-line px-5 py-3.5 text-xs">
        <span className="font-mono text-[11px] tabular-nums text-ink-muted">
          {wordCount} words · Auto-saved
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleCopy}
            disabled={!text.trim()}
            aria-label="Copy notes"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface-inset text-ink-muted transition hover:border-line-strong hover:text-ink disabled:opacity-40"
          >
            <Copy className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={handleExport}
            disabled={!text.trim()}
            aria-label="Export notes"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface-inset text-ink-muted transition hover:border-line-strong hover:text-ink disabled:opacity-40"
          >
            <Download className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              handleChange("");
              showToast("Chapter note cleared");
            }}
            disabled={!text.trim()}
            aria-label="Clear notes"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface-inset text-ink-muted transition hover:border-rose-500/40 hover:text-rose-700 dark:hover:text-rose-300 disabled:opacity-40"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </motion.aside>
  );
}

export function ChapterNotesDrawer({
  open,
  onClose,
  lessonKey,
  chapterTitle,
}: {
  open: boolean;
  onClose: () => void;
  lessonKey: string;
  chapterTitle: string;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="print-hidden fixed inset-0 z-[120] flex justify-end bg-black/65 backdrop-blur-xs"
        >
          <ChapterNotesDrawerBody
            key={lessonKey}
            onClose={onClose}
            lessonKey={lessonKey}
            chapterTitle={chapterTitle}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
