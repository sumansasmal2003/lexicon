"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  FileCheck2,
  FileDown,
  FileText,
  Layers,
  Loader2,
} from "lucide-react";
import type { SerializedTestPaper } from "@/lib/textbook-types";

export type PdfMode = "student" | "key" | "combined";

interface Props {
  /** Pass `paper` to generate directly via POST (supports unsaved/edited drafts). */
  paper?: SerializedTestPaper & { schoolName?: string };
  /** Or pass `savedPaperId` to download directly via GET /api/textbooks/test-papers/[id]/pdf. */
  savedPaperId?: string;
  onError?: (msg: string) => void;
}

const PDF_OPTIONS: {
  mode: PdfMode;
  title: string;
  desc: string;
  Icon: typeof FileText;
}[] = [
  {
    mode: "student",
    title: "Question Paper PDF",
    desc: "Clean A4 student copy with Name / Roll No. box",
    Icon: FileText,
  },
  {
    mode: "key",
    title: "Teacher Answer Key PDF",
    desc: "Paper with highlighted answers & supporting statements",
    Icon: FileCheck2,
  },
  {
    mode: "combined",
    title: "Complete Pack (Paper + Key)",
    desc: "Student paper pages + separate Answer Key section",
    Icon: Layers,
  },
];

export function DownloadPaperPdfMenu({
  paper,
  savedPaperId,
  onError,
}: Props) {
  const [open, setOpen] = useState(false);
  const [downloadingMode, setDownloadingMode] = useState<PdfMode | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const handleDownload = async (mode: PdfMode) => {
    if (downloadingMode) return;
    setOpen(false);
    setDownloadingMode(mode);

    try {
      let res: Response;
      if (paper) {
        res = await fetch("/api/textbooks/test-papers/pdf", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            paper,
            mode,
            includeStudentHeader: true,
          }),
        });
      } else if (savedPaperId) {
        res = await fetch(
          `/api/textbooks/test-papers/${encodeURIComponent(savedPaperId)}/pdf?mode=${mode}`
        );
      } else {
        throw new Error("No paper data provided for PDF export.");
      }

      if (!res.ok) {
        const errJson = await res.json().catch(() => null);
        throw new Error(errJson?.error || `PDF download failed (HTTP ${res.status}).`);
      }

      const blob = await res.blob();
      const cd = res.headers.get("Content-Disposition") || "";
      const fnMatch = cd.match(/filename="([^"]+)"/);
      const filename =
        fnMatch?.[1] ||
        `Question-Paper-${mode === "key" ? "Answer-Key" : mode === "combined" ? "Pack" : "Student"}.pdf`;

      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 5000);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Could not generate PDF.";
      onError?.(msg);
    } finally {
      setDownloadingMode(null);
    }
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        disabled={Boolean(downloadingMode)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-accent px-3 text-xs font-semibold text-accent-fg shadow-2xs transition hover:bg-accent-hover disabled:opacity-60"
      >
        {downloadingMode ? (
          <>
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
            <span>Building PDF...</span>
          </>
        ) : (
          <>
            <FileDown className="h-3.5 w-3.5" />
            <span>Download PDF</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform ${
                open ? "rotate-180" : ""
              }`}
            />
          </>
        )}
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-40 mt-2 w-72 studio-bento rounded-2xl p-1.5 shadow-xl"
        >
          {PDF_OPTIONS.map(({ mode, title, desc, Icon }) => (
            <button
              key={mode}
              type="button"
              role="menuitem"
              onClick={() => handleDownload(mode)}
              className="flex w-full items-start gap-2.5 rounded-xl p-2.5 text-left transition hover:bg-surface-subtle"
            >
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-accent-border bg-accent-soft text-accent-text">
                <Icon className="h-3.5 w-3.5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-ink">{title}</p>
                <p className="mt-0.5 text-[11px] leading-snug text-ink-muted">
                  {desc}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
