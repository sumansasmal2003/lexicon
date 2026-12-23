"use client";

import Link from "next/link";
import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  BookMarked,
  Database,
  FileText,
  Layers,
  Loader2,
  Lock,
  PenTool,
  Pencil,
  Plus,
  RefreshCw,
  Save,
  ShieldCheck,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { showToast } from "@/components/StudioToast";

const ADMIN_SECRET_SESSION_KEY = "lexicon-admin-secret";

interface AdminClassItem {
  id: string;
  classLevel: number;
  coverImage: string;
  chapterCount: number;
  updatedAt?: string;
}

interface AdminChapterSummary {
  id: string;
  classLevel: number;
  chapterNumber?: number;
  title: string;
  author: string;
  coverImage: string;
  unitCount: number;
  paragraphCount: number;
  activityCount: number;
  writingCount: number;
  updatedAt?: string;
}

interface EditableParagraph {
  english: string;
  bengali: string;
  image: string;
}

interface EditableUnit {
  id?: string;
  title: string;
  paragraphs: EditableParagraph[];
  activityCount?: number;
  writingCount?: number;
}

interface Props {
  mongoConnected: boolean;
  mongoError?: string;
  adminProtected: boolean;
}

export function TextbookCrudStudio({
  mongoConnected,
  mongoError,
  adminProtected,
}: Props) {
  const [adminSecret, setAdminSecret] = useState("");
  const [secretInput, setSecretInput] = useState("");
  const [secretUnlocked, setSecretUnlocked] = useState(!adminProtected);

  const [classes, setClasses] = useState<AdminClassItem[]>([]);
  const [chapters, setChapters] = useState<AdminChapterSummary[]>([]);
  const [selectedClass, setSelectedClass] = useState<number | "all">("all");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(
    mongoConnected ? null : (mongoError ?? "MONGODB_URI is not configured.")
  );

  // Class Cover Upsert Modal
  const [classModalOpen, setClassModalOpen] = useState(false);
  const [classLevelInput, setClassLevelInput] = useState<number>(10);
  const [classCoverInput, setClassCoverInput] = useState("");
  const [savingClass, setSavingClass] = useState(false);

  // Chapter Create / Edit Slide-Over Drawer
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingChapterId, setEditingChapterId] = useState<string | null>(null);
  const [loadingChapter, setLoadingChapter] = useState(false);
  const [savingChapter, setSavingChapter] = useState(false);
  const [chClassLevel, setChClassLevel] = useState<number>(10);
  const [chNumber, setChNumber] = useState<string>("1");
  const [chTitle, setChTitle] = useState("");
  const [chAuthor, setChAuthor] = useState("");
  const [chCoverImage, setChCoverImage] = useState("");
  const [chUnits, setChUnits] = useState<EditableUnit[]>([
    { title: "Unit 1", paragraphs: [{ english: "", bengali: "", image: "" }] },
  ]);

  // Two-step delete confirmation
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    if (!adminProtected) return;
    const id = window.setTimeout(() => {
      try {
        const saved = sessionStorage.getItem(ADMIN_SECRET_SESSION_KEY);
        if (saved) {
          setAdminSecret(saved);
          setSecretUnlocked(true);
        }
      } catch {
        // ignore
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, [adminProtected]);

  const adminHeaders = useCallback((): Record<string, string> => {
    const h: Record<string, string> = { "Content-Type": "application/json" };
    if (adminSecret) h["x-admin-secret"] = adminSecret;
    return h;
  }, [adminSecret]);

  const handleUnauthorized = useCallback(() => {
    setSecretUnlocked(false);
    setAdminSecret("");
    try {
      sessionStorage.removeItem(ADMIN_SECRET_SESSION_KEY);
    } catch {
      // ignore
    }
    setErrorMsg("Invalid admin passcode. Please unlock again.");
  }, []);

  const refreshAll = useCallback(async () => {
    if (!mongoConnected || !secretUnlocked) return;
    setLoading(true);
    setErrorMsg(null);
    try {
      const chapUrl =
        selectedClass === "all"
          ? "/api/admin/textbooks/chapters"
          : `/api/admin/textbooks/chapters?classLevel=${selectedClass}`;
      const [cRes, chRes] = await Promise.all([
        fetch("/api/admin/textbooks/classes", {
          headers: adminHeaders(),
          cache: "no-store",
        }),
        fetch(chapUrl, { headers: adminHeaders(), cache: "no-store" }),
      ]);
      if (cRes.status === 401 || chRes.status === 401) {
        handleUnauthorized();
        return;
      }
      const [cJson, chJson] = await Promise.all([cRes.json(), chRes.json()]);
      if (!cJson.ok) throw new Error(cJson.error || "Failed to load classes.");
      if (!chJson.ok)
        throw new Error(chJson.error || "Failed to load chapters.");
      setClasses(cJson.classes ?? []);
      setChapters(chJson.chapters ?? []);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Network error.");
    } finally {
      setLoading(false);
    }
  }, [
    mongoConnected,
    secretUnlocked,
    selectedClass,
    adminHeaders,
    handleUnauthorized,
  ]);

  useEffect(() => {
    if (!mongoConnected || !secretUnlocked) return;
    const id = window.setTimeout(() => {
      void refreshAll();
    }, 0);
    return () => window.clearTimeout(id);
  }, [mongoConnected, secretUnlocked, selectedClass, refreshAll]);

  const handleSaveClass = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingClass(true);
    try {
      const res = await fetch("/api/admin/textbooks/classes", {
        method: "POST",
        headers: adminHeaders(),
        body: JSON.stringify({
          classLevel: classLevelInput,
          coverImage: classCoverInput.trim(),
        }),
      });
      if (res.status === 401) {
        handleUnauthorized();
        return;
      }
      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error || "Failed to save class.");
      }
      showToast(`Class ${classLevelInput} saved`, "success");
      setClassModalOpen(false);
      await refreshAll();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Save failed", "warn");
    } finally {
      setSavingClass(false);
    }
  };

  const openNewChapterDrawer = () => {
    const defaultClass =
      selectedClass === "all"
        ? (classes[0]?.classLevel ?? 10)
        : selectedClass;
    const nextNum =
      chapters.filter((c) => c.classLevel === defaultClass).length + 1;
    setEditingChapterId(null);
    setChClassLevel(defaultClass);
    setChNumber(String(nextNum));
    setChTitle("");
    setChAuthor("");
    setChCoverImage("");
    setChUnits([
      { title: "Unit 1", paragraphs: [{ english: "", bengali: "", image: "" }] },
    ]);
    setDrawerOpen(true);
  };

  const openEditChapterDrawer = async (chapId: string) => {
    setEditingChapterId(chapId);
    setDrawerOpen(true);
    setLoadingChapter(true);
    try {
      const res = await fetch(`/api/admin/textbooks/chapters/${chapId}`, {
        headers: adminHeaders(),
        cache: "no-store",
      });
      if (res.status === 401) {
        setDrawerOpen(false);
        handleUnauthorized();
        return;
      }
      const json = await res.json();
      if (!res.ok || !json.ok || !json.chapter) {
        throw new Error(json.error || "Failed to load chapter.");
      }
      const ch = json.chapter;
      setChClassLevel(Number(ch.classLevel));
      setChNumber(ch.chapterNumber !== undefined ? String(ch.chapterNumber) : "");
      setChTitle(String(ch.title ?? ""));
      setChAuthor(String(ch.author ?? ""));
      setChCoverImage(String(ch.coverImage ?? ""));
      setChUnits(
        Array.isArray(ch.units) && ch.units.length > 0
          ? ch.units
          : [{ title: "Unit 1", paragraphs: [{ english: "", bengali: "", image: "" }] }]
      );
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Could not load chapter",
        "warn"
      );
      setDrawerOpen(false);
    } finally {
      setLoadingChapter(false);
    }
  };

  const handleSaveChapter = async () => {
    if (!chTitle.trim()) {
      showToast("Chapter title is required", "warn");
      return;
    }
    setSavingChapter(true);
    try {
      const url = editingChapterId
        ? `/api/admin/textbooks/chapters/${editingChapterId}`
        : "/api/admin/textbooks/chapters";
      const method = editingChapterId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: adminHeaders(),
        body: JSON.stringify({
          classLevel: chClassLevel,
          chapterNumber: chNumber.trim() ? Number(chNumber) : null,
          title: chTitle.trim(),
          author: chAuthor.trim(),
          coverImage: chCoverImage.trim(),
          units: chUnits,
        }),
      });
      if (res.status === 401) {
        setDrawerOpen(false);
        handleUnauthorized();
        return;
      }
      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error || "Failed to save chapter.");
      }
      showToast(
        editingChapterId ? "Chapter updated in MongoDB" : "Chapter created!",
        "success"
      );
      setDrawerOpen(false);
      await refreshAll();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Save failed", "warn");
    } finally {
      setSavingChapter(false);
    }
  };

  const handleDeleteChapter = async (chapId: string) => {
    if (confirmDeleteId !== chapId) {
      setConfirmDeleteId(chapId);
      return;
    }
    setDeletingId(chapId);
    try {
      const res = await fetch(`/api/admin/textbooks/chapters/${chapId}`, {
        method: "DELETE",
        headers: adminHeaders(),
      });
      if (res.status === 401) {
        handleUnauthorized();
        return;
      }
      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error || "Failed to delete chapter.");
      }
      setConfirmDeleteId(null);
      showToast("Chapter deleted", "success");
      await refreshAll();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Delete failed", "warn");
    } finally {
      setDeletingId(null);
    }
  };

  const updateUnitTitle = (uIdx: number, title: string) => {
    setChUnits((prev) =>
      prev.map((u, idx) => (idx === uIdx ? { ...u, title } : u))
    );
  };

  const addUnit = () => {
    setChUnits((prev) => [
      ...prev,
      {
        title: `Unit ${prev.length + 1}`,
        paragraphs: [{ english: "", bengali: "", image: "" }],
      },
    ]);
  };

  const removeUnit = (uIdx: number) => {
    setChUnits((prev) =>
      prev.length <= 1 ? prev : prev.filter((_, idx) => idx !== uIdx)
    );
  };

  const addParagraph = (uIdx: number) => {
    setChUnits((prev) =>
      prev.map((u, idx) =>
        idx === uIdx
          ? {
              ...u,
              paragraphs: [
                ...u.paragraphs,
                { english: "", bengali: "", image: "" },
              ],
            }
          : u
      )
    );
  };

  const updateParagraph = (
    uIdx: number,
    pIdx: number,
    field: keyof EditableParagraph,
    val: string
  ) => {
    setChUnits((prev) =>
      prev.map((u, idx) =>
        idx === uIdx
          ? {
              ...u,
              paragraphs: u.paragraphs.map((p, pi) =>
                pi === pIdx ? { ...p, [field]: val } : p
              ),
            }
          : u
      )
    );
  };

  const removeParagraph = (uIdx: number, pIdx: number) => {
    setChUnits((prev) =>
      prev.map((u, idx) =>
        idx === uIdx
          ? {
              ...u,
              paragraphs: u.paragraphs.filter((_, pi) => pi !== pIdx),
            }
          : u
      )
    );
  };

  // Passcode Lock Gate
  if (adminProtected && !secretUnlocked) {
    return (
      <main className="mx-auto max-w-md px-4 py-16">
        <div className="studio-bento rounded-3xl p-6">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-accent-border bg-accent-soft text-accent-text">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="text-lg font-bold text-ink">Admin Access Required</h1>
          <p className="mt-1 text-xs text-ink-muted">
            Enter your <code className="font-mono">ADMIN_SECRET</code> passcode
            to manage textbook classes, chapters, and bilingual units.
          </p>
          {errorMsg && (
            <div className="mt-3 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs font-medium text-rose-700 dark:text-rose-300">
              {errorMsg}
            </div>
          )}
          <form
            className="mt-4 space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              if (!secretInput.trim()) return;
              setAdminSecret(secretInput.trim());
              try {
                sessionStorage.setItem(
                  ADMIN_SECRET_SESSION_KEY,
                  secretInput.trim()
                );
              } catch {
                // ignore
              }
              setErrorMsg(null);
              setSecretUnlocked(true);
            }}
          >
            <input
              type="password"
              value={secretInput}
              onChange={(e) => setSecretInput(e.target.value)}
              placeholder="Admin passcode..."
              autoFocus
              className="w-full rounded-xl border border-line bg-surface-inset px-3.5 py-2.5 text-sm text-ink outline-none focus:border-accent-border"
            />
            <button
              type="submit"
              className="studio-btn-primary w-full rounded-xl py-2.5 text-xs font-semibold transition"
            >
              Unlock Textbook Manager
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
      {/* Header */}
      <header className="studio-bento rounded-3xl p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-accent-border bg-accent-soft px-3.5 py-1 text-xs font-semibold text-accent-text">
              <BookMarked className="h-3.5 w-3.5" />
              <span>Admin Textbook Manager · ClassInfo &amp; Chapter CRUD</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-4xl">
              Textbook Class &amp; Chapter Studio
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-ink-body">
              Create and edit Class 1–12 covers, chapters, units, and bilingual
              English + Bengali paragraphs directly in MongoDB without leaving
              Lexicon. Existing unit activities and writings are preserved
              automatically on edits.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/admin"
              className="studio-btn-secondary inline-flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold transition"
            >
              <span>Admin Hub</span>
            </Link>
            <Link
              href="/admin/activities"
              className="studio-btn-secondary inline-flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold transition"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Activities OCR</span>
            </Link>
            <Link
              href="/admin/grammar"
              className="studio-btn-secondary inline-flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold transition"
            >
              <Database className="h-3.5 w-3.5" />
              <span>Grammar DB</span>
            </Link>
            <Link
              href="/admin/writing"
              className="studio-btn-secondary inline-flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold transition"
            >
              <PenTool className="h-3.5 w-3.5" />
              <span>Writing DB</span>
            </Link>
            <Link
              href="/admin/users"
              className="studio-btn-secondary inline-flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold transition"
            >
              <Users className="h-3.5 w-3.5" />
              <span>Users</span>
            </Link>
          </div>
        </div>

        {/* Actions + Class Filter Strip */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
            <button
              type="button"
              onClick={() => setSelectedClass("all")}
              className={`shrink-0 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                selectedClass === "all"
                  ? "studio-btn-primary border-transparent"
                  : "border-line bg-surface-inset text-ink-muted hover:text-ink"
              }`}
            >
              All Classes ({classes.length})
            </button>
            {classes.map((cls) => (
              <button
                key={cls.classLevel}
                type="button"
                onClick={() => setSelectedClass(cls.classLevel)}
                className={`shrink-0 rounded-xl border px-3 py-1.5 font-mono text-xs font-semibold transition ${
                  selectedClass === cls.classLevel
                    ? "studio-btn-primary border-transparent"
                    : "border-line bg-surface-inset text-ink-muted hover:text-ink"
                }`}
              >
                Class {cls.classLevel} ({cls.chapterCount})
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                const targetLvl =
                  selectedClass === "all"
                    ? (classes[0]?.classLevel ?? 10)
                    : selectedClass;
                const match = classes.find((c) => c.classLevel === targetLvl);
                setClassLevelInput(targetLvl);
                setClassCoverInput(match?.coverImage ?? "");
                setClassModalOpen(true);
              }}
              className="studio-btn-secondary inline-flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold transition"
            >
              <Layers className="h-3.5 w-3.5" />
              <span>Add / Edit Class Cover</span>
            </button>
            <button
              type="button"
              onClick={openNewChapterDrawer}
              className="studio-btn-primary inline-flex h-9 items-center gap-1.5 rounded-xl px-4 text-xs font-semibold transition"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>New Chapter</span>
            </button>
            <button
              type="button"
              onClick={() => void refreshAll()}
              disabled={loading}
              aria-label="Refresh textbooks"
              className="studio-btn-secondary inline-flex h-9 w-9 items-center justify-center rounded-xl transition disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
            </button>
          </div>
        </div>
      </header>

      {errorMsg && (
        <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-rose-500/40 bg-rose-500/10 p-4 text-xs text-rose-900 dark:text-rose-200">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Chapters List */}
      <section className="mt-6">
        {loading && chapters.length === 0 ? (
          <div className="studio-bento flex items-center justify-center gap-2 rounded-3xl py-16 text-xs text-ink-muted">
            <Loader2 className="h-4 w-4 animate-spin" />
            Loading chapters from MongoDB...
          </div>
        ) : chapters.length === 0 ? (
          <div className="studio-bento rounded-3xl p-12 text-center">
            <p className="text-sm font-semibold text-ink">
              No chapters found for this selection.
            </p>
            <p className="mt-1 text-xs text-ink-muted">
              Click &ldquo;New Chapter&rdquo; above to add a textbook chapter
              with bilingual units and paragraphs.
            </p>
          </div>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {chapters.map((ch) => (
              <article
                key={ch.id}
                className="studio-bento flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="rounded-md border border-line-strong bg-surface-inset px-2 py-0.5 font-mono text-[10.5px] font-bold text-ink">
                        CLASS {ch.classLevel}
                      </span>
                      {ch.chapterNumber !== undefined && (
                        <span className="rounded-md border border-line bg-surface-inset px-2 py-0.5 font-mono text-[10.5px] font-semibold text-ink-muted">
                          Ch. {ch.chapterNumber}
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-[10.5px] text-ink-muted">
                      {ch.unitCount}u · {ch.paragraphCount}p · {ch.activityCount}a ·{" "}
                      {ch.writingCount}w
                    </span>
                  </div>

                  <h2 className="mt-2.5 text-base font-bold text-ink">
                    {ch.title}
                  </h2>
                  {ch.author && (
                    <p className="mt-0.5 text-xs text-ink-muted">
                      by {ch.author}
                    </p>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-xs">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => void openEditChapterDrawer(ch.id)}
                      className="inline-flex h-8 items-center gap-1 rounded-lg border border-line bg-surface-inset px-2.5 text-[11px] font-semibold text-ink transition hover:border-line-strong"
                    >
                      <Pencil className="h-3 w-3" />
                      <span>Edit Units</span>
                    </button>
                    <button
                      type="button"
                      disabled={deletingId === ch.id}
                      onClick={() => void handleDeleteChapter(ch.id)}
                      className={`inline-flex h-8 items-center gap-1 rounded-lg border px-2.5 text-[11px] font-semibold transition disabled:opacity-50 ${
                        confirmDeleteId === ch.id
                          ? "border-rose-500/60 bg-rose-500/15 text-rose-700 dark:text-rose-200"
                          : "border-line bg-surface-inset text-ink-muted hover:border-rose-500/40 hover:text-rose-600 dark:hover:text-rose-400"
                      }`}
                    >
                      {deletingId === ch.id ? (
                        <Loader2 className="h-3 w-3 animate-spin" />
                      ) : (
                        <Trash2 className="h-3 w-3" />
                      )}
                      <span>
                        {confirmDeleteId === ch.id ? "Confirm?" : "Delete"}
                      </span>
                    </button>
                    {confirmDeleteId === ch.id && (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="text-[11px] text-ink-muted hover:text-ink"
                      >
                        Cancel
                      </button>
                    )}
                  </div>

                  <Link
                    href={`/textbooks/chapter/${ch.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-ink-muted hover:text-ink"
                  >
                    <span>Live</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Class Cover Modal */}
      <AnimatePresence>
        {classModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            onClick={() => setClassModalOpen(false)}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.form
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={(e) => void handleSaveClass(e)}
              className="studio-popover w-full max-w-md rounded-3xl p-6 text-xs"
            >
              <div className="flex items-center justify-between border-b border-line pb-3">
                <h2 className="text-sm font-bold text-ink">
                  Add or Update Class Cover
                </h2>
                <button
                  type="button"
                  onClick={() => setClassModalOpen(false)}
                  aria-label="Close modal"
                  className="rounded-lg p-1 text-ink-muted hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 space-y-3">
                <div>
                  <label className="mb-1 block font-semibold text-ink-muted">
                    Class Level (1–12)
                  </label>
                  <select
                    value={classLevelInput}
                    onChange={(e) => {
                      const lvl = Number(e.target.value);
                      setClassLevelInput(lvl);
                      const match = classes.find((c) => c.classLevel === lvl);
                      setClassCoverInput(match?.coverImage ?? "");
                    }}
                    className="w-full rounded-xl border border-line bg-surface-inset px-3 py-2 text-ink outline-none focus:border-line-strong"
                  >
                    {Array.from({ length: 12 }, (_, i) => i + 1).map((lvl) => (
                      <option key={lvl} value={lvl}>
                        Class {lvl}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block font-semibold text-ink-muted">
                    Cover Image URL (optional)
                  </label>
                  <input
                    value={classCoverInput}
                    onChange={(e) => setClassCoverInput(e.target.value)}
                    placeholder="https://... or /images/class-10.jpg"
                    className="w-full rounded-xl border border-line bg-surface-inset px-3 py-2 text-ink outline-none focus:border-line-strong"
                  />
                </div>
              </div>

              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setClassModalOpen(false)}
                  className="studio-btn-secondary h-9 rounded-xl px-4 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingClass}
                  className="studio-btn-primary inline-flex h-9 items-center gap-1.5 rounded-xl px-4 text-xs font-semibold disabled:opacity-50"
                >
                  {savingClass && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  Save Class
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chapter + Bilingual Units Slide-Over Editor */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Textbook chapter editor"
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 z-[125] flex justify-end bg-black/70 backdrop-blur-xs"
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-3xl flex-col border-l border-line-strong bg-surface-elevated shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-line px-5 py-4">
                <div>
                  <h2 className="text-sm font-bold text-ink">
                    {editingChapterId
                      ? "Edit Textbook Chapter & Bilingual Units"
                      : "Create New Textbook Chapter"}
                  </h2>
                  <p className="font-mono text-[11px] text-ink-muted">
                    {editingChapterId
                      ? `ID: ${editingChapterId}`
                      : "Saved straight to MongoDB chapters collection"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close drawer"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface-inset text-ink-muted hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 space-y-5 overflow-y-auto p-5 text-xs">
                {loadingChapter ? (
                  <div className="flex items-center justify-center gap-2 py-20 text-ink-muted">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Loading chapter units...
                  </div>
                ) : (
                  <>
                    {/* Metadata */}
                    <div className="grid gap-3 sm:grid-cols-4">
                      <div>
                        <label className="mb-1 block font-semibold text-ink-muted">
                          Class
                        </label>
                        <select
                          value={chClassLevel}
                          onChange={(e) => setChClassLevel(Number(e.target.value))}
                          className="w-full rounded-xl border border-line bg-surface-inset px-3 py-2 text-ink outline-none focus:border-line-strong"
                        >
                          {Array.from({ length: 12 }, (_, i) => i + 1).map(
                            (lvl) => (
                              <option key={lvl} value={lvl}>
                                Class {lvl}
                              </option>
                            )
                          )}
                        </select>
                      </div>
                      <div>
                        <label className="mb-1 block font-semibold text-ink-muted">
                          Chapter #
                        </label>
                        <input
                          type="number"
                          min={1}
                          value={chNumber}
                          onChange={(e) => setChNumber(e.target.value)}
                          className="w-full rounded-xl border border-line bg-surface-inset px-3 py-2 font-mono text-ink outline-none focus:border-line-strong"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="mb-1 block font-semibold text-ink-muted">
                          Chapter Title *
                        </label>
                        <input
                          value={chTitle}
                          onChange={(e) => setChTitle(e.target.value)}
                          placeholder="e.g. Father's Help"
                          className="w-full rounded-xl border border-line bg-surface-inset px-3 py-2 text-ink outline-none focus:border-line-strong"
                        />
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block font-semibold text-ink-muted">
                          Author
                        </label>
                        <input
                          value={chAuthor}
                          onChange={(e) => setChAuthor(e.target.value)}
                          placeholder="e.g. R. K. Narayan"
                          className="w-full rounded-xl border border-line bg-surface-inset px-3 py-2 text-ink outline-none focus:border-line-strong"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block font-semibold text-ink-muted">
                          Cover Image URL
                        </label>
                        <input
                          value={chCoverImage}
                          onChange={(e) => setChCoverImage(e.target.value)}
                          placeholder="https://..."
                          className="w-full rounded-xl border border-line bg-surface-inset px-3 py-2 text-ink outline-none focus:border-line-strong"
                        />
                      </div>
                    </div>

                    {/* Units & Bilingual Paragraphs */}
                    <div className="space-y-4 border-t border-line pt-4">
                      <div className="flex items-center justify-between">
                        <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ink-muted">
                          <FileText className="h-3.5 w-3.5" />
                          <span>Units &amp; Bilingual Passages ({chUnits.length})</span>
                        </h3>
                        <button
                          type="button"
                          onClick={addUnit}
                          className="studio-btn-secondary inline-flex h-8 items-center gap-1 rounded-lg px-2.5 text-[11px] font-semibold"
                        >
                          <Plus className="h-3 w-3" />
                          Add Unit
                        </button>
                      </div>

                      {chUnits.map((unit, uIdx) => (
                        <div
                          key={unit.id ?? `new-u-${uIdx}`}
                          className="space-y-3 rounded-2xl border border-line bg-surface-inset/60 p-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <input
                              value={unit.title}
                              onChange={(e) =>
                                updateUnitTitle(uIdx, e.target.value)
                              }
                              placeholder={`Unit ${uIdx + 1} title`}
                              className="flex-1 rounded-xl border border-line bg-surface px-3 py-1.5 text-xs font-bold text-ink outline-none focus:border-line-strong"
                            />
                            <div className="flex items-center gap-2">
                              {unit.activityCount !== undefined && (
                                <span className="font-mono text-[10px] text-ink-muted">
                                  {unit.activityCount} act · {unit.writingCount ?? 0} wr
                                </span>
                              )}
                              {chUnits.length > 1 && (
                                <button
                                  type="button"
                                  onClick={() => removeUnit(uIdx)}
                                  className="rounded-lg border border-line bg-surface p-1.5 text-ink-muted hover:border-rose-500/40 hover:text-rose-600 dark:hover:text-rose-400"
                                  aria-label="Remove unit"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              )}
                            </div>
                          </div>

                          <div className="space-y-2.5">
                            {unit.paragraphs.map((para, pIdx) => (
                              <div
                                key={pIdx}
                                className="space-y-2 rounded-xl border border-line bg-surface p-3"
                              >
                                <div className="flex items-center justify-between text-[10.5px] font-mono text-ink-muted">
                                  <span>Paragraph {pIdx + 1}</span>
                                  <button
                                    type="button"
                                    onClick={() => removeParagraph(uIdx, pIdx)}
                                    className="text-ink-muted hover:text-rose-600 dark:hover:text-rose-400"
                                  >
                                    Remove
                                  </button>
                                </div>
                                <div className="grid gap-2 sm:grid-cols-2">
                                  <textarea
                                    rows={3}
                                    value={para.english}
                                    onChange={(e) =>
                                      updateParagraph(
                                        uIdx,
                                        pIdx,
                                        "english",
                                        e.target.value
                                      )
                                    }
                                    placeholder="English paragraph text..."
                                    className="w-full rounded-lg border border-line bg-surface-inset p-2 text-ink outline-none focus:border-line-strong"
                                  />
                                  <textarea
                                    rows={3}
                                    value={para.bengali}
                                    onChange={(e) =>
                                      updateParagraph(
                                        uIdx,
                                        pIdx,
                                        "bengali",
                                        e.target.value
                                      )
                                    }
                                    placeholder="বাংলা অনুবাদ..."
                                    className="w-full rounded-lg border border-line bg-surface-inset p-2 text-ink outline-none focus:border-line-strong"
                                  />
                                </div>
                                <input
                                  value={para.image}
                                  onChange={(e) =>
                                    updateParagraph(
                                      uIdx,
                                      pIdx,
                                      "image",
                                      e.target.value
                                    )
                                  }
                                  placeholder="Optional illustration image URL..."
                                  className="w-full rounded-lg border border-line bg-surface-inset px-2.5 py-1.5 text-[11px] text-ink outline-none focus:border-line-strong"
                                />
                              </div>
                            ))}

                            <button
                              type="button"
                              onClick={() => addParagraph(uIdx)}
                              className="inline-flex items-center gap-1 rounded-lg border border-dashed border-line-strong px-3 py-1.5 text-[11px] font-semibold text-ink-muted transition hover:text-ink"
                            >
                              <Plus className="h-3 w-3" />
                              Add Bilingual Paragraph
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>

              <div className="flex items-center justify-end gap-2 border-t border-line px-5 py-3.5">
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="studio-btn-secondary h-9 rounded-xl px-4 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={savingChapter || loadingChapter}
                  onClick={() => void handleSaveChapter()}
                  className="studio-btn-primary inline-flex h-9 items-center gap-1.5 rounded-xl px-4 text-xs font-semibold disabled:opacity-50"
                >
                  {savingChapter ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Save className="h-3.5 w-3.5" />
                  )}
                  <span>
                    {editingChapterId ? "Save Changes" : "Create Chapter"}
                  </span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
