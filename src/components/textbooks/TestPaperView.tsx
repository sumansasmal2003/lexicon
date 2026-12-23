"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Clock,
  Eye,
  EyeOff,
  FileSpreadsheet,
  Loader2,
  Lock,
  Pencil,
  Printer,
  Trash2,
  X,
} from "lucide-react";
import type { SerializedTestPaper } from "@/lib/textbook-types";
import { DownloadPaperPdfMenu } from "./DownloadPaperPdfMenu";
import { showToast } from "@/components/StudioToast";

const OPTION_LETTERS = ["A", "B", "C", "D", "E", "F"];
const ADMIN_SECRET_SESSION_KEY = "lexicon-admin-secret";

function getStoredAdminSecret(): string {
  if (typeof window === "undefined") return "";
  try {
    return sessionStorage.getItem(ADMIN_SECRET_SESSION_KEY) ?? "";
  } catch {
    return "";
  }
}

export function TestPaperView({ paper: initialPaper }: { paper: SerializedTestPaper }) {
  const router = useRouter();
  const [paper, setPaper] = useState(initialPaper);
  const [showAnswers, setShowAnswers] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);

  const [editOpen, setEditOpen] = useState(false);
  const [editTitle, setEditTitle] = useState(initialPaper.title);
  const [editTime, setEditTime] = useState(initialPaper.time);
  const [editMarks, setEditMarks] = useState(initialPaper.totalMarks);
  const [saving, setSaving] = useState(false);
  const [editError, setEditError] = useState<string | null>(null);

  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [secretPrompt, setSecretPrompt] = useState<"edit" | "delete" | null>(null);
  const [secretInput, setSecretInput] = useState("");

  const classMatch = paper.classLevel.match(/\d+/);
  const backHref = classMatch
    ? `/textbooks/class/${classMatch[0]}`
    : "/textbooks";

  const authHeaders = (override?: string): Record<string, string> => {
    const h: Record<string, string> = { "Content-Type": "application/json" };
    const sec = override ?? getStoredAdminSecret();
    if (sec) h["x-admin-secret"] = sec;
    return h;
  };

  const handleSaveEdit = async (secretOverride?: string) => {
    setEditError(null);
    if (!editTitle.trim()) {
      setEditError("Paper title cannot be empty.");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch(`/api/textbooks/test-papers/${paper.id}`, {
        method: "PATCH",
        headers: authHeaders(secretOverride),
        body: JSON.stringify({
          title: editTitle.trim(),
          time: editTime.trim() || "2 Hours 30 Minutes",
          totalMarks: Number(editMarks) || paper.totalMarks,
        }),
      });
      const json = await res.json();
      if (res.status === 401) {
        setSecretPrompt("edit");
        setEditError("Admin passcode required to edit saved papers.");
        return;
      }
      if (!res.ok || !json.ok) {
        setEditError(json.error || "Failed to update paper.");
        return;
      }
      setPaper((prev) => ({
        ...prev,
        title: json.paper.title,
        time: json.paper.time,
        totalMarks: json.paper.totalMarks,
      }));
      setEditOpen(false);
      setSecretPrompt(null);
      showToast("Test paper updated", "success");
    } catch (err) {
      setEditError(err instanceof Error ? err.message : "Network error.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (secretOverride?: string) => {
    if (!confirmDelete && !secretOverride) {
      setConfirmDelete(true);
      return;
    }
    setDeleting(true);
    setPdfError(null);
    try {
      const res = await fetch(`/api/textbooks/test-papers/${paper.id}`, {
        method: "DELETE",
        headers: authHeaders(secretOverride),
      });
      const json = await res.json();
      if (res.status === 401) {
        setSecretPrompt("delete");
        setConfirmDelete(false);
        return;
      }
      if (!res.ok || !json.ok) {
        setPdfError(json.error || "Failed to delete paper.");
        setConfirmDelete(false);
        return;
      }
      showToast("Test paper deleted", "success");
      router.push(backHref);
      router.refresh();
    } catch (err) {
      setPdfError(err instanceof Error ? err.message : "Network error.");
      setConfirmDelete(false);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:py-10">
      {/* Top Bar */}
      <div className="studio-dock print-hidden sticky top-[4.75rem] z-30 mb-6 flex flex-wrap items-center justify-between gap-2 rounded-2xl px-3.5 py-2.5">
        <Link
          href={backHref}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-text hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Class {paper.classLevel}
        </Link>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowAnswers((v) => !v)}
            className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold transition ${
              showAnswers
                ? "border-accent-border bg-accent-soft text-accent-text"
                : "border-line bg-surface-inset text-ink-body hover:border-line-strong hover:text-ink"
            }`}
          >
            {showAnswers ? (
              <>
                <EyeOff className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Hide Key</span>
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Answer Key</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setEditTitle(paper.title);
              setEditTime(paper.time);
              setEditMarks(paper.totalMarks);
              setEditError(null);
              setEditOpen(true);
            }}
            title="Edit paper metadata"
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-line bg-surface-inset px-2.5 text-xs font-medium text-ink-muted transition hover:border-line-strong hover:text-ink"
          >
            <Pencil className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Edit</span>
          </button>

          <button
            type="button"
            disabled={deleting}
            onClick={() => void handleDelete()}
            title="Delete saved paper"
            className={`inline-flex h-8 items-center gap-1 rounded-lg border px-2.5 text-xs font-medium transition disabled:opacity-50 ${
              confirmDelete
                ? "border-rose-500/60 bg-rose-500/15 text-rose-700 dark:text-rose-200"
                : "border-line bg-surface-inset text-ink-muted hover:border-rose-500/40 hover:text-rose-600 dark:hover:text-rose-400"
            }`}
          >
            {deleting ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Trash2 className="h-3.5 w-3.5" />
            )}
            <span className="hidden md:inline">
              {confirmDelete ? "Confirm?" : "Delete"}
            </span>
          </button>

          {confirmDelete && (
            <button
              type="button"
              onClick={() => setConfirmDelete(false)}
              className="px-1.5 text-[11px] font-medium text-ink-muted hover:text-ink"
            >
              Cancel
            </button>
          )}

          <DownloadPaperPdfMenu
            savedPaperId={paper.id}
            onError={(msg) => setPdfError(msg)}
          />

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-surface-inset px-2.5 text-xs font-medium text-ink-muted transition hover:border-line-strong hover:text-ink"
          >
            <Printer className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Print</span>
          </button>
        </div>
      </div>

      {pdfError && (
        <div className="print-hidden mb-5 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs font-semibold text-rose-700 dark:text-rose-300">
          {pdfError}
        </div>
      )}

      {/* Exam Paper Header Sheet */}
      <article className="studio-bento rounded-2xl p-6 sm:p-8">
        <header className="border-b-2 border-ink/80 pb-5 text-center">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-accent-text">
            <FileSpreadsheet className="h-3.5 w-3.5" />
            English Question Paper · Class {paper.classLevel}
          </span>
          <h1 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
            {paper.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 font-mono text-xs font-semibold text-ink">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-accent-text" />
              Time: {paper.time}
            </span>
            <span>Full Marks: {paper.totalMarks}</span>
          </div>
        </header>

        {/* Sections */}
        <div className="mt-8 space-y-10">
          {paper.sections.map((section, sIdx) => (
            <section key={section.id} className="space-y-5">
              <div className="flex flex-wrap items-center gap-2 border-b border-line pb-2">
                <span className="rounded-md border border-accent-border bg-accent-soft px-2 py-0.5 font-mono text-[11px] font-bold text-accent-text">
                  SECTION {String.fromCharCode(65 + sIdx)} · {section.type}
                </span>
                <h2 className="text-base font-bold text-ink sm:text-lg">
                  {section.title}
                </h2>
              </div>

              {section.customText && (
                <div className="rounded-xl border border-line bg-surface-inset p-4 text-sm leading-relaxed text-ink-body">
                  <p className="whitespace-pre-line">{section.customText}</p>
                </div>
              )}

              <div className="space-y-6">
                {section.groups.map((grp, gIdx) => (
                  <div
                    key={grp.id}
                    className="space-y-3 rounded-xl border border-line bg-surface-inset/60 p-4 sm:p-5"
                  >
                    {grp.instruction && (
                      <p className="text-sm font-bold text-ink">
                        <span className="mr-1.5 font-mono text-xs text-accent-text">
                          {gIdx + 1}.
                        </span>
                        {grp.instruction}
                      </p>
                    )}

                    {grp.passage && (
                      <div className="rounded-lg border border-dashed border-line-strong bg-surface p-3.5 text-xs leading-relaxed text-ink-body sm:text-sm">
                        <p className="whitespace-pre-line">{grp.passage}</p>
                      </div>
                    )}

                    <ol className="space-y-3.5">
                      {grp.questions.map((q, qi) => (
                        <li
                          key={qi}
                          className="rounded-xl border border-line bg-surface p-3.5 text-sm"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <p className="font-medium leading-relaxed text-ink">
                              <span className="mr-1.5 font-mono text-xs font-bold text-ink-muted">
                                ({qi + 1})
                              </span>
                              {q.text}
                            </p>
                            <span className="shrink-0 rounded bg-surface-inset px-2 py-0.5 font-mono text-[11px] font-semibold text-ink-muted">
                              [{q.marks}]
                            </span>
                          </div>

                          {q.options.length > 0 && (
                            <ul className="mt-2.5 grid gap-1.5 sm:grid-cols-2">
                              {q.options.map((opt, oi) => (
                                <li
                                  key={oi}
                                  className="rounded-lg border border-line bg-surface-inset px-3 py-1.5 text-xs text-ink-body"
                                >
                                  <strong className="mr-1.5 font-mono text-ink-muted">
                                    ({OPTION_LETTERS[oi] ?? oi + 1})
                                  </strong>
                                  {opt}
                                </li>
                              ))}
                            </ul>
                          )}

                          {showAnswers && (q.correctAnswer || q.explanation) && (
                            <div className="mt-3 rounded-lg border border-emerald-500/30 bg-emerald-500/[0.08] px-3 py-2 text-xs text-emerald-900 dark:text-emerald-200">
                              {q.correctAnswer && (
                                <p>
                                  <strong className="font-bold">Answer: </strong>
                                  <span className="whitespace-pre-line">
                                    {q.correctAnswer}
                                  </span>
                                </p>
                              )}
                              {q.explanation && (
                                <p className="mt-1 opacity-90">
                                  <strong>Note: </strong>
                                  {q.explanation}
                                </p>
                              )}
                            </div>
                          )}
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </article>

      {/* Edit Metadata Modal */}
      <AnimatePresence>
        {editOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Edit test paper details"
            onClick={() => setEditOpen(false)}
            className="print-hidden fixed inset-0 z-[120] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="studio-popover w-full max-w-md rounded-3xl p-6"
            >
              <div className="flex items-center justify-between border-b border-line pb-3">
                <h2 className="text-sm font-bold text-ink">
                  Edit Question Paper Details
                </h2>
                <button
                  type="button"
                  onClick={() => setEditOpen(false)}
                  aria-label="Close modal"
                  className="rounded-lg p-1 text-ink-muted hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {editError && (
                <p className="mt-3 rounded-xl border border-rose-500/40 bg-rose-500/10 p-2.5 text-xs text-rose-700 dark:text-rose-300">
                  {editError}
                </p>
              )}

              <div className="mt-4 space-y-3 text-xs">
                <div>
                  <label className="mb-1 block font-semibold text-ink-muted">
                    Paper Title
                  </label>
                  <input
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full rounded-xl border border-line bg-surface-inset px-3 py-2 text-ink outline-none focus:border-line-strong"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block font-semibold text-ink-muted">
                      Time Allowed
                    </label>
                    <input
                      value={editTime}
                      onChange={(e) => setEditTime(e.target.value)}
                      className="w-full rounded-xl border border-line bg-surface-inset px-3 py-2 text-ink outline-none focus:border-line-strong"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold text-ink-muted">
                      Full Marks
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={500}
                      value={editMarks}
                      onChange={(e) => setEditMarks(Number(e.target.value))}
                      className="w-full rounded-xl border border-line bg-surface-inset px-3 py-2 font-mono text-ink outline-none focus:border-line-strong"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditOpen(false)}
                  className="studio-btn-secondary h-9 rounded-xl px-4 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void handleSaveEdit()}
                  className="studio-btn-primary inline-flex h-9 items-center gap-1.5 rounded-xl px-4 text-xs font-semibold disabled:opacity-50"
                >
                  {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  Save Changes
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Admin Passcode Modal (if protected & 401 returned) */}
      <AnimatePresence>
        {secretPrompt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            onClick={() => setSecretPrompt(null)}
            className="print-hidden fixed inset-0 z-[130] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.form
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={(e) => {
                e.preventDefault();
                const trimmed = secretInput.trim();
                if (!trimmed) return;
                try {
                  sessionStorage.setItem(ADMIN_SECRET_SESSION_KEY, trimmed);
                } catch {
                  // ignore
                }
                const action = secretPrompt;
                setSecretInput("");
                setSecretPrompt(null);
                if (action === "edit") void handleSaveEdit(trimmed);
                else void handleDelete(trimmed);
              }}
              className="studio-popover w-full max-w-sm rounded-3xl p-6"
            >
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl border border-line-strong bg-surface-inset text-ink">
                <Lock className="h-4 w-4" />
              </div>
              <h2 className="text-sm font-bold text-ink">
                Admin Passcode Required
              </h2>
              <p className="mt-1 text-xs text-ink-muted">
                Enter <code className="font-mono">ADMIN_SECRET</code> to{" "}
                {secretPrompt === "delete" ? "delete" : "update"} this saved
                paper.
              </p>
              <input
                type="password"
                autoFocus
                value={secretInput}
                onChange={(e) => setSecretInput(e.target.value)}
                placeholder="Admin passcode..."
                className="mt-4 w-full rounded-xl border border-line bg-surface-inset px-3 py-2 text-sm text-ink outline-none focus:border-line-strong"
              />
              <div className="mt-4 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSecretPrompt(null)}
                  className="studio-btn-secondary h-9 rounded-xl px-4 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="studio-btn-primary h-9 rounded-xl px-4 text-xs font-semibold"
                >
                  Continue
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
