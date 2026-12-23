"use client";

import Link from "next/link";
import React, { useState } from "react";
import {
  ArrowUpRight,
  BookMarked,
  Database,
  FileSpreadsheet,
  Loader2,
  PenTool,
  ShieldCheck,
  Sparkles,
  Trash2,
  Users,
} from "lucide-react";
import type { GrammarDbStatus } from "@/lib/grammar-types";
import type { WritingDbStatus } from "@/lib/writing-types";
import type { AiProviderStatus } from "@/lib/ai";
import type { BengaliPdfFontStatus } from "@/lib/test-paper-pdf";
import type { RateLimitBackendStatus } from "@/lib/rate-limit";
import { showToast } from "@/components/StudioToast";
import { LexiconLogoBadge } from "@/components/LexiconLogo";

export interface AdminSavedPaperItem {
  id: string;
  title: string;
  classLevel: string;
  totalMarks: number;
  time: string;
  createdAt?: string;
}

interface Props {
  grammar: GrammarDbStatus;
  writing: WritingDbStatus;
  mongoConnected: boolean;
  classCount: number;
  chapterCount: number;
  initialPapers: AdminSavedPaperItem[];
  deviceUserCount?: number;
  ai: AiProviderStatus;
  bengaliPdf?: BengaliPdfFontStatus;
  rateLimit?: RateLimitBackendStatus;
}

const ADMIN_SECRET_SESSION_KEY = "lexicon-admin-secret";

