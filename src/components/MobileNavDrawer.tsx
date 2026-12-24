"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookA,
  BookmarkCheck,
  BookMarked,
  Check,
  CheckCircle2,
  Cloud,
  CloudOff,
  Copy,
  Database,
  Link2,
  Loader2,
  Lock,
  PenTool,
  QrCode,
  RefreshCw,
  ScanSearch,
  Search,
  ShieldCheck,
  Sparkles,
  Terminal,
  Timer,
  Users,
  X,
} from "lucide-react";
import { getMistakeCount } from "@/lib/mistake-store";
import { useGrammarMeta } from "./GrammarMetaProvider";
import { LangMode, useLanguage } from "./LanguageProvider";
import { ThemeToggle } from "./ThemeToggle";
import { VoiceControlsBar } from "./SpeakButton";
import { LexiconLogoBadge } from "./LexiconLogo";
import { DeviceQrModal } from "./DeviceQrModal";
import { useUserSync } from "./UserSyncProvider";
import { showToast } from "./StudioToast";

interface Props {
  open: boolean;
  onClose: () => void;
}

const LANG_OPTIONS: { key: LangMode; label: string }[] = [
  { key: "en", label: "EN" },
  { key: "both", label: "EN+বাং" },
  { key: "bn", label: "বাংলা" },
];

