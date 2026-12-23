"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookDown,
  X,
  FileText,
  Check,
  Printer,
  ChevronDown,
  Layers,
} from "lucide-react";
import { useGrammarMeta } from "./GrammarMetaProvider";

export function NavbarDownloadBookButton() {
  const { stages: CURRICULUM_STAGES } = useGrammarMeta();
  const [open, setOpen] = useState(false);
  const [scope, setScope] = useState<string>("full");
  const [scopeMenuOpen, setScopeMenuOpen] = useState(false);
  const [lang, setLang] = useState<"bilingual" | "en">("bilingual");
  const [includeDrills, setIncludeDrills] = useState(true);
  const [includeAnswers, setIncludeAnswers] = useState(true);
  const scopeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (scopeMenuOpen) {
          setScopeMenuOpen(false);
        } else {
          setOpen(false);
        }
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (scopeRef.current && !scopeRef.current.contains(e.target as Node)) {
        setScopeMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open, scopeMenuOpen]);

  const selectedStage =
    scope === "full"
      ? null
      : CURRICULUM_STAGES.find((s) => s.slug === scope) ?? null;

  const handleGenerateBook = (autoPrint: boolean) => {
    const query = new URLSearchParams({
      lang,
      drills: includeDrills ? "1" : "0",
      answers: includeDrills && includeAnswers ? "1" : "0",
      autoprint: autoPrint ? "1" : "0",
    });

    if (selectedStage) {
      query.set("stage", selectedStage.slug);
    }

    window.open(`/book?${query.toString()}`, "_blank", "noopener,noreferrer");
    setOpen(false);
  };

  const modal =
    typeof document !== "undefined"
      ? createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.14 }}
                role="dialog"
                aria-modal="true"
                aria-labelledby="export-book-title"
                className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
                onClick={() => setOpen(false)}
              >
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.97 }}
                  transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  className="studio-popover max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl p-6"
                  onClick={(e) => e.stopPropagation()}
                >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent-border bg-accent-soft text-accent-text">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <h3
                      id="export-book-title"
                      className="text-base font-bold text-ink"
                    >
                      Export Grammar Book PDF
                    </h3>
                    <p className="text-xs text-ink-muted">
                      {selectedStage
                        ? `Stage ${selectedStage.number} · ${selectedStage.lessons.length} chapters · Vector A4 PDF`
                        : "All 7 stages · 60 chapters · Vector A4 PDF"}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-lg p-1.5 text-ink-muted transition hover:bg-surface-hover hover:text-ink"
                  aria-label="Close modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Export Scope Custom Dropdown (Full Book vs. Individual Stage) */}
              <div className="mt-5" ref={scopeRef}>
                <label className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                  Export Scope
                </label>
                <div className="relative mt-2">
                  <button
                    type="button"
                    aria-expanded={scopeMenuOpen}
                    onClick={() => setScopeMenuOpen((v) => !v)}
                    className="flex w-full items-center justify-between gap-2 rounded-xl border border-line bg-surface-inset px-3.5 py-2.5 text-left text-xs font-semibold text-ink transition hover:border-line-strong"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <Layers className="h-3.5 w-3.5 shrink-0 text-accent-text" />
                      <span className="truncate">
                        {selectedStage
                          ? `Stage ${selectedStage.number}: ${selectedStage.title.en}`
                          : "Full Compendium (All 7 Stages · 60 Chapters)"}
                      </span>
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-ink-muted transition-transform ${
                        scopeMenuOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {scopeMenuOpen && (
                    <div className="studio-popover absolute left-0 right-0 z-20 mt-1.5 max-h-56 overflow-y-auto rounded-xl p-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setScope("full");
                          setScopeMenuOpen(false);
                        }}
                        className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs transition ${
                          scope === "full"
                            ? "bg-accent-soft font-semibold text-accent-text"
                            : "text-ink-body hover:bg-surface-hover hover:text-ink"
                        }`}
                      >
                        <span>Full Compendium (All 60 Chapters)</span>
                        {scope === "full" && <Check className="h-3.5 w-3.5" />}
                      </button>

                      <div className="my-1 border-t border-line" />

                      {CURRICULUM_STAGES.map((st) => {
                        const active = scope === st.slug;
                        return (
                          <button
                            key={st.slug}
                            type="button"
                            onClick={() => {
                              setScope(st.slug);
                              setScopeMenuOpen(false);
                            }}
                            className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs transition ${
                              active
                                ? "bg-accent-soft font-semibold text-accent-text"
                                : "text-ink-body hover:bg-surface-hover hover:text-ink"
                            }`}
                          >
                            <span className="truncate">
                              <span className="font-mono font-bold">
                                Stage {st.number}
                              </span>{" "}
                              — {st.title.en} ({st.lessons.length} ch.)
                            </span>
                            {active && (
                              <Check className="h-3.5 w-3.5 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* Language Edition Selector */}
              <div className="mt-4">
                <label className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                  Book Edition
                </label>
                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setLang("bilingual")}
                    className={`rounded-xl border p-3 text-left transition ${
                      lang === "bilingual"
                        ? "border-accent-border bg-accent-soft text-ink"
                        : "border-line bg-surface-inset text-ink-body hover:border-line-strong"
                    }`}
                  >
                    <div className="text-xs font-bold text-ink">Bilingual</div>
                    <div className="mt-0.5 text-[11px] text-ink-muted">
                      English + বাংলা
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang("en")}
                    className={`rounded-xl border p-3 text-left transition ${
                      lang === "en"
                        ? "border-accent-border bg-accent-soft text-ink"
                        : "border-line bg-surface-inset text-ink-body hover:border-line-strong"
                    }`}
                  >
                    <div className="text-xs font-bold text-ink">English Only</div>
                    <div className="mt-0.5 text-[11px] text-ink-muted">
                      Compact edition
                    </div>
                  </button>
                </div>
              </div>

              {/* Content Checkboxes */}
              <div className="mt-4 space-y-2">
                <button
                  type="button"
                  onClick={() => setIncludeDrills((v) => !v)}
                  className="flex w-full items-center justify-between rounded-xl border border-line bg-surface-inset px-3.5 py-2.5 text-left text-xs font-medium text-ink transition hover:border-line-strong"
                >
                  <span>Include Chapter Practice Drills</span>
                  <span
                    className={`flex h-4 w-4 items-center justify-center rounded ${
                      includeDrills
                        ? "bg-accent text-accent-fg"
                        : "border border-line-strong"
                    }`}
                  >
                    {includeDrills && <Check className="h-3 w-3" />}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={!includeDrills}
                  onClick={() => setIncludeAnswers((v) => !v)}
                  className="flex w-full items-center justify-between rounded-xl border border-line bg-surface-inset px-3.5 py-2.5 text-left text-xs font-medium text-ink transition hover:border-line-strong disabled:opacity-45"
                >
                  <span>Include Answer Key Appendix at Back</span>
                  <span
                    className={`flex h-4 w-4 items-center justify-center rounded ${
                      includeDrills && includeAnswers
                        ? "bg-accent text-accent-fg"
                        : "border border-line-strong"
                    }`}
                  >
                    {includeDrills && includeAnswers && (
                      <Check className="h-3 w-3" />
                    )}
                  </span>
                </button>
              </div>

              {/* Tip */}
              <p className="mt-4 rounded-xl border border-line bg-surface-inset px-3.5 py-2.5 text-[11px] leading-relaxed text-ink-muted">
                In the print dialog, choose{" "}
                <strong className="text-ink">Save as PDF</strong> and enable{" "}
                <strong className="text-ink">Background graphics</strong> for
                the dark cover, shaded tables, and crisp callouts.
              </p>

              {/* Actions */}
              <div className="mt-5 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => handleGenerateBook(false)}
                  className="rounded-xl border border-line bg-surface-inset px-4 py-2 text-xs font-semibold text-ink transition hover:border-line-strong hover:bg-surface-hover"
                >
                  Preview
                </button>
                <button
                  type="button"
                  onClick={() => handleGenerateBook(true)}
                  className="studio-btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition"
                >
                  <Printer className="h-3.5 w-3.5" />
                  {selectedStage
                    ? `Download Stage ${selectedStage.number} PDF`
                    : "Download Full PDF"}
                </button>
              </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )
      : null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        title="Export Book or Stage PDF"
        aria-label="Export Book or Stage PDF"
        className="studio-btn-primary inline-flex h-8 w-8 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full p-0 text-xs font-semibold transition sm:h-9 sm:w-auto sm:px-3.5 lg:px-4"
      >
        <BookDown className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
        <span className="hidden sm:inline">Download Book</span>
      </button>

      {modal}
    </>
  );
}
