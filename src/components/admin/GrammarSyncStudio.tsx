"use client";

import Link from "next/link";
import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Database,
  FileCode2,
  Layers,
  Loader2,
  Lock,
  PenTool,
  RefreshCw,
  Save,
  ShieldCheck,
  UploadCloud,
  X,
} from "lucide-react";
import type { GrammarDbStatus, GrammarSyncMode, GrammarSyncResult } from "@/lib/grammar-types";
import type { LessonContent } from "@/curriculum/types";
import { GRAMMAR_META_REFRESH_EVENT } from "@/components/GrammarMetaProvider";
import { showToast } from "@/components/StudioToast";

const ADMIN_SECRET_SESSION_KEY = "lexicon-admin-secret";

interface Props {
  initialStatus: GrammarDbStatus;
  adminProtected: boolean;
}

export function GrammarSyncStudio({ initialStatus, adminProtected }: Props) {
  const [adminSecret, setAdminSecret] = useState("");
  const [secretInput, setSecretInput] = useState("");
  const [secretUnlocked, setSecretUnlocked] = useState(!adminProtected);

  const [status, setStatus] = useState<GrammarDbStatus>(initialStatus);
  const [refreshing, setRefreshing] = useState(false);
  const [syncingMode, setSyncingMode] = useState<GrammarSyncMode | null>(null);
  const [confirmOverwrite, setConfirmOverwrite] = useState(false);
  const [lastSync, setLastSync] = useState<GrammarSyncResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(initialStatus.error ?? null);
  const [expandedStages, setExpandedStages] = useState<Record<string, boolean>>({
    "stage-1": true,
  });

  // Live DB Lesson JSON Editor Drawer state
  const [editingKey, setEditingKey] = useState<{ stage: string; slug: string } | null>(null);
  const [loadingLesson, setLoadingLesson] = useState(false);
  const [savingLesson, setSavingLesson] = useState(false);
  const [editTitleEn, setEditTitleEn] = useState("");
  const [editTitleBn, setEditTitleBn] = useState("");
  const [editSubEn, setEditSubEn] = useState("");
  const [editSubBn, setEditSubBn] = useState("");
  const [editCefr, setEditCefr] = useState("");
  const [editSectionsJson, setEditSectionsJson] = useState("[]");
  const [editDrillJson, setEditDrillJson] = useState("[]");
  const [editorError, setEditorError] = useState<string | null>(null);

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
    setErrorMsg("Invalid admin passcode. Please try again.");
  }, []);

  const fetchStatus = useCallback(async () => {
    if (!secretUnlocked) return;
    setRefreshing(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/admin/grammar/status", {
        headers: adminHeaders(),
        cache: "no-store",
      });
      const json = await res.json();
      if (res.status === 401) {
        handleUnauthorized();
        return;
      }
      if (!json.ok || !json.status) {
        setErrorMsg(json.error || "Failed to load database status.");
        return;
      }
      setStatus(json.status as GrammarDbStatus);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Network error.");
    } finally {
      setRefreshing(false);
    }
  }, [secretUnlocked, adminHeaders, handleUnauthorized]);

  const runSync = async (mode: GrammarSyncMode) => {
    if (mode === "overwrite" && !confirmOverwrite) {
      setConfirmOverwrite(true);
      return;
    }
    setConfirmOverwrite(false);
    setSyncingMode(mode);
    setErrorMsg(null);
    setLastSync(null);

    try {
      const res = await fetch("/api/admin/grammar/sync", {
        method: "POST",
        headers: adminHeaders(),
        body: JSON.stringify({ mode }),
      });
      const json = (await res.json()) as GrammarSyncResult;
      if (res.status === 401) {
        handleUnauthorized();
        return;
      }
      if (!json.ok) {
        setErrorMsg(json.error || "Sync failed.");
        showToast(json.error || "Sync failed", "warn");
        return;
      }
      setLastSync(json);
      showToast(
        `Synced: +${json.lessonsInserted} inserted, ${json.lessonsUpdated} updated`,
        "success"
      );
      window.dispatchEvent(new Event(GRAMMAR_META_REFRESH_EVENT));
      await fetchStatus();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Sync failed.";
      setErrorMsg(msg);
      showToast(msg, "warn");
    } finally {
      setSyncingMode(null);
    }
  };

  const openLessonEditor = async (stage: string, slug: string) => {
    setEditingKey({ stage, slug });
    setLoadingLesson(true);
    setEditorError(null);
    try {
      const res = await fetch(`/api/admin/grammar/lessons/${stage}/${slug}`, {
        headers: adminHeaders(),
        cache: "no-store",
      });
      const json = await res.json();
      if (res.status === 401) {
        setEditingKey(null);
        handleUnauthorized();
        return;
      }
      if (!json.ok || !json.lesson) {
        setEditorError(json.error || "Could not load chapter.");
        return;
      }
      const l = json.lesson as LessonContent;
      setEditTitleEn(l.title.en);
      setEditTitleBn(l.title.bn);
      setEditSubEn(l.subtitle.en);
      setEditSubBn(l.subtitle.bn);
      setEditCefr(l.cefr);
      setEditSectionsJson(JSON.stringify(l.sections ?? [], null, 2));
      setEditDrillJson(JSON.stringify(l.drill ?? [], null, 2));
    } catch (err) {
      setEditorError(err instanceof Error ? err.message : "Network error.");
    } finally {
      setLoadingLesson(false);
    }
  };

  const saveLessonEdits = async () => {
    if (!editingKey) return;
    setEditorError(null);
    let sections: unknown;
    let drill: unknown;
    try {
      sections = JSON.parse(editSectionsJson);
      if (!Array.isArray(sections)) throw new Error("Sections must be a JSON array.");
    } catch (err) {
      setEditorError(
        `Invalid Sections JSON: ${err instanceof Error ? err.message : "parse error"}`
      );
      return;
    }
    try {
      drill = JSON.parse(editDrillJson);
      if (!Array.isArray(drill)) throw new Error("Drill must be a JSON array.");
    } catch (err) {
      setEditorError(
        `Invalid Drill JSON: ${err instanceof Error ? err.message : "parse error"}`
      );
      return;
    }

    setSavingLesson(true);
    try {
      const res = await fetch(
        `/api/admin/grammar/lessons/${editingKey.stage}/${editingKey.slug}`,
        {
          method: "PUT",
          headers: adminHeaders(),
          body: JSON.stringify({
            cefr: editCefr,
            title: { en: editTitleEn, bn: editTitleBn },
            subtitle: { en: editSubEn, bn: editSubBn },
            sections,
            drill,
          }),
        }
      );
      const json = await res.json();
      if (res.status === 401) {
        setEditingKey(null);
        handleUnauthorized();
        return;
      }
      if (!json.ok) {
        setEditorError(json.error || "Failed to save chapter.");
        return;
      }
      showToast("Chapter saved to MongoDB", "success");
      window.dispatchEvent(new Event(GRAMMAR_META_REFRESH_EVENT));
      setEditingKey(null);
      await fetchStatus();
    } catch (err) {
      setEditorError(err instanceof Error ? err.message : "Network error.");
    } finally {
      setSavingLesson(false);
    }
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
            to manage the MongoDB grammar database.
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
              Unlock Grammar Studio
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
              <Database className="h-3.5 w-3.5" />
              <span>Admin Grammar Database · Auto-Seed + Live MongoDB</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-4xl">
              Grammar Curriculum Database Studio
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-ink-body">
              All 7 stages and 60 bilingual chapters auto-upload into MongoDB on
              first access without overwriting your edits. Every page—lessons,
              mock tests, mistake notebook, cheat sheet, PDF book, and{" "}
              <kbd className="rounded border border-line bg-surface-inset px-1.5 py-0.5 font-mono text-[11px]">
                ⌘K
              </kbd>{" "}
              search—fetches live from MongoDB with automatic local fallback.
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
              href="/admin/writing"
              className="studio-btn-secondary inline-flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold transition"
            >
              <PenTool className="h-3.5 w-3.5" />
              <span>Writing DB</span>
            </Link>
            <Link
              href="/admin/activities"
              className="studio-btn-secondary inline-flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold transition"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Activity Uploader</span>
            </Link>
            <button
              type="button"
              onClick={() => void fetchStatus()}
              disabled={refreshing}
              className="studio-btn-secondary inline-flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold transition disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
              />
              <span>Refresh</span>
            </button>
          </div>
        </div>

        {/* Status Metrics */}
        <div className="mt-6 grid grid-cols-2 gap-3 border-t border-line pt-5 sm:grid-cols-4">
          <div className="rounded-2xl border border-line bg-surface-inset p-3.5">
            <span className="text-[11px] font-medium text-ink-muted">
              Connection
            </span>
            <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-ink">
              <span
                className={`h-2 w-2 rounded-full ${
                  status.connected ? "bg-emerald-500" : "bg-amber-500"
                }`}
              />
              {status.connected ? "MongoDB Live" : "Local Fallback"}
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-surface-inset p-3.5">
            <span className="text-[11px] font-medium text-ink-muted">
              Chapters in DB
            </span>
            <p className="mt-1 font-mono text-xl font-bold tabular-nums text-ink">
              {status.dbLessons}
              <span className="text-xs font-normal text-ink-muted">
                /{status.localLessons}
              </span>
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-surface-inset p-3.5">
            <span className="text-[11px] font-medium text-ink-muted">
              Missing in DB
            </span>
            <p
              className={`mt-1 font-mono text-xl font-bold tabular-nums ${
                status.missingKeys.length > 0
                  ? "text-amber-700 dark:text-amber-300"
                  : "text-emerald-700 dark:text-emerald-300"
              }`}
            >
              {status.missingKeys.length}
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-surface-inset p-3.5">
            <span className="text-[11px] font-medium text-ink-muted">
              Modified vs Local
            </span>
            <p className="mt-1 font-mono text-xl font-bold tabular-nums text-ink">
              {status.modifiedKeys.length}
            </p>
          </div>
        </div>
      </header>

      {/* Error / Sync Result Notices */}
      {errorMsg && (
        <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-rose-500/40 bg-rose-500/10 p-4 text-xs text-rose-900 dark:text-rose-200">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {lastSync && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-xs text-emerald-900 dark:text-emerald-200">
          <span className="inline-flex items-center gap-2 font-semibold">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            Sync ({lastSync.mode}) complete — Inserted:{" "}
            {lastSync.lessonsInserted} · Updated: {lastSync.lessonsUpdated} ·
            Unchanged: {lastSync.lessonsUnchanged} · Total in DB:{" "}
            {lastSync.totalLessonsInDb}
          </span>
          <button
            type="button"
            onClick={() => setLastSync(null)}
            className="rounded p-1 hover:bg-emerald-500/15"
            aria-label="Dismiss sync notice"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Sync Controls */}
      <section className="studio-bento mt-6 rounded-3xl p-5 sm:p-6">
        <h2 className="flex items-center gap-2 text-sm font-bold text-ink">
          <UploadCloud className="h-4 w-4 text-ink-muted" />
          <span>Upload &amp; Sync Controls</span>
        </h2>
        <p className="mt-1 text-xs text-ink-muted">
          Choose how local TypeScript curriculum files should sync into MongoDB
          collections (<code className="font-mono">grammarstages</code> &amp;{" "}
          <code className="font-mono">grammarlessons</code>).
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={!status.connected || syncingMode !== null}
            onClick={() => void runSync("missing")}
            className="studio-btn-primary inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs font-semibold transition disabled:opacity-45"
          >
            {syncingMode === "missing" ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <UploadCloud className="h-3.5 w-3.5" />
            )}
            <span>Seed Missing Only ({status.missingKeys.length})</span>
          </button>

          <button
            type="button"
            disabled={!status.connected || syncingMode !== null}
            onClick={() => void runSync("changed")}
            className="studio-btn-secondary inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs font-semibold transition disabled:opacity-45"
          >
            {syncingMode === "changed" ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <RefreshCw className="h-3.5 w-3.5" />
            )}
            <span>Sync Changed Files ({status.modifiedKeys.length})</span>
          </button>

          <button
            type="button"
            disabled={!status.connected || syncingMode !== null}
            onClick={() => void runSync("overwrite")}
            className={`inline-flex h-10 items-center gap-2 rounded-xl border px-4 text-xs font-semibold transition disabled:opacity-45 ${
              confirmOverwrite
                ? "border-rose-500/60 bg-rose-500/15 text-rose-700 dark:text-rose-200"
                : "border-line bg-surface-inset text-ink-muted hover:border-rose-500/40 hover:text-rose-600 dark:hover:text-rose-400"
            }`}
          >
            {syncingMode === "overwrite" ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <AlertTriangle className="h-3.5 w-3.5" />
            )}
            <span>
              {confirmOverwrite
                ? "Click Again to Overwrite All 60 Chapters"
                : "Force Overwrite All from Local"}
            </span>
          </button>

          {confirmOverwrite && (
            <button
              type="button"
              onClick={() => setConfirmOverwrite(false)}
              className="text-xs font-medium text-ink-muted hover:text-ink"
            >
              Cancel
            </button>
          )}
        </div>
      </section>

      {/* Per-Stage Database Breakdown */}
      <section className="mt-6 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-sm font-bold text-ink">
            <Layers className="h-4 w-4 text-ink-muted" />
            <span>Stage-by-Stage Status ({status.stageBreakdown.length})</span>
          </h2>
          {status.lastUpdatedAt && (
            <span className="font-mono text-[11px] text-ink-muted">
              Last updated:{" "}
              {new Date(status.lastUpdatedAt).toLocaleString("en-IN", {
                dateStyle: "medium",
                timeStyle: "short",
              })}
            </span>
          )}
        </div>

        <div className="space-y-3">
          {status.stageBreakdown.map((st) => {
            const isOpen = Boolean(expandedStages[st.slug]);
            const stageOk =
              st.missingLessons.length === 0 && st.modifiedLessons.length === 0;

            return (
              <div
                key={st.slug}
                className="studio-bento overflow-hidden rounded-2xl"
              >
                <button
                  type="button"
                  onClick={() =>
                    setExpandedStages((prev) => ({
                      ...prev,
                      [st.slug]: !prev[st.slug],
                    }))
                  }
                  className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition hover:bg-tint-hover"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md border border-line-strong bg-surface-inset px-2 py-0.5 font-mono text-[11px] font-bold text-ink">
                        STAGE {st.number}
                      </span>
                      <span className="font-semibold text-ink">
                        {st.title.en}
                      </span>
                      <span className="font-mono text-[11px] text-ink-muted">
                        {st.levelLabel}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-ink-muted">
                      {st.dbCount}/{st.localCount} chapters · {st.sectionCount}{" "}
                      sections · {st.drillCount} drill questions
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2.5">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-bold ${
                        st.missingLessons.length > 0
                          ? "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300"
                          : stageOk
                            ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                            : "border-line-strong bg-surface-inset text-ink"
                      }`}
                    >
                      {st.missingLessons.length > 0
                        ? `${st.missingLessons.length} missing`
                        : st.modifiedLessons.length > 0
                          ? `${st.modifiedLessons.length} modified`
                          : "Synced"}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-ink-muted transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </button>

                {isOpen && (
                  <div className="divide-y divide-line border-t border-line bg-surface-inset/40">
                    {st.lessons.map((l) => (
                      <div
                        key={l.key}
                        className="flex flex-wrap items-center justify-between gap-2 px-5 py-2.5 text-xs"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span className="font-mono font-bold text-ink-muted">
                            {l.number}
                          </span>
                          <span className="truncate font-medium text-ink">
                            {l.title.en}
                          </span>
                          <span className="hidden rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[10px] text-ink-muted sm:inline">
                            {l.cefr}
                          </span>
                          {!l.seededFromLocal && (
                            <span className="rounded border border-line-strong bg-accent-soft px-1.5 py-0.5 font-mono text-[10px] font-semibold text-ink">
                              DB Edited
                            </span>
                          )}
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <span className="font-mono text-[10.5px] text-ink-muted">
                            {l.sectionCount}s · {l.drillCount}q
                          </span>
                          <span
                            className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
                              l.status === "missing"
                                ? "bg-amber-500/12 text-amber-700 dark:text-amber-300"
                                : l.status === "modified"
                                  ? "bg-surface-subtle text-ink"
                                  : "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                            }`}
                          >
                            {l.status}
                          </span>
                          {status.connected && l.status !== "missing" && (
                            <button
                              type="button"
                              onClick={() => void openLessonEditor(st.slug, l.slug)}
                              className="inline-flex h-7 items-center gap-1 rounded-lg border border-line bg-surface px-2 text-[11px] font-medium text-ink-body transition hover:border-line-strong hover:text-ink"
                            >
                              <FileCode2 className="h-3 w-3" />
                              Edit
                            </button>
                          )}
                          <Link
                            href={`/lessons/${st.slug}/${l.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${l.title.en}`}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-line bg-surface text-ink-muted transition hover:border-line-strong hover:text-ink"
                          >
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Slide-Over Live MongoDB Chapter Editor */}
      <AnimatePresence>
        {editingKey && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Edit grammar chapter in MongoDB"
            onClick={() => setEditingKey(null)}
            className="fixed inset-0 z-[120] flex justify-end bg-black/70 backdrop-blur-xs"
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-2xl flex-col border-l border-line-strong bg-surface-elevated shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-line px-5 py-4">
                <div className="min-w-0">
                  <h2 className="truncate text-sm font-bold text-ink">
                    Edit Chapter in MongoDB
                  </h2>
                  <p className="font-mono text-[11px] text-ink-muted">
                    {editingKey.stage}/{editingKey.slug}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingKey(null)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface-inset text-ink-muted hover:text-ink"
                  aria-label="Close editor"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 space-y-4 overflow-y-auto p-5 text-xs">
                {loadingLesson ? (
                  <div className="flex items-center justify-center gap-2 py-20 text-ink-muted">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Loading chapter from MongoDB...
                  </div>
                ) : (
                  <>
                    {editorError && (
                      <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-rose-800 dark:text-rose-200">
                        {editorError}
                      </div>
                    )}

                    <div className="grid gap-3 sm:grid-cols-3">
                      <div className="sm:col-span-2">
                        <label className="mb-1 block font-semibold text-ink-muted">
                          Title (English)
                        </label>
                        <input
                          value={editTitleEn}
                          onChange={(e) => setEditTitleEn(e.target.value)}
                          className="w-full rounded-xl border border-line bg-surface-inset px-3 py-2 text-ink outline-none focus:border-line-strong"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block font-semibold text-ink-muted">
                          CEFR Level
                        </label>
                        <input
                          value={editCefr}
                          onChange={(e) => setEditCefr(e.target.value)}
                          className="w-full rounded-xl border border-line bg-surface-inset px-3 py-2 font-mono text-ink outline-none focus:border-line-strong"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block font-semibold text-ink-muted">
                        Title (বাংলা)
                      </label>
                      <input
                        value={editTitleBn}
                        onChange={(e) => setEditTitleBn(e.target.value)}
                        className="w-full rounded-xl border border-line bg-surface-inset px-3 py-2 text-ink outline-none focus:border-line-strong"
                      />
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block font-semibold text-ink-muted">
                          Subtitle (English)
                        </label>
                        <textarea
                          rows={2}
                          value={editSubEn}
                          onChange={(e) => setEditSubEn(e.target.value)}
                          className="w-full rounded-xl border border-line bg-surface-inset px-3 py-2 text-ink outline-none focus:border-line-strong"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block font-semibold text-ink-muted">
                          Subtitle (বাংলা)
                        </label>
                        <textarea
                          rows={2}
                          value={editSubBn}
                          onChange={(e) => setEditSubBn(e.target.value)}
                          className="w-full rounded-xl border border-line bg-surface-inset px-3 py-2 text-ink outline-none focus:border-line-strong"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block font-semibold text-ink-muted">
                        Sections (JSON Array)
                      </label>
                      <textarea
                        rows={12}
                        value={editSectionsJson}
                        onChange={(e) => setEditSectionsJson(e.target.value)}
                        spellCheck={false}
                        className="w-full rounded-xl border border-line bg-surface-inset p-3 font-mono text-[11px] leading-relaxed text-ink outline-none focus:border-line-strong"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block font-semibold text-ink-muted">
                        Practice Drill Questions (JSON Array)
                      </label>
                      <textarea
                        rows={8}
                        value={editDrillJson}
                        onChange={(e) => setEditDrillJson(e.target.value)}
                        spellCheck={false}
                        className="w-full rounded-xl border border-line bg-surface-inset p-3 font-mono text-[11px] leading-relaxed text-ink outline-none focus:border-line-strong"
                      />
                    </div>
                  </>
                )}
              </div>

              <div className="flex items-center justify-end gap-2 border-t border-line px-5 py-3.5">
                <button
                  type="button"
                  onClick={() => setEditingKey(null)}
                  className="studio-btn-secondary h-9 rounded-xl px-4 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={savingLesson || loadingLesson}
                  onClick={() => void saveLessonEdits()}
                  className="studio-btn-primary inline-flex h-9 items-center gap-1.5 rounded-xl px-4 text-xs font-semibold disabled:opacity-50"
                >
                  {savingLesson ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Save className="h-3.5 w-3.5" />
                  )}
                  Save to MongoDB
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
