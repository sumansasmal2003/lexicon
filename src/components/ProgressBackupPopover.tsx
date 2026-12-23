"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Cloud,
  CloudOff,
  Copy,
  DatabaseBackup,
  Download,
  Keyboard,
  Link2,
  Loader2,
  Lock,
  QrCode,
  RefreshCw,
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
import { USER_STATE_HYDRATED_EVENT } from "@/lib/user-sync";
import { useUserSync } from "./UserSyncProvider";
import { showToast } from "./StudioToast";
import { useLanguage } from "./LanguageProvider";
import { VoiceControlsBar } from "./SpeakButton";
import { DeviceQrModal } from "./DeviceQrModal";

export function ProgressBackupPopover() {
  const { lang } = useLanguage();
  const {
    deviceId,
    status: syncStatus,
    connected,
    hasSyncPin,
    syncNow,
    linkDevice,
    restoreHardwareDevice,
  } = useUserSync();

  const [open, setOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [copiedId, setCopiedId] = useState(false);
  const [linkOpen, setLinkOpen] = useState(false);
  const [linkInput, setLinkInput] = useState("");
  const [linkPinInput, setLinkPinInput] = useState("");
  const [linkNeedsPin, setLinkNeedsPin] = useState(false);
  const [linking, setLinking] = useState(false);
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
    const id = window.setTimeout(sync, 0);
    window.addEventListener(STUDY_STATS_UPDATED_EVENT, sync);
    window.addEventListener("grammar-progress-updated", sync);
    window.addEventListener("lexicon-mistakes-updated", sync);
    window.addEventListener(USER_STATE_HYDRATED_EVENT, sync);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener(STUDY_STATS_UPDATED_EVENT, sync);
      window.removeEventListener("grammar-progress-updated", sync);
      window.removeEventListener("lexicon-mistakes-updated", sync);
      window.removeEventListener(USER_STATE_HYDRATED_EVENT, sync);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
        setConfirmReset(false);
        setLinkOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setConfirmReset(false);
        setLinkOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const handleCopyDeviceId = async () => {
    if (!deviceId) return;
    try {
      await navigator.clipboard.writeText(deviceId);
      setCopiedId(true);
      showToast(
        lang === "bn" ? "ডিভাইস ID কপি হয়েছে" : "Device ID copied",
        "success"
      );
      window.setTimeout(() => setCopiedId(false), 1800);
    } catch {
      showToast("Could not copy Device ID", "warn");
    }
  };

  const handleManualSync = async () => {
    const ok = await syncNow();
    setStats(getStorageStats());
    showToast(
      ok
        ? lang === "bn"
          ? "MongoDB ক্লাউডে সিঙ্ক হয়েছে"
          : "Synced with MongoDB"
        : lang === "bn"
          ? "ডাটাবেস পাওয়া যায়নি (লোকাল মোড)"
          : "Database offline — saved locally",
      ok ? "success" : "warn"
    );
  };

  const handleLinkSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!linkInput.trim() || linking) return;
    setLinking(true);
    const res = await linkDevice(
      linkInput.trim(),
      linkPinInput.trim() || undefined
    );
    setLinking(false);
    if (res.ok) {
      setStats(getStorageStats());
      setLinkInput("");
      setLinkPinInput("");
      setLinkNeedsPin(false);
      setLinkOpen(false);
      showToast(
        lang === "bn"
          ? "ডিভাইস লিঙ্ক ও প্রোগ্রেস লোড হয়েছে!"
          : "Device linked & progress loaded!",
        "success"
      );
    } else if (res.pinRequired) {
      setLinkNeedsPin(true);
      showToast("Sync PIN required for this Device ID", "warn");
    } else {
      showToast(res.error || "Could not link Device ID", "warn");
    }
  };

  const handleRestoreOwnDevice = async () => {
    setLinking(true);
    await restoreHardwareDevice();
    setLinking(false);
    setStats(getStorageStats());
    setLinkOpen(false);
    showToast(
      lang === "bn"
        ? "এই ডিভাইসের নিজস্ব ID পুনরুদ্ধার হয়েছে"
        : "Restored this device's static ID",
      "success"
    );
  };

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
            ? `${res.restoredKeys}টি ডেটা সেকশন রিস্টোর ও সিঙ্ক হয়েছে`
            : `Restored & synced ${res.restoredKeys} progress sections`,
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
      lang === "bn"
        ? "সব প্রোগ্রেস (লোকাল ও ডাটাবেস) রিসেট হয়েছে"
        : "Study progress cleared (local & DB)",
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
          setLinkOpen(false);
        }}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Cloud sync, Device ID and backup"
        title="Cloud sync, Device ID & backup"
        className={`relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition ${
          open
            ? "border-line-strong bg-tint-active text-ink"
            : "border-line bg-bg/75 text-ink-muted hover:border-line-strong hover:bg-surface hover:text-ink"
        }`}
      >
        <DatabaseBackup className="h-3.5 w-3.5" />
        <span
          aria-hidden="true"
          className={`absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full ${
            syncStatus === "syncing"
              ? "animate-pulse bg-amber-500"
              : connected
                ? "bg-emerald-500"
                : "bg-ink-muted/40"
          }`}
        />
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
            className="studio-popover absolute right-0 z-50 mt-3 w-80 rounded-2xl p-3"
          >
            {/* Header + Live Sync Badge */}
            <div className="mb-2.5 flex items-center justify-between px-1">
              <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-ink-muted">
                {lang === "bn" ? "ডিভাইস সিঙ্ক ও ব্যাকআপ" : "Device Sync & Data"}
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold ${
                  syncStatus === "syncing"
                    ? "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300"
                    : connected
                      ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      : "border-line bg-surface-inset text-ink-muted"
                }`}
              >
                {syncStatus === "syncing" ? (
                  <>
                    <Loader2 className="h-2.5 w-2.5 animate-spin" />
                    <span>Syncing</span>
                  </>
                ) : connected ? (
                  <>
                    <Cloud className="h-2.5 w-2.5" />
                    <span>MongoDB Live</span>
                  </>
                ) : (
                  <>
                    <CloudOff className="h-2.5 w-2.5" />
                    <span>Local Only</span>
                  </>
                )}
              </span>
            </div>

            {/* Static Device ID Card */}
            <div className="mb-2.5 rounded-xl border border-line bg-surface-inset p-2.5 text-[11px]">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 font-semibold text-ink-muted">
                  <span>Static Device ID</span>
                  {hasSyncPin && (
                    <Lock
                      className="h-2.5 w-2.5 text-emerald-600 dark:text-emerald-400"
                      aria-label="PIN protected"
                    />
                  )}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      setQrOpen(true);
                    }}
                    disabled={!deviceId}
                    title="Show QR code & Sync PIN"
                    aria-label="Show QR code and Sync PIN"
                    className="flex h-6 w-6 items-center justify-center rounded-md border border-line bg-surface text-ink-muted transition hover:border-line-strong hover:text-ink disabled:opacity-45"
                  >
                    <QrCode className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleManualSync()}
                    disabled={syncStatus === "syncing"}
                    title="Sync now with MongoDB"
                    aria-label="Sync now"
                    className="flex h-6 w-6 items-center justify-center rounded-md border border-line bg-surface text-ink-muted transition hover:border-line-strong hover:text-ink disabled:opacity-45"
                  >
                    <RefreshCw
                      className={`h-3 w-3 ${syncStatus === "syncing" ? "animate-spin" : ""}`}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleCopyDeviceId()}
                    disabled={!deviceId}
                    title="Copy Device ID"
                    aria-label="Copy Device ID"
                    className="flex h-6 w-6 items-center justify-center rounded-md border border-line bg-surface text-ink-muted transition hover:border-line-strong hover:text-ink disabled:opacity-45"
                  >
                    {copiedId ? (
                      <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                  </button>
                </div>
              </div>
              <p className="mt-1 truncate font-mono text-[11px] font-bold text-ink">
                {deviceId || "Generating ID..."}
              </p>

              {/* Link Another Device Accordion */}
              {!linkOpen ? (
                <button
                  type="button"
                  onClick={() => setLinkOpen(true)}
                  className="mt-2 inline-flex items-center gap-1 text-[10.5px] font-semibold text-ink-muted transition hover:text-ink"
                >
                  <Link2 className="h-3 w-3" />
                  <span>
                    {lang === "bn"
                      ? "অন্য ডিভাইস ID লিঙ্ক করুন"
                      : "Link another device ID"}
                  </span>
                </button>
              ) : (
                <form
                  onSubmit={(e) => void handleLinkSubmit(e)}
                  className="mt-2 space-y-1.5 border-t border-line pt-2"
                >
                  <input
                    value={linkInput}
                    onChange={(e) => setLinkInput(e.target.value)}
                    placeholder="Paste dev_... ID from another device"
                    className="w-full rounded-lg border border-line bg-surface px-2.5 py-1.5 font-mono text-[11px] text-ink outline-none placeholder:text-ink-muted focus:border-line-strong"
                  />
                  {linkNeedsPin && (
                    <input
                      type="password"
                      inputMode="numeric"
                      maxLength={6}
                      value={linkPinInput}
                      onChange={(e) =>
                        setLinkPinInput(e.target.value.replace(/\D/g, ""))
                      }
                      placeholder="4–6 digit Sync PIN"
                      className="w-full rounded-lg border border-amber-500/45 bg-surface px-2.5 py-1.5 font-mono text-[11px] text-ink outline-none focus:border-line-strong"
                    />
                  )}
                  <div className="flex items-center justify-between gap-1.5">
                    <button
                      type="button"
                      disabled={linking}
                      onClick={() => void handleRestoreOwnDevice()}
                      className="text-[10px] font-medium text-ink-muted underline hover:text-ink"
                    >
                      Use own device
                    </button>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setLinkOpen(false)}
                        className="rounded-md px-2 py-1 text-[10.5px] text-ink-muted hover:text-ink"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={linking || !linkInput.trim()}
                        className="studio-btn-primary rounded-md px-2.5 py-1 text-[10.5px] font-semibold disabled:opacity-45"
                      >
                        {linking ? "..." : "Link"}
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>

            {/* Global Audio Accent & Speed */}
            <div className="mb-2.5">
              <VoiceControlsBar compact />
            </div>

            {/* Stats Grid */}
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

            {/* Actions */}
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
                    : "text-ink-muted hover:bg-rose-500/10 hover:text-rose-700 dark:hover:text-rose-300"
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
                      : "Reset All Progress"}
                </span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <DeviceQrModal open={qrOpen} onClose={() => setQrOpen(false)} />
    </div>
  );
}
