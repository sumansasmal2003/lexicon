"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";
import type { WritingCategoryMeta, WritingGuide } from "@/writing/types";
import { LexiconLogoMark } from "@/components/LexiconLogo";

interface Props {
  categories: WritingCategoryMeta[];
  guides: WritingGuide[];
  initialLang: "bilingual" | "en";
  initialModelsMode: "all" | "first";
  autoPrint: boolean;
}

export function WritingBookDocument({
  categories,
  guides,
  initialLang,
  initialModelsMode,
  autoPrint,
}: Props) {
  const [lang, setLang] = useState<"bilingual" | "en">(initialLang);
  const [modelsMode, setModelsMode] = useState<"all" | "first">(initialModelsMode);

  useEffect(() => {
    if (!autoPrint) return;
    const t = window.setTimeout(() => window.print(), 450);
    return () => window.clearTimeout(t);
  }, [autoPrint]);

  const totalModels = guides.reduce(
    (s, g) => s + (modelsMode === "first" ? Math.min(1, g.models.length) : g.models.length),
    0
  );

  return (
    <div className="min-h-screen bg-bg text-ink print:bg-white print:text-black">
      {/* Floating Control Bar (Hidden on Print) */}
      <div className="studio-dock print-hidden sticky top-3 z-40 mx-auto my-3 flex max-w-4xl flex-wrap items-center justify-between gap-2 rounded-2xl px-4 py-2.5">
        <Link
          href="/writing"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Writing Studio
        </Link>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <div className="inline-flex rounded-lg border border-line bg-surface-inset p-0.5">
            {(["bilingual", "en"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setLang(m)}
                className={`rounded-md px-2.5 py-1 font-semibold transition ${
                  lang === m ? "studio-btn-primary" : "text-ink-muted hover:text-ink"
                }`}
              >
                {m === "bilingual" ? "EN+বাং" : "EN Only"}
              </button>
            ))}
          </div>

          <div className="inline-flex rounded-lg border border-line bg-surface-inset p-0.5">
            {(["all", "first"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setModelsMode(m)}
                className={`rounded-md px-2.5 py-1 font-semibold transition ${
                  modelsMode === m ? "studio-btn-primary" : "text-ink-muted hover:text-ink"
                }`}
              >
                {m === "all" ? "All Models" : "1 Model / Guide"}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="studio-btn-primary inline-flex h-8 items-center gap-1.5 rounded-lg px-3.5 font-semibold"
          >
            <Printer className="h-3.5 w-3.5" />
            Save as PDF ({totalModels} models)
          </button>
        </div>
      </div>

      {/* Printable A4 Compendium */}
      <article className="mx-auto max-w-[210mm] space-y-12 px-6 py-10 sm:px-10 print:max-w-none print:p-0">
        {/* Cover Page */}
        <header className="flex min-h-[220px] flex-col justify-between rounded-3xl border border-line bg-surface p-10 text-center print:break-after-page print:rounded-none print:border-0 print:py-28">
          <div className="flex flex-col items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-line-strong bg-surface-inset text-ink print:border-black/20 print:bg-white print:text-black">
              <LexiconLogoMark className="h-7 w-7" />
            </div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-ink-muted">
              Lexicon Grammar Mastery · Reference Compendium
            </p>
          </div>
          <div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Complete English Writing Studio
            </h1>
            {lang === "bilingual" && (
              <p className="mt-3 text-xl font-medium text-ink-body">
                সম্পূর্ণ ইংরেজি রাইটিং নির্দেশিকা ও আদর্শ রচনা সংকলন
              </p>
            )}
            <p className="mt-6 font-mono text-xs text-ink-muted">
              {categories.length} Categories · {guides.length} Formats ·{" "}
              {totalModels} Full Model Pieces · CEFR A2 → C2
            </p>
          </div>
          <p className="font-mono text-[11px] text-ink-muted">
            Blueprints · Step-by-Step Procedures · Phrase Banks · Marking Rubrics
          </p>
        </header>

        {/* Guides by Category */}
        {categories.map((cat) => {
          const catGuides = guides.filter((g) => g.category === cat.id);
          if (catGuides.length === 0) return null;

          return (
            <section key={cat.id} className="space-y-10">
              <div className="border-b-2 border-ink pb-3 print:break-before-page">
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-ink-muted">
                  PART {cat.number}
                </p>
                <h2 className="mt-1 text-2xl font-bold">{cat.title.en}</h2>
                {lang === "bilingual" && (
                  <p className="text-sm text-ink-body">{cat.title.bn}</p>
                )}
              </div>

              {catGuides.map((guide) => {
                const models =
                  modelsMode === "first" ? guide.models.slice(0, 1) : guide.models;

                return (
                  <div
                    key={guide.slug}
                    className="space-y-6 rounded-2xl border border-line bg-surface p-6 print:break-before-page print:rounded-none print:border-0 print:p-0"
                  >
                    <div className="border-b border-line pb-4">
                      <p className="font-mono text-xs font-bold text-ink-muted">
                        WRITING W{guide.number} · {guide.cefr} ·{" "}
                        {guide.wordLimitLabel}
                      </p>
                      <h3 className="mt-1 text-2xl font-bold">
                        {guide.title.en}
                      </h3>
                      {lang === "bilingual" && (
                        <p className="mt-1 text-base font-medium text-ink-body">
                          {guide.title.bn}
                        </p>
                      )}
                      <p className="mt-2 text-sm leading-relaxed text-ink-body">
                        {guide.overview.en}
                      </p>
                    </div>

                    {/* Blueprint */}
                    <div>
                      <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-ink-muted">
                        1. Format Blueprint
                      </h4>
                      <ol className="space-y-1.5 text-xs">
                        {guide.blueprint.map((b, i) => (
                          <li
                            key={i}
                            className="rounded-lg border border-line bg-surface-inset px-3 py-2"
                          >
                            <strong>
                              {i + 1}. {b.slot}
                              {lang === "bilingual" && b.bnSlot ? ` (${b.bnSlot})` : ""}:
                            </strong>{" "}
                            {b.detail.en}
                            {b.exampleLine && (
                              <span className="mt-0.5 block font-mono text-[11px] text-ink-muted">
                                e.g. {b.exampleLine}
                              </span>
                            )}
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* Procedure */}
                    <div>
                      <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-ink-muted">
                        2. Step-by-Step Procedure
                      </h4>
                      <ol className="list-decimal space-y-1.5 pl-5 text-xs leading-relaxed">
                        {guide.procedure.map((p) => (
                          <li key={p.step}>
                            <strong>{p.title.en}:</strong> {p.instruction.en}
                            {lang === "bilingual" && (
                              <span className="block text-ink-muted">
                                {p.instruction.bn}
                              </span>
                            )}
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* Model Writings */}
                    <div className="space-y-4">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                        3. Model Writings ({models.length})
                      </h4>
                      {models.map((m, mi) => (
                        <div
                          key={m.id}
                          className="space-y-2 rounded-xl border border-line bg-surface-inset/50 p-4 print:break-inside-avoid"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2">
                            <p className="text-sm font-bold">
                              Model {mi + 1}: {m.title.en}
                            </p>
                            <span className="font-mono text-[10.5px] text-ink-muted">
                              {m.level}
                            </span>
                          </div>
                          <p className="text-[11px] italic text-ink-muted">
                            Prompt: {m.prompt.en}
                          </p>
                          {m.metaHeader?.headline && (
                            <p className="text-base font-bold">
                              {m.metaHeader.headline}
                            </p>
                          )}
                          {m.metaHeader?.subject && (
                            <p className="text-xs font-semibold">
                              Subject: {m.metaHeader.subject}
                            </p>
                          )}
                          {m.metaHeader?.salutation && (
                            <p className="text-xs">{m.metaHeader.salutation}</p>
                          )}
                          <div className="space-y-2 text-xs leading-relaxed text-ink-body">
                            {m.bodyParagraphs.map((para, pi) => (
                              <p key={pi} className="whitespace-pre-line">
                                {para}
                              </p>
                            ))}
                          </div>
                          {m.metaHeader?.signOff && (
                            <p className="pt-1 text-xs">
                              {m.metaHeader.signOff}
                              {m.metaHeader.signatureName
                                ? ` — ${m.metaHeader.signatureName}`
                                : ""}
                            </p>
                          )}
                          {m.metaHeader?.moral && (
                            <p className="pt-1 text-xs font-bold">
                              Moral: {m.metaHeader.moral}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </section>
          );
        })}
      </article>
    </div>
  );
}
