"use client";

import Link from "next/link";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  BookMarked,
  CalendarClock,
  Check,
  Copy,
  Database,
  Flame,
  Loader2,
  Lock,
  PenTool,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { showToast } from "@/components/StudioToast";

const ADMIN_SECRET_SESSION_KEY = "lexicon-admin-secret";

interface AdminDeviceUserRow {
  deviceId: string;
  deviceLabel: string;
  lang: string;
  theme: string;
  dailyGoal: number;
  examTarget: { name: string; date: string } | null;
  grammarCompletedCount: number;
  writingCompletedCount: number;
  textbookCompletedCount: number;
  mistakesCount: number;
  dueMistakesCount: number;
  mockAttemptsCount: number;
  notesCount: number;
  writingDraftsCount: number;
  writingEvalsCount: number;
  currentStreak: number;
  totalActions: number;
  lastSeenAt: string | null;
  createdAt: string | null;
}

interface UsersSummary {
  totalUsers: number;
  returnedUsers: number;
  active24h: number;
  active7d: number;
  totalStudyActions: number;
  totalAiEvaluations: number;
}

type SortKey = "lastSeen" | "chapters" | "streak" | "actions";

function formatRelative(iso: string | null): string {
  if (!iso) return "Never";
  try {
    return new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 16);
  }
}

