"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  DatabaseBackup,
  Download,
  Keyboard,
  RotateCcw,
  Upload,
} from "lucide-react";
import {
  STUDY_STATS_UPDATED_EVENT,
  StorageStats,
  exportAllProgressJSON,
  getStorageStats,
  importAllProgressJSON,
  resetAllProgress,
} from "@/lib/study-stats";
import { showToast } from "./StudioToast";
import { useLanguage } from "./LanguageProvider";

export function ProgressBackupPopover() {
  const { lang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [stats, setStats] = useState<StorageStats>({
    completedLessons: 0,
    mistakesCount: 0,
    mockAttempts: 0,
    writingMastered: 0,
    bookmarksCount: 0,
    notesCount: 0,
    totalActions: 0,
  });
  const ref = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const sync = () => setStats(getStorageStats());
    sync();
    window.addEventListener(STUDY_STATS_UPDATED_EVENT, sync);
    window.addEventListener("grammar-progress-updated", sync);
    window.addEventListener("lexicon-mistakes-updated", sync);
    return () => {
      window.removeEventListener(STUDY_STATS_UPDATED_EVENT, sync);
      window.removeEventListener("grammar-progress-updated", sync);
      window.removeEventListener("lexicon-mistakes-updated", sync);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
        setConfirmReset(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setConfirmReset(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const handleExport = () => {
    try {
      const json = exportAllProgressJSON();
      const blob = new Blob([json], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const dateStr = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = `lexicon-backup-${dateStr}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast(
        lang === "bn" ? "ব্যাকআপ JSON ডাউনলোড হয়েছে" : "Backup exported as JSON",
        "success"
      );
      setOpen(false);
    } catch {
      showToast("Failed to export backup", "warn");
    }
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const text = await file.text();
      const res = importAllProgressJSON(text);
      if (res.ok) {
        setStats(getStorageStats());
        showToast(
          lang === "bn"
            ? `${res.restoredKeys}টি ডেটা সেকশন রিস্টোর হয়েছে`
            : `Restored ${res.restoredKeys} progress sections`,
          "success"
        );
        setOpen(false);
      } else {
        showToast(res.error ?? "Invalid backup file", "warn");
      }
    } catch {
      showToast("Could not read selected file", "warn");
    }
  };

  const handleReset = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    resetAllProgress();
    setStats(getStorageStats());
    setConfirmReset(false);
    setOpen(false);
    showToast(
      lang === "bn" ? "সব লোকাল প্রোগ্রেস রিসেট হয়েছে" : "Local study data cleared",
      "warn"
    );
  };

  return (
    <div className="relative hidden sm:block" ref={ref}>
      <button
        type="button"
        onClick={() => {
          setOpen((v) => !v);
          setConfirmReset(false);
        }}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Backup progress and shortcuts"
        title="Progress backup & shortcuts"
        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition ${
          open
            ? "border-line-strong bg-tint-active text-ink"
            : "border-line bg-bg/75 text-ink-muted hover:border-line-strong hover:bg-surface hover:text-ink"
        }`}
      >
        <DatabaseBackup className="h-3.5 w-3.5" />
      </button>

      <input
        ref={fileInputRef}
        type="file"
        accept="application/json,.json"
        className="hidden"
        onChange={handleImportFile}
      />

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
            role="menu"
            className="studio-popover absolute right-0 z-50 mt-3 w-72 rounded-2xl p-3"
          >
            <div className="mb-2.5 flex items-center justify-between px-1">
              <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-ink-muted">
                {lang === "bn" ? "অগ্রগতি ব্যাকআপ" : "Data & Backup"}
              </span>
              <span className="font-mono text-[10px] text-ink-muted">
                Local Sync
              </span>
            </div>

            <div className="mb-3 grid grid-cols-2 gap-1.5 rounded-xl border border-line bg-surface-inset p-2 text-[11px]">
              <div className="rounded-lg bg-surface px-2 py-1.5">
                <span className="block font-mono text-sm font-bold tabular-nums text-ink">
                  {stats.completedLessons}
                </span>
                <span className="text-ink-muted">Chapters</span>
              </div>
              <div className="rounded-lg bg-surface px-2 py-1.5">
                <span className="block font-mono text-sm font-bold tabular-nums text-ink">
                  {stats.mockAttempts}
                </span>
                <span className="text-ink-muted">Mocks</span>
              </div>
              <div className="rounded-lg bg-surface px-2 py-1.5">
                <span className="block font-mono text-sm font-bold tabular-nums text-ink">
                  {stats.mistakesCount}
                </span>
                <span className="text-ink-muted">Mistakes</span>
              </div>
              <div className="rounded-lg bg-surface px-2 py-1.5">
                <span className="block font-mono text-sm font-bold tabular-nums text-ink">
                  {stats.notesCount}
                </span>
                <span className="text-ink-muted">Notes</span>
              </div>
            </div>

            <div className="space-y-1">
              <button
                type="button"
                role="menuitem"
                onClick={handleExport}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium text-ink-body transition hover:bg-tint-hover hover:text-ink"
              >
                <Download className="h-3.5 w-3.5 text-ink-muted" />
                <span>
                  {lang === "bn" ? "JSON ব্যাকআপ ডাউনলোড" : "Export JSON Backup"}
                </span>
              </button>

              <button
                type="button"
                role="menuitem"
                onClick={() => fileInputRef.current?.click()}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium text-ink-body transition hover:bg-tint-hover hover:text-ink"
              >
                <Upload className="h-3.5 w-3.5 text-ink-muted" />
                <span>
                  {lang === "bn" ? "ব্যাকআপ রিস্টোর করুন" : "Import JSON Backup"}
                </span>
              </button>

              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setOpen(false);
                  window.dispatchEvent(new Event("lexicon-open-shortcuts"));
                }}
                className="flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs font-medium text-ink-body transition hover:bg-tint-hover hover:text-ink"
              >
                <span className="flex items-center gap-2.5">
                  <Keyboard className="h-3.5 w-3.5 text-ink-muted" />
                  <span>
                    {lang === "bn" ? "কীবোর্ড শর্টকাট" : "Keyboard Shortcuts"}
                  </span>
                </span>
                <kbd className="rounded border border-line-strong bg-surface px-1.5 py-0.5 font-mono text-[10px] text-ink-muted">
                  ?
                </kbd>
              </button>

              <div className="my-1 border-t border-line" />

              <button
                type="button"
                role="menuitem"
                onClick={handleReset}
                className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium transition ${
                  confirmReset
                    ? "border border-rose-500/40 bg-rose-500/15 text-rose-900 dark:text-rose-200"
                    : "text-ink-muted hover:bg-rose-500/10 hover:text-rose-700 dark:hover:text-rose-700 dark:text-rose-300"
                }`}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>
                  {confirmReset
                    ? lang === "bn"
                      ? "নিশ্চিত করতে আবার ক্লিক করুন"
                      : "Click again to confirm reset"
                    : lang === "bn"
                      ? "প্রোগ্রেস রিসেট করুন"
                      : "Reset Local Progress"}
                </span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