function MobileNavDrawerInner({ open, onClose }: Props) {
  const pathname = usePathname();
  const { lang, setLang } = useLanguage();
  const { stages: CURRICULUM_STAGES, totalLessons } = useGrammarMeta();
  const {
    deviceId,
    status: syncStatus,
    connected: syncConnected,
    hasSyncPin,
    syncNow,
    linkDevice,
    restoreHardwareDevice,
  } = useUserSync();
  const [completed, setCompleted] = useState<string[]>([]);
  const [mistakeCount, setMistakeCount] = useState(0);
  const [filterText, setFilterText] = useState("");
  const [copiedDeviceId, setCopiedDeviceId] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [linkOpen, setLinkOpen] = useState(false);
  const [linkInput, setLinkInput] = useState("");
  const [linkPinInput, setLinkPinInput] = useState("");
  const [linkNeedsPin, setLinkNeedsPin] = useState(false);
  const [linking, setLinking] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const id = window.setTimeout(() => {
      try {
        const saved = JSON.parse(
          localStorage.getItem("grammar-completed") || "[]"
        );
        setCompleted(Array.isArray(saved) ? saved : []);
      } catch {
        setCompleted([]);
      }
      setMistakeCount(getMistakeCount());
    }, 0);
    return () => {
      window.clearTimeout(id);
      document.body.style.overflow = prev;
    };
  }, [open, pathname]);

  const progressPct = Math.round((completed.length / totalLessons) * 100);
  const q = filterText.trim().toLowerCase();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm lg:hidden"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Curriculum Navigation"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 34 }}
            className="fixed inset-y-0 left-0 z-50 flex w-[21rem] max-w-[90vw] flex-col border-r border-line-strong bg-surface-elevated shadow-2xl lg:hidden"
          >
            {/* Header */}
            <div className="flex h-16 items-center justify-between border-b border-line px-4">
              <div className="flex items-center gap-2.5">
                <LexiconLogoBadge size="sm" />
                <div>
                  <span className="block text-sm font-bold leading-tight text-ink">
                    Lexicon
                  </span>
                  <span className="font-mono text-[11px] text-ink-muted">
                    {completed.length}/{totalLessons} ({progressPct}%)
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close curriculum menu"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface-inset text-ink transition hover:border-line-strong hover:bg-surface-hover"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Progress + Language + Filter Controls */}
            <div className="space-y-3 border-b border-line bg-surface/70 px-4 py-3">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-inset">
                <div
                  style={{ width: `${progressPct}%` }}
                  className="h-full rounded-full bg-accent transition-all duration-300"
                />
              </div>

              <div className="grid grid-cols-3 gap-1 rounded-xl border border-line bg-surface-inset p-1">
                {LANG_OPTIONS.map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setLang(opt.key)}
                    aria-pressed={lang === opt.key}
                    className={`rounded-lg py-1.5 text-xs font-semibold transition ${
                      lang === opt.key
                        ? "studio-btn-primary"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <ThemeToggle variant="segmented" />

              <VoiceControlsBar compact />

              {/* Mobile Device Sync & Link Card */}
              <div className="rounded-xl border border-line bg-surface-inset p-2.5 text-[11px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
                    {syncStatus === "syncing" ? (
                      <Loader2 className="h-3 w-3 animate-spin text-amber-600 dark:text-amber-400" />
                    ) : syncConnected ? (
                      <Cloud className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <CloudOff className="h-3 w-3 text-ink-muted" />
                    )}
                    <span>
                      {syncStatus === "syncing"
                        ? "Syncing..."
                        : syncConnected
                          ? "MongoDB Synced"
                          : "Local Only"}
                    </span>
                  </span>
                  <div className="flex items-center gap-1">
                    {hasSyncPin && (
                      <Lock
                        className="mr-0.5 h-3 w-3 text-emerald-600 dark:text-emerald-400"
                        aria-label="PIN protected"
                      />
                    )}
                    <button
                      type="button"
                      disabled={!deviceId}
                      onClick={() => setQrOpen(true)}
                      aria-label="Show QR code and Sync PIN"
                      className="flex h-6 w-6 items-center justify-center rounded-md border border-line bg-surface text-ink-muted hover:border-line-strong hover:text-ink disabled:opacity-45"
                    >
                      <QrCode className="h-3 w-3" />
                    </button>
                    <button
                      type="button"
                      disabled={syncStatus === "syncing"}
                      onClick={async () => {
                        const ok = await syncNow();
                        showToast(
                          ok ? "Synced with MongoDB" : "Database offline",
                          ok ? "success" : "warn"
                        );
                      }}
                      aria-label="Sync progress now"
                      className="flex h-6 w-6 items-center justify-center rounded-md border border-line bg-surface text-ink-muted hover:border-line-strong hover:text-ink disabled:opacity-45"
                    >
                      <RefreshCw
                        className={`h-3 w-3 ${syncStatus === "syncing" ? "animate-spin" : ""}`}
                      />
                    </button>
                    <button
                      type="button"
                      disabled={!deviceId}
                      onClick={async () => {
                        if (!deviceId) return;
                        try {
                          await navigator.clipboard.writeText(deviceId);
                          setCopiedDeviceId(true);
                          showToast("Device ID copied", "success");
                          window.setTimeout(() => setCopiedDeviceId(false), 1800);
                        } catch {
                          showToast("Could not copy Device ID", "warn");
                        }
                      }}
                      aria-label="Copy Device ID"
                      className="flex h-6 w-6 items-center justify-center rounded-md border border-line bg-surface text-ink-muted hover:border-line-strong hover:text-ink disabled:opacity-45"
                    >
                      {copiedDeviceId ? (
                        <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                    </button>
                  </div>
                </div>
                <p className="mt-1 truncate font-mono text-[10.5px] text-ink-muted">
                  ID: <span className="font-semibold text-ink">{deviceId || "..."}</span>
                </p>
                {!linkOpen ? (
                  <button
                    type="button"
                    onClick={() => setLinkOpen(true)}
                    className="mt-1.5 inline-flex items-center gap-1 text-[10.5px] font-semibold text-ink-muted hover:text-ink"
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
                    onSubmit={async (e) => {
                      e.preventDefault();
                      if (!linkInput.trim() || linking) return;
                      setLinking(true);
                      const res = await linkDevice(
                        linkInput.trim(),
                        linkPinInput.trim() || undefined
                      );
                      setLinking(false);
                      if (res.ok) {
                        setLinkInput("");
                        setLinkPinInput("");
                        setLinkNeedsPin(false);
                        setLinkOpen(false);
                        showToast("Device linked & progress loaded!", "success");
                      } else if (res.pinRequired) {
                        setLinkNeedsPin(true);
                        showToast("Sync PIN required for this Device ID", "warn");
                      } else {
                        showToast(res.error || "Invalid Device ID", "warn");
                      }
                    }}
                    className="mt-2 space-y-1.5 border-t border-line pt-2"
                  >
                    <input
                      value={linkInput}
                      onChange={(e) => setLinkInput(e.target.value)}
                      placeholder="Paste dev_... ID"
                      className="w-full rounded-lg border border-line bg-surface px-2 py-1 font-mono text-[11px] text-ink outline-none focus:border-line-strong"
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
                        className="w-full rounded-lg border border-amber-500/45 bg-surface px-2 py-1 font-mono text-[11px] text-ink outline-none focus:border-line-strong"
                      />
                    )}
                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        disabled={linking}
                        onClick={async () => {
                          setLinking(true);
                          await restoreHardwareDevice();
                          setLinking(false);
                          setLinkOpen(false);
                          showToast("Restored this device's ID", "success");
                        }}
                        className="text-[10px] text-ink-muted underline hover:text-ink"
                      >
                        Own device
                      </button>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => setLinkOpen(false)}
                          className="px-1.5 py-0.5 text-[10px] text-ink-muted hover:text-ink"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={linking || !linkInput.trim()}
                          className="studio-btn-primary rounded-md px-2 py-0.5 text-[10px] font-semibold disabled:opacity-45"
                        >
                          {linking ? "..." : "Link"}
                        </button>
                      </div>
                    </div>
                  </form>
                )}
              </div>

              <Link
                href="/checker"
                onClick={onClose}
                aria-current={pathname === "/checker" ? "page" : undefined}
                className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  pathname === "/checker"
                    ? "border-accent-border bg-accent-soft text-accent-text"
                    : "border-line bg-surface-inset text-ink hover:border-accent-border hover:bg-accent-soft/40"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <ScanSearch className="h-3.5 w-3.5 text-accent-text" />
                  {lang === "bn"
                    ? "AI বাক্য ও গ্রামার চেকার"
                    : "AI Sentence Checker"}
                </span>
                <span className="font-mono text-[10px] text-ink-muted">AI</span>
              </Link>

              <Link
                href="/dictionary"
                onClick={onClose}
                aria-current={pathname === "/dictionary" ? "page" : undefined}
                className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  pathname === "/dictionary"
                    ? "border-accent-border bg-accent-soft text-accent-text"
                    : "border-line bg-surface-inset text-ink hover:border-accent-border hover:bg-accent-soft/40"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <BookA className="h-3.5 w-3.5 text-accent-text" />
                  {lang === "bn"
                    ? "ইংরেজি অভিধান"
                    : "English Dictionary & Vocab"}
                </span>
                <span className="font-mono text-[10px] text-ink-muted">API</span>
              </Link>

              <Link
                href="/textbooks"
                onClick={onClose}
                aria-current={pathname?.startsWith("/textbooks") ? "page" : undefined}
                className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  pathname?.startsWith("/textbooks")
                    ? "border-accent-border bg-accent-soft text-accent-text"
                    : "border-line bg-surface-inset text-ink hover:border-accent-border hover:bg-accent-soft/40"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <BookMarked className="h-3.5 w-3.5 text-accent-text" />
                  {lang === "bn"
                    ? "শ্রেণিভিত্তিক ইংরেজি পাঠ্যবই"
                    : "Class Textbooks & Papers"}
                </span>
                <span className="font-mono text-[10px] text-ink-muted">Live DB</span>
              </Link>

              <Link
                href="/textbooks/create-paper"
                onClick={onClose}
                aria-current={pathname === "/textbooks/create-paper" ? "page" : undefined}
                className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  pathname === "/textbooks/create-paper"
                    ? "border-accent-border bg-accent-soft text-accent-text"
                    : "border-line bg-surface-inset text-ink hover:border-accent-border hover:bg-accent-soft/40"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-accent-text" />
                  {lang === "bn"
                    ? "AI প্রশ্নপত্র তৈরি (৭০ নম্বর)"
                    : "AI Question Paper Creator (70M)"}
                </span>
                <span className="font-mono text-[10px] text-ink-muted">AI</span>
              </Link>

              <Link
                href="/admin/grammar"
                onClick={onClose}
                aria-current={pathname?.startsWith("/admin/grammar") ? "page" : undefined}
                className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  pathname?.startsWith("/admin/grammar")
                    ? "border-accent-border bg-accent-soft text-accent-text"
                    : "border-line bg-surface-inset text-ink hover:border-accent-border hover:bg-accent-soft/40"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <Database className="h-3.5 w-3.5 text-accent-text" />
                  {lang === "bn"
                    ? "অ্যাডমিন: গ্রামার ডাটাবেস"
                    : "Admin: Grammar Database"}
                </span>
                <span className="font-mono text-[10px] text-ink-muted">Sync</span>
              </Link>

              <Link
                href="/admin/writing"
                onClick={onClose}
                aria-current={pathname?.startsWith("/admin/writing") ? "page" : undefined}
                className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  pathname?.startsWith("/admin/writing")
                    ? "border-accent-border bg-accent-soft text-accent-text"
                    : "border-line bg-surface-inset text-ink hover:border-accent-border hover:bg-accent-soft/40"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <PenTool className="h-3.5 w-3.5 text-accent-text" />
                  {lang === "bn"
                    ? "অ্যাডমিন: রাইটিং ডাটাবেস"
                    : "Admin: Writing Database"}
                </span>
                <span className="font-mono text-[10px] text-ink-muted">Sync</span>
              </Link>

              <Link
                href="/admin/textbooks"
                onClick={onClose}
                aria-current={pathname?.startsWith("/admin/textbooks") ? "page" : undefined}
                className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  pathname?.startsWith("/admin/textbooks")
                    ? "border-accent-border bg-accent-soft text-accent-text"
                    : "border-line bg-surface-inset text-ink hover:border-accent-border hover:bg-accent-soft/40"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <BookMarked className="h-3.5 w-3.5 text-accent-text" />
                  {lang === "bn"
                    ? "অ্যাডমিন: পাঠ্যবই ম্যানেজার"
                    : "Admin: Textbook Manager"}
                </span>
                <span className="font-mono text-[10px] text-ink-muted">CRUD</span>
              </Link>

              <Link
                href="/admin/users"
                onClick={onClose}
                aria-current={pathname?.startsWith("/admin/users") ? "page" : undefined}
                className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  pathname?.startsWith("/admin/users")
                    ? "border-accent-border bg-accent-soft text-accent-text"
                    : "border-line bg-surface-inset text-ink hover:border-accent-border hover:bg-accent-soft/40"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <Users className="h-3.5 w-3.5 text-accent-text" />
                  {lang === "bn"
                    ? "অ্যাডমিন: ডিভাইস ইউজার"
                    : "Admin: Device Users"}
                </span>
                <span className="font-mono text-[10px] text-ink-muted">Users</span>
              </Link>

              <Link
                href="/admin/activities"
                onClick={onClose}
                aria-current={pathname?.startsWith("/admin/activities") ? "page" : undefined}
                className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  pathname?.startsWith("/admin/activities")
                    ? "border-accent-border bg-accent-soft text-accent-text"
                    : "border-line bg-surface-inset text-ink hover:border-accent-border hover:bg-accent-soft/40"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="h-3.5 w-3.5 text-accent-text" />
                  {lang === "bn"
                    ? "অ্যাডমিন: অ্যাক্টিভিটি আপলোড"
                    : "Admin: Upload Activities"}
                </span>
                <span className="font-mono text-[10px] text-ink-muted">OCR</span>
              </Link>

              <Link
                href="/writing"
                onClick={onClose}
                aria-current={pathname?.startsWith("/writing") ? "page" : undefined}
                className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  pathname?.startsWith("/writing")
                    ? "border-accent-border bg-accent-soft text-accent-text"
                    : "border-line bg-surface-inset text-ink hover:border-accent-border hover:bg-accent-soft/40"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <PenTool className="h-3.5 w-3.5 text-accent-text" />
                  {lang === "bn"
                    ? "সম্পূর্ণ রাইটিং স্টুডিও (১৬ ধরন)"
                    : "Writing Skills Studio (16 Formats)"}
                </span>
                <span className="font-mono text-[10px] text-ink-muted">96 Models</span>
              </Link>

              <div className="grid grid-cols-2 gap-1.5">
                <Link
                  href="/mock-test"
                  onClick={onClose}
                  aria-current={pathname === "/mock-test" ? "page" : undefined}
                  className={`flex items-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs font-semibold transition ${
                    pathname === "/mock-test"
                      ? "border-accent-border bg-accent-soft text-accent-text"
                      : "border-line bg-surface-inset text-ink hover:border-accent-border"
                  }`}
                >
                  <Timer className="h-3.5 w-3.5 shrink-0 text-accent-text" />
                  <span className="truncate">
                    {lang === "bn" ? "মক টেস্ট" : "Mock Test"}
                  </span>
                </Link>

                <Link
                  href="/mistakes"
                  onClick={onClose}
                  aria-current={pathname === "/mistakes" ? "page" : undefined}
                  className={`flex items-center justify-between gap-1 rounded-xl border px-2.5 py-2 text-xs font-semibold transition ${
                    pathname === "/mistakes"
                      ? "border-accent-border bg-accent-soft text-accent-text"
                      : "border-line bg-surface-inset text-ink hover:border-accent-border"
                  }`}
                >
                  <span className="inline-flex min-w-0 items-center gap-1.5">
                    <BookmarkCheck className="h-3.5 w-3.5 shrink-0 text-amber-700 dark:text-amber-300" />
                    <span className="truncate">
                      {lang === "bn" ? "ভুলের খাতা" : "Mistakes"}
                    </span>
                  </span>
                  {mistakeCount > 0 && (
                    <span className="shrink-0 rounded bg-amber-500/15 px-1.5 py-0.2 font-mono text-[10px] font-bold text-amber-700 dark:text-amber-300">
                      {mistakeCount}
                    </span>
                  )}
                </Link>
              </div>

              <Link
                href="/cheatsheet"
                onClick={onClose}
                aria-current={pathname === "/cheatsheet" ? "page" : undefined}
                className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  pathname === "/cheatsheet"
                    ? "border-accent-border bg-accent-soft text-accent-text"
                    : "border-line bg-surface-inset text-ink hover:border-accent-border hover:bg-accent-soft/40"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <Terminal className="h-3.5 w-3.5 text-accent-text" />
                  {lang === "bn"
                    ? "মাস্টার সূত্র ও ভুল চিট-শিট"
                    : "Formula & Mistakes Cheat Sheet"}
                </span>
                <span className="font-mono text-[10px] text-ink-muted">60 Ch</span>
              </Link>

              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted" />
                <input
                  value={filterText}
                  onChange={(e) => setFilterText(e.target.value)}
                  placeholder={
                    lang === "bn" ? "পাঠ খুঁজুন..." : "Filter lessons..."
                  }
                  aria-label="Filter curriculum lessons"
                  className="w-full rounded-xl border border-line bg-surface-inset py-2 pl-8 pr-8 text-xs text-ink outline-none placeholder:text-ink-muted focus:border-accent-border"
                />
                {filterText && (
                  <button
                    type="button"
                    onClick={() => setFilterText("")}
                    aria-label="Clear filter"
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-ink-muted hover:text-ink"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Lesson List */}
            <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
              {CURRICULUM_STAGES.map((stage) => {
                const matchingLessons = q
                  ? stage.lessons.filter(
                      (l) =>
                        l.title.en.toLowerCase().includes(q) ||
                        l.title.bn.toLowerCase().includes(q) ||
                        l.number.includes(q)
                    )
                  : stage.lessons;

                if (matchingLessons.length === 0) return null;

                return (
                  <div key={stage.slug}>
                    <p className="mb-1.5 flex items-center gap-2 px-2 text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                      <span className="font-mono text-accent-text">
                        {stage.number}
                      </span>
                      <span className="truncate">
                        {lang === "bn" ? stage.title.bn : stage.title.en}
                      </span>
                    </p>
                    <ul className="space-y-0.5">
                      {matchingLessons.map((lesson) => {
                        const href = `/lessons/${stage.slug}/${lesson.slug}`;
                        const active = pathname === href;
                        const isDone = completed.includes(
                          `${stage.slug}/${lesson.slug}`
                        );

                        return (
                          <li key={lesson.slug}>
                            <Link
                              href={href}
                              onClick={onClose}
                              aria-current={active ? "page" : undefined}
                              className={`flex items-start justify-between gap-2 rounded-xl px-2.5 py-2.5 text-xs transition ${
                                active
                                  ? "bg-accent-soft font-semibold text-accent-text"
                                  : "text-ink-body hover:bg-surface-hover hover:text-ink"
                              }`}
                            >
                              <span className="flex min-w-0 items-start gap-2.5">
                                <span className="pt-0.5 font-mono text-[10px] text-ink-muted">
                                  {lesson.number}
                                </span>
                                <span className="min-w-0">
                                  <span className="block truncate">
                                    {lang === "bn"
                                      ? lesson.title.bn
                                      : lesson.title.en}
                                  </span>
                                  {lang === "both" && (
                                    <span className="block truncate text-[11px] font-normal text-ink-muted">
                                      {lesson.title.bn}
                                    </span>
                                  )}
                                </span>
                              </span>
                              {isDone && (
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                              )}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </nav>
          </motion.aside>
        </>
      )}
      <DeviceQrModal open={qrOpen} onClose={() => setQrOpen(false)} />
    </AnimatePresence>
  );
}

export function MobileNavDrawer(props: Props) {
  return (
    <Suspense fallback={null}>
      <MobileNavDrawerInner {...props} />
    </Suspense>
  );
}