export function AdminDashboardHub({
  grammar,
  writing,
  mongoConnected,
  classCount,
  chapterCount,
  initialPapers,
  deviceUserCount = 0,
  ai,
  bengaliPdf,
  rateLimit,
}: Props) {
  const [papers, setPapers] = useState(initialPapers);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const deletePaper = async (id: string) => {
    if (confirmId !== id) {
      setConfirmId(id);
      return;
    }
    setDeletingId(id);
    try {
      const headers: Record<string, string> = {};
      try {
        const sec = sessionStorage.getItem(ADMIN_SECRET_SESSION_KEY);
        if (sec) headers["x-admin-secret"] = sec;
      } catch {
        // ignore
      }
      const res = await fetch(`/api/textbooks/test-papers/${id}`, {
        method: "DELETE",
        headers,
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        showToast(
          res.status === 401
            ? "Unlock any admin studio first with ADMIN_SECRET"
            : json.error || "Failed to delete paper",
          "warn"
        );
        setConfirmId(null);
        return;
      }
      setPapers((prev) => prev.filter((p) => p.id !== id));
      setConfirmId(null);
      showToast("Saved paper deleted", "success");
    } catch {
      showToast("Network error while deleting", "warn");
    } finally {
      setDeletingId(null);
    }
  };

  const modules = [
    {
      href: "/admin/grammar",
      icon: Database,
      badge: `${grammar.dbLessons}/${grammar.localLessons} chapters`,
      title: "Grammar Database Studio",
      desc: "Auto-seed, hash-compare, sync, and live-edit all 7 stages & 60 bilingual chapters inside MongoDB.",
      meta:
        grammar.missingKeys.length > 0
          ? `${grammar.missingKeys.length} missing`
          : grammar.modifiedKeys.length > 0
            ? `${grammar.modifiedKeys.length} modified`
            : "All synced",
    },
    {
      href: "/admin/writing",
      icon: PenTool,
      badge: `${writing.dbGuides}/${writing.localGuides} guides · ${writing.dbModels} models`,
      title: "Writing Skills Database",
      desc: "Sync and live-edit all 4 writing categories, blueprints, rubrics, phrase banks, and 96 model pieces.",
      meta:
        writing.missingSlugs.length > 0
          ? `${writing.missingSlugs.length} missing`
          : writing.modifiedSlugs.length > 0
            ? `${writing.modifiedSlugs.length} modified`
            : "All synced",
    },
    {
      href: "/admin/textbooks",
      icon: BookMarked,
      badge: `${classCount} classes · ${chapterCount} chapters`,
      title: "Textbook Class & Chapter CRUD",
      desc: "Create, edit, and organize Class 1–12 covers, chapters, units, and bilingual English + Bengali passages without Compass.",
      meta: mongoConnected ? "MongoDB Live CRUD" : "Needs MONGODB_URI",
    },
    {
      href: "/admin/activities",
      icon: ShieldCheck,
      badge: "Gemini Vision OCR",
      title: "Activity Screenshot OCR",
      desc: "Drop multiple textbook activity screenshots; Gemini AI extracts questions & grounded answers into MongoDB units.",
      meta: ai.configured ? "Gemini Vision Ready" : "GEMINI_API_KEY missing",
    },
    {
      href: "/admin/users",
      icon: Users,
      badge: `${deviceUserCount} synced devices`,
      title: "Synced Device Users",
      desc: "Inspect active Device ID learner profiles, completion progress, streaks, SM-2 due queues, and exam targets.",
      meta: "deviceusers collection",
    },
    {
      href: "/textbooks/create-paper",
      icon: Sparkles,
      badge: "70-Mark Generator",
      title: "AI Question Paper Creator",
      desc: "Build complete Class 1–12 question papers with seen/unseen passages, grammar, writing & answer keys.",
      meta: ai.configured ? ai.primaryModel : "Needs API Key",
    },
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      <header className="studio-bento rounded-3xl p-6 sm:p-8">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <LexiconLogoBadge size="md" />
          <div className="inline-flex items-center gap-2 rounded-full border border-accent-border bg-accent-soft px-3.5 py-1 text-xs font-semibold text-accent-text">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Lexicon Admin Command Center</span>
          </div>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-4xl">
          Content, AI &amp; Database Overview
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-body">
          Manage your MongoDB Grammar chapters, Writing guides, Textbook
          activities, saved exam papers, and Gemini AI configuration from one
          place.
        </p>

        {/* System Status Strip */}
        <div className="mt-6 grid gap-3 border-t border-line pt-5 sm:grid-cols-2 lg:grid-cols-5">
          <div className="rounded-2xl border border-line bg-surface-inset p-4">
            <span className="text-[11px] font-medium text-ink-muted">
              MongoDB Status
            </span>
            <p className="mt-1 flex items-center gap-2 text-sm font-bold text-ink">
              <span
                className={`h-2 w-2 rounded-full ${
                  mongoConnected ? "bg-emerald-500" : "bg-amber-500"
                }`}
              />
              {mongoConnected ? "Connected & Live" : "Local Fallback"}
            </p>
            <p className="mt-0.5 font-mono text-[10px] text-ink-muted">
              Rate Limit: {rateLimit?.configured ? "Upstash Redis" : "In-Memory"}
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-surface-inset p-4">
            <span className="text-[11px] font-medium text-ink-muted">
              AI Engine
            </span>
            <p className="mt-1 flex items-center gap-2 text-sm font-bold text-ink">
              <span
                className={`h-2 w-2 rounded-full ${
                  ai.configured ? "bg-emerald-500" : "bg-amber-500"
                }`}
              />
              <span className="truncate">{ai.label}</span>
            </p>
            {ai.fallbackModel && (
              <p className="mt-0.5 font-mono text-[10.5px] text-ink-muted">
                Fallback: {ai.fallbackModel}
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-line bg-surface-inset p-4">
            <span className="text-[11px] font-medium text-ink-muted">
              Synced Device Users
            </span>
            <p className="mt-1 font-mono text-xl font-bold tabular-nums text-ink">
              {deviceUserCount}
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-surface-inset p-4">
            <span className="text-[11px] font-medium text-ink-muted">
              Bengali PDF Font
            </span>
            <p className="mt-1 flex items-center gap-2 text-xs font-bold text-ink">
              <span
                className={`h-2 w-2 shrink-0 rounded-full ${
                  bengaliPdf?.ready ? "bg-emerald-500" : "bg-amber-500"
                }`}
              />
              <span>
                {bengaliPdf?.ready
                  ? "Noto Bengali Ready"
                  : bengaliPdf?.fontFilesPresent
                    ? "Install fontkit"
                    : "WinAnsi Fallback"}
              </span>
            </p>
            {!bengaliPdf?.ready && (
              <p className="mt-0.5 font-mono text-[10px] text-ink-muted">
                npm i @pdf-lib/fontkit
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-line bg-surface-inset p-4">
            <span className="text-[11px] font-medium text-ink-muted">
              Saved Exam Papers
            </span>
            <p className="mt-1 font-mono text-xl font-bold tabular-nums text-ink">
              {papers.length}
            </p>
          </div>
        </div>
      </header>

      {/* Admin Modules Bento Grid */}
      <section className="mt-6 grid gap-4 md:grid-cols-2">
        {modules.map(({ href, icon: Icon, badge, title, desc, meta }) => (
          <Link
            key={href}
            href={href}
            className="studio-bento-interactive group flex flex-col justify-between rounded-3xl p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line-strong bg-surface-inset text-ink transition group-hover:border-accent group-hover:bg-accent group-hover:text-accent-fg">
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <ArrowUpRight className="h-4 w-4 text-ink-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
              </div>
              <p className="mt-4 font-mono text-[11px] font-semibold text-ink-muted">
                {badge}
              </p>
              <h2 className="mt-1 text-lg font-bold text-ink">{title}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-body sm:text-sm">
                {desc}
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-line pt-3 text-xs">
              <span className="font-mono text-ink-muted">{meta}</span>
              <span className="font-semibold text-ink">Open Studio →</span>
            </div>
          </Link>
        ))}
      </section>

      {/* Saved Question Papers Manager */}
      <section className="studio-bento mt-6 rounded-3xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="h-4 w-4 text-ink-muted" />
            <h2 className="text-sm font-bold text-ink">
              Recent Saved Question Papers ({papers.length})
            </h2>
          </div>
          <Link
            href="/textbooks"
            className="inline-flex items-center gap-1 text-xs font-semibold text-ink-muted hover:text-ink"
          >
            <BookMarked className="h-3.5 w-3.5" />
            Browse Textbooks
          </Link>
        </div>

        {papers.length === 0 ? (
          <p className="py-8 text-center text-xs text-ink-muted">
            No saved question papers yet. Create one in the AI Question Paper
            Creator.
          </p>
        ) : (
          <ul className="divide-y divide-line">
            {papers.map((p) => (
              <li
                key={p.id}
                className="flex flex-wrap items-center justify-between gap-3 py-3 text-xs"
              >
                <div className="min-w-0">
                  <Link
                    href={`/textbooks/test-paper/${p.id}`}
                    className="font-semibold text-ink hover:underline"
                  >
                    {p.title}
                  </Link>
                  <p className="mt-0.5 font-mono text-[11px] text-ink-muted">
                    Class {p.classLevel} · {p.totalMarks} Marks · {p.time}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <Link
                    href={`/textbooks/test-paper/${p.id}`}
                    className="inline-flex h-7 items-center gap-1 rounded-lg border border-line bg-surface-inset px-2.5 text-[11px] font-medium text-ink-body hover:border-line-strong hover:text-ink"
                  >
                    Open
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                  <button
                    type="button"
                    disabled={deletingId === p.id}
                    onClick={() => void deletePaper(p.id)}
                    className={`inline-flex h-7 items-center gap-1 rounded-lg border px-2 text-[11px] font-medium transition disabled:opacity-50 ${
                      confirmId === p.id
                        ? "border-rose-500/60 bg-rose-500/15 text-rose-700 dark:text-rose-200"
                        : "border-line bg-surface-inset text-ink-muted hover:border-rose-500/40 hover:text-rose-600 dark:hover:text-rose-400"
                    }`}
                  >
                    {deletingId === p.id ? (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    ) : (
                      <Trash2 className="h-3 w-3" />
                    )}
                    {confirmId === p.id && <span>Confirm</span>}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