export function DeviceUsersStudio({
  mongoConnected,
  adminProtected,
}: {
  mongoConnected: boolean;
  adminProtected: boolean;
}) {
  const [adminSecret, setAdminSecret] = useState("");
  const [secretInput, setSecretInput] = useState("");
  const [secretUnlocked, setSecretUnlocked] = useState(!adminProtected);

  const [users, setUsers] = useState<AdminDeviceUserRow[]>([]);
  const [summary, setSummary] = useState<UsersSummary>({
    totalUsers: 0,
    returnedUsers: 0,
    active24h: 0,
    active7d: 0,
    totalStudyActions: 0,
    totalAiEvaluations: 0,
  });
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortKey>("lastSeen");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(
    mongoConnected ? null : "MONGODB_URI is not configured in .env.local."
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);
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

  const fetchUsers = useCallback(async () => {
    if (!mongoConnected || !secretUnlocked) return;
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/admin/users?limit=150", {
        headers: adminHeaders(),
        cache: "no-store",
      });
      if (res.status === 401) {
        handleUnauthorized();
        return;
      }
      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error || "Failed to load device users.");
      }
      setUsers(json.users ?? []);
      if (json.summary) setSummary(json.summary as UsersSummary);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Network error.");
    } finally {
      setLoading(false);
    }
  }, [mongoConnected, secretUnlocked, adminHeaders, handleUnauthorized]);

  useEffect(() => {
    if (!mongoConnected || !secretUnlocked) return;
    const id = window.setTimeout(() => {
      void fetchUsers();
    }, 0);
    return () => window.clearTimeout(id);
  }, [mongoConnected, secretUnlocked, fetchUsers]);

  const visibleUsers = useMemo(() => {
    const ql = query.trim().toLowerCase();
    const filtered = ql
      ? users.filter(
          (u) =>
            u.deviceId.toLowerCase().includes(ql) ||
            u.deviceLabel.toLowerCase().includes(ql) ||
            (u.examTarget?.name ?? "").toLowerCase().includes(ql)
        )
      : users;

    return [...filtered].sort((a, b) => {
      if (sortBy === "chapters") {
        return b.grammarCompletedCount - a.grammarCompletedCount;
      }
      if (sortBy === "streak") {
        return b.currentStreak - a.currentStreak;
      }
      if (sortBy === "actions") {
        return b.totalActions - a.totalActions;
      }
      const ta = a.lastSeenAt ? new Date(a.lastSeenAt).getTime() : 0;
      const tb = b.lastSeenAt ? new Date(b.lastSeenAt).getTime() : 0;
      return tb - ta;
    });
  }, [users, query, sortBy]);

  const handleDeleteUser = async (deviceId: string) => {
    if (confirmDeleteId !== deviceId) {
      setConfirmDeleteId(deviceId);
      return;
    }
    setDeletingId(deviceId);
    try {
      const res = await fetch(
        `/api/admin/users?deviceId=${encodeURIComponent(deviceId)}`,
        {
          method: "DELETE",
          headers: adminHeaders(),
        }
      );
      if (res.status === 401) {
        handleUnauthorized();
        return;
      }
      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error || "Failed to delete device record.");
      }
      setConfirmDeleteId(null);
      showToast("Device user record removed", "success");
      await fetchUsers();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Delete failed", "warn");
    } finally {
      setDeletingId(null);
    }
  };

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
            to inspect synced Device ID user records.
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
              Unlock Device Users Panel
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
              <Users className="h-3.5 w-3.5" />
              <span>Admin Telemetry · Static Device ID Profiles</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-4xl">
              Synced Device Users
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-ink-body">
              Inspect synced learner devices stored in the{" "}
              <code className="font-mono text-ink">deviceusers</code> collection,
              monitor study streaks, chapters mastered, SM-2 due queues, and
              remove test devices.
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
              href="/admin/textbooks"
              className="studio-btn-secondary inline-flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold transition"
            >
              <BookMarked className="h-3.5 w-3.5" />
              <span>Textbooks</span>
            </Link>
            <Link
              href="/admin/grammar"
              className="studio-btn-secondary inline-flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold transition"
            >
              <Database className="h-3.5 w-3.5" />
              <span>Grammar</span>
            </Link>
            <Link
              href="/admin/writing"
              className="studio-btn-secondary inline-flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold transition"
            >
              <PenTool className="h-3.5 w-3.5" />
              <span>Writing</span>
            </Link>
            <Link
              href="/admin/activities"
              className="studio-btn-secondary inline-flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold transition"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>OCR</span>
            </Link>
            <button
              type="button"
              onClick={() => void fetchUsers()}
              disabled={loading}
              aria-label="Refresh device users"
              className="studio-btn-secondary inline-flex h-9 w-9 items-center justify-center rounded-xl transition disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
            </button>
          </div>
        </div>

        {/* Summary KPI Strip */}
        <div className="mt-6 grid grid-cols-2 gap-3 border-t border-line pt-5 sm:grid-cols-5">
          <div className="rounded-2xl border border-line bg-surface-inset p-3.5">
            <span className="text-[11px] font-medium text-ink-muted">
              Total Devices
            </span>
            <p className="mt-1 font-mono text-xl font-bold tabular-nums text-ink">
              {summary.totalUsers}
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-surface-inset p-3.5">
            <span className="text-[11px] font-medium text-ink-muted">
              Active (24h)
            </span>
            <p className="mt-1 font-mono text-xl font-bold tabular-nums text-emerald-700 dark:text-emerald-300">
              {summary.active24h}
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-surface-inset p-3.5">
            <span className="text-[11px] font-medium text-ink-muted">
              Active (7d)
            </span>
            <p className="mt-1 font-mono text-xl font-bold tabular-nums text-ink">
              {summary.active7d}
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-surface-inset p-3.5">
            <span className="text-[11px] font-medium text-ink-muted">
              Study Actions
            </span>
            <p className="mt-1 font-mono text-xl font-bold tabular-nums text-ink">
              {summary.totalStudyActions}
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-surface-inset p-3.5">
            <span className="text-[11px] font-medium text-ink-muted">
              AI Writing Evals
            </span>
            <p className="mt-1 font-mono text-xl font-bold tabular-nums text-ink">
              {summary.totalAiEvaluations}
            </p>
          </div>
        </div>
      </header>

      {errorMsg && (
        <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-rose-500/40 bg-rose-500/10 p-4 text-xs text-rose-900 dark:text-rose-200">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Search & Sort Controls */}
      <section className="studio-bento mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by dev_... ID, OS/browser label, or exam target..."
            className="w-full rounded-xl border border-line bg-surface-inset py-2 pl-9 pr-8 text-xs text-ink outline-none placeholder:text-ink-muted focus:border-line-strong"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear filter"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-ink-muted hover:text-ink"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="inline-flex rounded-xl border border-line bg-surface-inset p-0.5 text-[11px]">
          {(
            [
              { key: "lastSeen", label: "Last Active" },
              { key: "chapters", label: "Chapters" },
              { key: "streak", label: "Streak" },
              { key: "actions", label: "Actions" },
            ] as const
          ).map((opt) => (
            <button
              key={opt.key}
              type="button"
              onClick={() => setSortBy(opt.key)}
              className={`rounded-lg px-2.5 py-1 font-semibold transition ${
                sortBy === opt.key
                  ? "studio-btn-primary"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </section>

      {/* Users List */}
      <section className="mt-5 space-y-3">
        {loading && users.length === 0 ? (
          <div className="studio-bento flex items-center justify-center gap-2 rounded-3xl py-16 text-xs text-ink-muted">
            <Loader2 className="h-4 w-4 animate-spin" />
            Loading synced device profiles...
          </div>
        ) : visibleUsers.length === 0 ? (
          <div className="studio-bento rounded-3xl p-12 text-center text-xs text-ink-muted">
            No synced device profiles match this filter yet.
          </div>
        ) : (
          visibleUsers.map((u) => (
            <article
              key={u.deviceId}
              className="studio-bento rounded-2xl p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-ink">
                      {u.deviceId}
                    </span>
                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          await navigator.clipboard.writeText(u.deviceId);
                          setCopiedId(u.deviceId);
                          showToast("Device ID copied", "success");
                          window.setTimeout(() => setCopiedId(null), 1600);
                        } catch {
                          // ignore
                        }
                      }}
                      aria-label="Copy device ID"
                      className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-line bg-surface-inset text-ink-muted hover:text-ink"
                    >
                      {copiedId === u.deviceId ? (
                        <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                    </button>
                    <span className="rounded-md border border-line bg-surface-inset px-2 py-0.5 text-[10.5px] font-semibold text-ink-body">
                      {u.deviceLabel}
                    </span>
                    <span className="rounded-md border border-line bg-surface-inset px-1.5 py-0.5 font-mono text-[10px] uppercase text-ink-muted">
                      {u.lang} · {u.theme}
                    </span>
                    {u.currentStreak > 0 && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                        <Flame className="h-2.5 w-2.5" />
                        {u.currentStreak}d streak
                      </span>
                    )}
                    {u.examTarget && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-line-strong bg-surface-inset px-2 py-0.5 text-[10px] font-semibold text-ink">
                        <CalendarClock className="h-2.5 w-2.5 text-ink-muted" />
                        {u.examTarget.name} ({u.examTarget.date})
                      </span>
                    )}
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-ink-muted">
                    Last seen: {formatRelative(u.lastSeenAt)} · Goal:{" "}
                    {u.dailyGoal}/day
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    disabled={deletingId === u.deviceId}
                    onClick={() => void handleDeleteUser(u.deviceId)}
                    className={`inline-flex h-8 items-center gap-1 rounded-lg border px-2.5 text-[11px] font-semibold transition disabled:opacity-50 ${
                      confirmDeleteId === u.deviceId
                        ? "border-rose-500/60 bg-rose-500/15 text-rose-700 dark:text-rose-200"
                        : "border-line bg-surface-inset text-ink-muted hover:border-rose-500/40 hover:text-rose-600 dark:hover:text-rose-400"
                    }`}
                  >
                    {deletingId === u.deviceId ? (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    ) : (
                      <Trash2 className="h-3 w-3" />
                    )}
                    {confirmDeleteId === u.deviceId && <span>Confirm</span>}
                  </button>
                  {confirmDeleteId === u.deviceId && (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="text-[11px] text-ink-muted hover:text-ink"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>

              {/* Per-Device Telemetry Row */}
              <div className="mt-3.5 grid grid-cols-3 gap-2 border-t border-line pt-3 text-[11px] sm:grid-cols-6">
                <div className="rounded-xl bg-surface-inset px-2.5 py-2">
                  <span className="block font-mono text-sm font-bold tabular-nums text-ink">
                    {u.grammarCompletedCount}/60
                  </span>
                  <span className="text-ink-muted">Grammar</span>
                </div>
                <div className="rounded-xl bg-surface-inset px-2.5 py-2">
                  <span className="block font-mono text-sm font-bold tabular-nums text-ink">
                    {u.writingCompletedCount}/16
                  </span>
                  <span className="text-ink-muted">Writing</span>
                </div>
                <div className="rounded-xl bg-surface-inset px-2.5 py-2">
                  <span className="block font-mono text-sm font-bold tabular-nums text-ink">
                    {u.textbookCompletedCount}
                  </span>
                  <span className="text-ink-muted">Textbooks</span>
                </div>
                <div className="rounded-xl bg-surface-inset px-2.5 py-2">
                  <span className="block font-mono text-sm font-bold tabular-nums text-ink">
                    {u.mistakesCount}
                    {u.dueMistakesCount > 0 && (
                      <span className="ml-1 text-[10px] text-amber-700 dark:text-amber-300">
                        ({u.dueMistakesCount} due)
                      </span>
                    )}
                  </span>
                  <span className="text-ink-muted">Mistakes</span>
                </div>
                <div className="rounded-xl bg-surface-inset px-2.5 py-2">
                  <span className="block font-mono text-sm font-bold tabular-nums text-ink">
                    {u.mockAttemptsCount} / {u.writingEvalsCount}
                  </span>
                  <span className="text-ink-muted">Mocks / AI</span>
                </div>
                <div className="rounded-xl bg-surface-inset px-2.5 py-2">
                  <span className="block font-mono text-sm font-bold tabular-nums text-ink">
                    {u.totalActions}
                  </span>
                  <span className="text-ink-muted">Actions</span>
                </div>
              </div>
            </article>
          ))
        )}
      </section>
    </main>
  );
}
