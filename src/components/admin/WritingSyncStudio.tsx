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
import type {
  WritingDbStatus,
  WritingSyncMode,
  WritingSyncResult,
} from "@/lib/writing-types";
import type { WritingGuide } from "@/writing/types";
import { showToast } from "@/components/StudioToast";

const ADMIN_SECRET_SESSION_KEY = "lexicon-admin-secret";

type EditorTab = "overview" | "structure" | "phrases" | "models" | "practice";

interface Props {
  initialStatus: WritingDbStatus;
  adminProtected: boolean;
}

export function WritingSyncStudio({ initialStatus, adminProtected }: Props) {
  const [adminSecret, setAdminSecret] = useState("");
  const [secretInput, setSecretInput] = useState("");
  const [secretUnlocked, setSecretUnlocked] = useState(!adminProtected);

  const [status, setStatus] = useState<WritingDbStatus>(initialStatus);
  const [refreshing, setRefreshing] = useState(false);
  const [syncingMode, setSyncingMode] = useState<WritingSyncMode | null>(null);
  const [confirmOverwrite, setConfirmOverwrite] = useState(false);
  const [lastSync, setLastSync] = useState<WritingSyncResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(
    initialStatus.error ?? null
  );
  const [expandedCats, setExpandedCats] = useState<Record<string, boolean>>({
    academic: true,
  });

  // Live DB Writing Guide Editor Drawer state
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [editorTab, setEditorTab] = useState<EditorTab>("overview");
  const [loadingGuide, setLoadingGuide] = useState(false);
  const [savingGuide, setSavingGuide] = useState(false);
  const [editorError, setEditorError] = useState<string | null>(null);

  const [editTitleEn, setEditTitleEn] = useState("");
  const [editTitleBn, setEditTitleBn] = useState("");
  const [editSubEn, setEditSubEn] = useState("");
  const [editSubBn, setEditSubBn] = useState("");
  const [editOverEn, setEditOverEn] = useState("");
  const [editOverBn, setEditOverBn] = useState("");
  const [editCefr, setEditCefr] = useState("");
  const [editWordLabel, setEditWordLabel] = useState("");
  const [editMinWords, setEditMinWords] = useState(120);
  const [editMaxWords, setEditMaxWords] = useState(200);
  const [editToneEn, setEditToneEn] = useState("");
  const [editToneBn, setEditToneBn] = useState("");
  const [editExamTags, setEditExamTags] = useState("");

  const [editBlueprintJson, setEditBlueprintJson] = useState("[]");
  const [editProcedureJson, setEditProcedureJson] = useState("[]");
  const [editPhraseBankJson, setEditPhraseBankJson] = useState("[]");
  const [editRubricJson, setEditRubricJson] = useState("[]");
  const [editModelsJson, setEditModelsJson] = useState("[]");
  const [editDosJson, setEditDosJson] = useState("[]");
  const [editDontsJson, setEditDontsJson] = useState("[]");
  const [editChecklistJson, setEditChecklistJson] = useState("[]");
  const [editPromptsJson, setEditPromptsJson] = useState("[]");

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
      const res = await fetch("/api/admin/writing/status", {
        headers: adminHeaders(),
        cache: "no-store",
      });
      const json = await res.json();
      if (res.status === 401) {
        handleUnauthorized();
        return;
      }
      if (!json.ok || !json.status) {
        setErrorMsg(json.error || "Failed to load writing database status.");
        return;
      }
      setStatus(json.status as WritingDbStatus);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Network error.");
    } finally {
      setRefreshing(false);
    }
  }, [secretUnlocked, adminHeaders, handleUnauthorized]);

  const runSync = async (mode: WritingSyncMode) => {
    if (mode === "overwrite" && !confirmOverwrite) {
      setConfirmOverwrite(true);
      return;
    }
    setConfirmOverwrite(false);
    setSyncingMode(mode);
    setErrorMsg(null);
    setLastSync(null);

    try {
      const res = await fetch("/api/admin/writing/sync", {
        method: "POST",
        headers: adminHeaders(),
        body: JSON.stringify({ mode }),
      });
      const json = (await res.json()) as WritingSyncResult;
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
        `Synced writings: +${json.guidesInserted} inserted, ${json.guidesUpdated} updated`,
        "success"
      );
      await fetchStatus();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Sync failed.";
      setErrorMsg(msg);
      showToast(msg, "warn");
    } finally {
      setSyncingMode(null);
    }
  };

  const openGuideEditor = async (slug: string) => {
    setEditingSlug(slug);
    setEditorTab("overview");
    setLoadingGuide(true);
    setEditorError(null);
    try {
      const res = await fetch(`/api/admin/writing/${slug}`, {
        headers: adminHeaders(),
        cache: "no-store",
      });
      const json = await res.json();
      if (res.status === 401) {
        setEditingSlug(null);
        handleUnauthorized();
        return;
      }
      if (!json.ok || !json.guide) {
        setEditorError(json.error || "Could not load writing guide.");
        return;
      }
      const g = json.guide as WritingGuide;
      setEditTitleEn(g.title.en);
      setEditTitleBn(g.title.bn);
      setEditSubEn(g.subtitle.en);
      setEditSubBn(g.subtitle.bn);
      setEditOverEn(g.overview.en);
      setEditOverBn(g.overview.bn);
      setEditCefr(g.cefr);
      setEditWordLabel(g.wordLimitLabel);
      setEditMinWords(g.targetMinWords);
      setEditMaxWords(g.targetMaxWords);
      setEditToneEn(g.tone.en);
      setEditToneBn(g.tone.bn);
      setEditExamTags((g.examTags ?? []).join(", "));

      setEditBlueprintJson(JSON.stringify(g.blueprint ?? [], null, 2));
      setEditProcedureJson(JSON.stringify(g.procedure ?? [], null, 2));
      setEditPhraseBankJson(JSON.stringify(g.phraseBank ?? [], null, 2));
      setEditRubricJson(JSON.stringify(g.rubric ?? [], null, 2));
      setEditModelsJson(JSON.stringify(g.models ?? [], null, 2));
      setEditDosJson(JSON.stringify(g.dos ?? [], null, 2));
      setEditDontsJson(JSON.stringify(g.donts ?? [], null, 2));
      setEditChecklistJson(JSON.stringify(g.checklist ?? [], null, 2));
      setEditPromptsJson(JSON.stringify(g.practicePrompts ?? [], null, 2));
    } catch (err) {
      setEditorError(err instanceof Error ? err.message : "Network error.");
    } finally {
      setLoadingGuide(false);
    }
  };

  const parseArrayField = (label: string, raw: string): unknown[] => {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      throw new Error(`${label} must be a JSON array.`);
    }
    return parsed;
  };

  const saveGuideEdits = async () => {
    if (!editingSlug) return;
    setEditorError(null);

    let blueprint: unknown[];
    let procedure: unknown[];
    let phraseBank: unknown[];
    let rubric: unknown[];
    let models: unknown[];
    let dos: unknown[];
    let donts: unknown[];
    let checklist: unknown[];
    let practicePrompts: unknown[];

    try {
      blueprint = parseArrayField("Blueprint", editBlueprintJson);
      procedure = parseArrayField("Procedure", editProcedureJson);
      phraseBank = parseArrayField("Phrase Bank", editPhraseBankJson);
      rubric = parseArrayField("Rubric", editRubricJson);
      models = parseArrayField("Models", editModelsJson);
      dos = parseArrayField("Do's", editDosJson);
      donts = parseArrayField("Don'ts", editDontsJson);
      checklist = parseArrayField("Checklist", editChecklistJson);
      practicePrompts = parseArrayField("Practice Prompts", editPromptsJson);
    } catch (err) {
      setEditorError(
        `Invalid JSON: ${err instanceof Error ? err.message : "parse error"}`
      );
      return;
    }

    const examTags = editExamTags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    setSavingGuide(true);
    try {
      const res = await fetch(`/api/admin/writing/${editingSlug}`, {
        method: "PUT",
        headers: adminHeaders(),
        body: JSON.stringify({
          title: { en: editTitleEn, bn: editTitleBn },
          subtitle: { en: editSubEn, bn: editSubBn },
          overview: { en: editOverEn, bn: editOverBn },
          cefr: editCefr,
          wordLimitLabel: editWordLabel,
          targetMinWords: Number(editMinWords) || 120,
          targetMaxWords: Number(editMaxWords) || 200,
          tone: { en: editToneEn, bn: editToneBn },
          examTags,
          blueprint,
          procedure,
          phraseBank,
          rubric,
          models,
          dos,
          donts,
          checklist,
          practicePrompts,
        }),
      });
      const json = await res.json();
      if (res.status === 401) {
        setEditingSlug(null);
        handleUnauthorized();
        return;
      }
      if (!json.ok) {
        setEditorError(json.error || "Failed to save writing guide.");
        return;
      }
      showToast("Writing guide saved to MongoDB", "success");
      setEditingSlug(null);
      await fetchStatus();
    } catch (err) {
      setEditorError(err instanceof Error ? err.message : "Network error.");
    } finally {
      setSavingGuide(false);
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
            to manage the MongoDB Writing Studio database.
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
              Unlock Writing DB Studio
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
              <PenTool className="h-3.5 w-3.5" />
              <span>Admin Writing Database · Auto-Seed + Live MongoDB</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-4xl">
              Writing Skills Database Studio
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-ink-body">
              All {status.localCategories} writing categories,{" "}
              {status.localGuides} format guides, and {status.localModels} full
              model pieces auto-upload into MongoDB (
              <code className="font-mono text-ink">writingcategories</code> &amp;{" "}
              <code className="font-mono text-ink">writingguides</code>) on first
              access without overwriting your DB edits. Standalone textbook
              writings remain untouched in their existing collection.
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
              href="/admin/grammar"
              className="studio-btn-secondary inline-flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold transition"
            >
              <Database className="h-3.5 w-3.5" />
              <span>Grammar DB</span>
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
              Guides in DB
            </span>
            <p className="mt-1 font-mono text-xl font-bold tabular-nums text-ink">
              {status.dbGuides}
              <span className="text-xs font-normal text-ink-muted">
                /{status.localGuides}
              </span>
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-surface-inset p-3.5">
            <span className="text-[11px] font-medium text-ink-muted">
              Full Models in DB
            </span>
            <p className="mt-1 font-mono text-xl font-bold tabular-nums text-ink">
              {status.dbModels}
              <span className="text-xs font-normal text-ink-muted">
                /{status.localModels}
              </span>
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-surface-inset p-3.5">
            <span className="text-[11px] font-medium text-ink-muted">
              Missing / Modified
            </span>
            <p
              className={`mt-1 font-mono text-xl font-bold tabular-nums ${
                status.missingSlugs.length > 0
                  ? "text-amber-700 dark:text-amber-300"
                  : status.modifiedSlugs.length > 0
                    ? "text-ink"
                    : "text-emerald-700 dark:text-emerald-300"
              }`}
            >
              {status.missingSlugs.length}
              <span className="mx-1 text-xs font-normal text-ink-muted">/</span>
              {status.modifiedSlugs.length}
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
            {lastSync.guidesInserted} · Updated: {lastSync.guidesUpdated} ·
            Unchanged: {lastSync.guidesUnchanged} · Total in DB:{" "}
            {lastSync.totalGuidesInDb} guides ({lastSync.totalModelsInDb} models)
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
          Safely upload missing writing guides, update only changed files via
          SHA-256 content hashes, or force-reset all 16 guides from local{" "}
          <code className="font-mono">writing/</code> modules.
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
            <span>Seed Missing Only ({status.missingSlugs.length})</span>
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
            <span>Sync Changed Files ({status.modifiedSlugs.length})</span>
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
                ? `Click Again to Overwrite All ${status.localGuides} Guides`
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

      {/* Per-Category Breakdown */}
      <section className="mt-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-sm font-bold text-ink">
            <Layers className="h-4 w-4 text-ink-muted" />
            <span>
              Category-by-Category Status ({status.categoryBreakdown.length})
            </span>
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
          {status.categoryBreakdown.map((cat) => {
            const isOpen = Boolean(expandedCats[cat.id]);
            const catOk =
              cat.missingSlugs.length === 0 && cat.modifiedSlugs.length === 0;

            return (
              <div
                key={cat.id}
                className="studio-bento overflow-hidden rounded-2xl"
              >
                <button
                  type="button"
                  onClick={() =>
                    setExpandedCats((prev) => ({
                      ...prev,
                      [cat.id]: !prev[cat.id],
                    }))
                  }
                  className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition hover:bg-tint-hover"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md border border-line-strong bg-surface-inset px-2 py-0.5 font-mono text-[11px] font-bold text-ink">
                        PART {cat.number}
                      </span>
                      <span className="font-semibold text-ink">
                        {cat.title.en}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-ink-muted">
                      {cat.dbCount}/{cat.localCount} guides · {cat.modelCount}{" "}
                      models · {cat.procedureCount} steps · {cat.promptCount}{" "}
                      prompts
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2.5">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-bold ${
                        cat.missingSlugs.length > 0
                          ? "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300"
                          : catOk
                            ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                            : "border-line-strong bg-surface-inset text-ink"
                      }`}
                    >
                      {cat.missingSlugs.length > 0
                        ? `${cat.missingSlugs.length} missing`
                        : cat.modifiedSlugs.length > 0
                          ? `${cat.modifiedSlugs.length} modified`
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
                    {cat.guides.map((g) => (
                      <div
                        key={g.slug}
                        className="flex flex-wrap items-center justify-between gap-2 px-5 py-2.5 text-xs"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span className="font-mono font-bold text-ink-muted">
                            W{g.number}
                          </span>
                          <span className="truncate font-medium text-ink">
                            {g.title.en}
                          </span>
                          <span className="hidden rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[10px] text-ink-muted sm:inline">
                            {g.cefr}
                          </span>
                          {!g.seededFromLocal && (
                            <span className="rounded border border-line-strong bg-accent-soft px-1.5 py-0.5 font-mono text-[10px] font-semibold text-ink">
                              DB Edited
                            </span>
                          )}
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <span className="font-mono text-[10.5px] text-ink-muted">
                            {g.modelCount}m · {g.procedureCount}s · {g.promptCount}p
                          </span>
                          <span
                            className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
                              g.status === "missing"
                                ? "bg-amber-500/12 text-amber-700 dark:text-amber-300"
                                : g.status === "modified"
                                  ? "bg-surface-subtle text-ink"
                                  : "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                            }`}
                          >
                            {g.status}
                          </span>
                          {status.connected && g.status !== "missing" && (
                            <button
                              type="button"
                              onClick={() => void openGuideEditor(g.slug)}
                              className="inline-flex h-7 items-center gap-1 rounded-lg border border-line bg-surface px-2 text-[11px] font-medium text-ink-body transition hover:border-line-strong hover:text-ink"
                            >
                              <FileCode2 className="h-3 w-3" />
                              Edit
                            </button>
                          )}
                          <Link
                            href={`/writing/${g.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${g.title.en}`}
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

      {/* Slide-Over Tabbed Live MongoDB Writing Guide Editor */}
      <AnimatePresence>
        {editingSlug && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Edit writing guide in MongoDB"
            onClick={() => setEditingSlug(null)}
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
                    Edit Writing Guide in MongoDB
                  </h2>
                  <p className="font-mono text-[11px] text-ink-muted">
                    /writing/{editingSlug}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingSlug(null)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface-inset text-ink-muted hover:text-ink"
                  aria-label="Close editor"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Editor Section Tabs */}
              <div className="no-scrollbar flex gap-1 overflow-x-auto border-b border-line bg-surface-inset/60 px-4 py-2">
                {(
                  [
                    { key: "overview", label: "Overview" },
                    { key: "structure", label: "Blueprint & Steps" },
                    { key: "phrases", label: "Phrases & Rubric" },
                    { key: "models", label: "Models" },
                    { key: "practice", label: "Rules & Prompts" },
                  ] as const
                ).map((t) => {
                  const active = editorTab === t.key;
                  return (
                    <button
                      key={t.key}
                      type="button"
                      onClick={() => setEditorTab(t.key)}
                      className={`shrink-0 rounded-lg px-3 py-1.5 text-[11px] font-semibold transition ${
                        active
                          ? "studio-btn-primary"
                          : "text-ink-muted hover:bg-tint-hover hover:text-ink"
                      }`}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex-1 space-y-4 overflow-y-auto p-5 text-xs">
                {loadingGuide ? (
                  <div className="flex items-center justify-center gap-2 py-20 text-ink-muted">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Loading writing guide from MongoDB...
                  </div>
                ) : (
                  <>
                    {editorError && (
                      <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-rose-800 dark:text-rose-200">
                        {editorError}
                      </div>
                    )}

                    {editorTab === "overview" && (
                      <div className="space-y-3.5">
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

                        <div className="grid gap-3 sm:grid-cols-2">
                          <div>
                            <label className="mb-1 block font-semibold text-ink-muted">
                              Overview (English)
                            </label>
                            <textarea
                              rows={3}
                              value={editOverEn}
                              onChange={(e) => setEditOverEn(e.target.value)}
                              className="w-full rounded-xl border border-line bg-surface-inset px-3 py-2 text-ink outline-none focus:border-line-strong"
                            />
                          </div>
                          <div>
                            <label className="mb-1 block font-semibold text-ink-muted">
                              Overview (বাংলা)
                            </label>
                            <textarea
                              rows={3}
                              value={editOverBn}
                              onChange={(e) => setEditOverBn(e.target.value)}
                              className="w-full rounded-xl border border-line bg-surface-inset px-3 py-2 text-ink outline-none focus:border-line-strong"
                            />
                          </div>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-3">
                          <div>
                            <label className="mb-1 block font-semibold text-ink-muted">
                              Word Limit Label
                            </label>
                            <input
                              value={editWordLabel}
                              onChange={(e) => setEditWordLabel(e.target.value)}
                              className="w-full rounded-xl border border-line bg-surface-inset px-3 py-2 text-ink outline-none focus:border-line-strong"
                            />
                          </div>
                          <div>
                            <label className="mb-1 block font-semibold text-ink-muted">
                              Min Words
                            </label>
                            <input
                              type="number"
                              value={editMinWords}
                              onChange={(e) => setEditMinWords(Number(e.target.value))}
                              className="w-full rounded-xl border border-line bg-surface-inset px-3 py-2 font-mono text-ink outline-none focus:border-line-strong"
                            />
                          </div>
                          <div>
                            <label className="mb-1 block font-semibold text-ink-muted">
                              Max Words
                            </label>
                            <input
                              type="number"
                              value={editMaxWords}
                              onChange={(e) => setEditMaxWords(Number(e.target.value))}
                              className="w-full rounded-xl border border-line bg-surface-inset px-3 py-2 font-mono text-ink outline-none focus:border-line-strong"
                            />
                          </div>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">
                          <div>
                            <label className="mb-1 block font-semibold text-ink-muted">
                              Tone (English)
                            </label>
                            <input
                              value={editToneEn}
                              onChange={(e) => setEditToneEn(e.target.value)}
                              className="w-full rounded-xl border border-line bg-surface-inset px-3 py-2 text-ink outline-none focus:border-line-strong"
                            />
                          </div>
                          <div>
                            <label className="mb-1 block font-semibold text-ink-muted">
                              Tone (বাংলা)
                            </label>
                            <input
                              value={editToneBn}
                              onChange={(e) => setEditToneBn(e.target.value)}
                              className="w-full rounded-xl border border-line bg-surface-inset px-3 py-2 text-ink outline-none focus:border-line-strong"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="mb-1 block font-semibold text-ink-muted">
                            Exam Tags (comma-separated)
                          </label>
                          <input
                            value={editExamTags}
                            onChange={(e) => setEditExamTags(e.target.value)}
                            className="w-full rounded-xl border border-line bg-surface-inset px-3 py-2 text-ink outline-none focus:border-line-strong"
                          />
                        </div>
                      </div>
                    )}

                    {editorTab === "structure" && (
                      <div className="space-y-4">
                        <div>
                          <label className="mb-1 block font-semibold text-ink-muted">
                            Format Blueprint (JSON Array)
                          </label>
                          <textarea
                            rows={11}
                            value={editBlueprintJson}
                            onChange={(e) => setEditBlueprintJson(e.target.value)}
                            spellCheck={false}
                            className="w-full rounded-xl border border-line bg-surface-inset p-3 font-mono text-[11px] leading-relaxed text-ink outline-none focus:border-line-strong"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block font-semibold text-ink-muted">
                            Step-by-Step Procedure (JSON Array)
                          </label>
                          <textarea
                            rows={11}
                            value={editProcedureJson}
                            onChange={(e) => setEditProcedureJson(e.target.value)}
                            spellCheck={false}
                            className="w-full rounded-xl border border-line bg-surface-inset p-3 font-mono text-[11px] leading-relaxed text-ink outline-none focus:border-line-strong"
                          />
                        </div>
                      </div>
                    )}

                    {editorTab === "phrases" && (
                      <div className="space-y-4">
                        <div>
                          <label className="mb-1 block font-semibold text-ink-muted">
                            Phrase Bank (JSON Array)
                          </label>
                          <textarea
                            rows={12}
                            value={editPhraseBankJson}
                            onChange={(e) => setEditPhraseBankJson(e.target.value)}
                            spellCheck={false}
                            className="w-full rounded-xl border border-line bg-surface-inset p-3 font-mono text-[11px] leading-relaxed text-ink outline-none focus:border-line-strong"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block font-semibold text-ink-muted">
                            Marking Rubric (JSON Array)
                          </label>
                          <textarea
                            rows={9}
                            value={editRubricJson}
                            onChange={(e) => setEditRubricJson(e.target.value)}
                            spellCheck={false}
                            className="w-full rounded-xl border border-line bg-surface-inset p-3 font-mono text-[11px] leading-relaxed text-ink outline-none focus:border-line-strong"
                          />
                        </div>
                      </div>
                    )}

                    {editorTab === "models" && (
                      <div>
                        <label className="mb-1 block font-semibold text-ink-muted">
                          Full Model Writings (JSON Array)
                        </label>
                        <textarea
                          rows={22}
                          value={editModelsJson}
                          onChange={(e) => setEditModelsJson(e.target.value)}
                          spellCheck={false}
                          className="w-full rounded-xl border border-line bg-surface-inset p-3 font-mono text-[11px] leading-relaxed text-ink outline-none focus:border-line-strong"
                        />
                      </div>
                    )}

                    {editorTab === "practice" && (
                      <div className="space-y-4">
                        <div>
                          <label className="mb-1 block font-semibold text-ink-muted">
                            Do&apos;s (JSON Array)
                          </label>
                          <textarea
                            rows={6}
                            value={editDosJson}
                            onChange={(e) => setEditDosJson(e.target.value)}
                            spellCheck={false}
                            className="w-full rounded-xl border border-line bg-surface-inset p-3 font-mono text-[11px] leading-relaxed text-ink outline-none focus:border-line-strong"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block font-semibold text-ink-muted">
                            Don&apos;ts (JSON Array)
                          </label>
                          <textarea
                            rows={6}
                            value={editDontsJson}
                            onChange={(e) => setEditDontsJson(e.target.value)}
                            spellCheck={false}
                            className="w-full rounded-xl border border-line bg-surface-inset p-3 font-mono text-[11px] leading-relaxed text-ink outline-none focus:border-line-strong"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block font-semibold text-ink-muted">
                            Pre-Submission Checklist (JSON Array)
                          </label>
                          <textarea
                            rows={6}
                            value={editChecklistJson}
                            onChange={(e) => setEditChecklistJson(e.target.value)}
                            spellCheck={false}
                            className="w-full rounded-xl border border-line bg-surface-inset p-3 font-mono text-[11px] leading-relaxed text-ink outline-none focus:border-line-strong"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block font-semibold text-ink-muted">
                            Practice Prompts (JSON Array)
                          </label>
                          <textarea
                            rows={8}
                            value={editPromptsJson}
                            onChange={(e) => setEditPromptsJson(e.target.value)}
                            spellCheck={false}
                            className="w-full rounded-xl border border-line bg-surface-inset p-3 font-mono text-[11px] leading-relaxed text-ink outline-none focus:border-line-strong"
                          />
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>

              <div className="flex items-center justify-end gap-2 border-t border-line px-5 py-3.5">
                <button
                  type="button"
                  onClick={() => setEditingSlug(null)}
                  className="studio-btn-secondary h-9 rounded-xl px-4 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={savingGuide || loadingGuide}
                  onClick={() => void saveGuideEdits()}
                  className="studio-btn-primary inline-flex h-9 items-center gap-1.5 rounded-xl px-4 text-xs font-semibold disabled:opacity-50"
                >
                  {savingGuide ? (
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
