"use client";

import React, { useState } from "react";
import {
  Check,
  Copy,
  FileText,
  Lightbulb,
  Mail,
  Newspaper,
  NotebookPen,
  Sparkles,
} from "lucide-react";
import type { ModelWriting } from "@/writing/types";
import { useLanguage } from "../LanguageProvider";
import { BiText } from "../BiText";

function countWords(text: string): number {
  const t = text.trim();
  if (!t) return 0;
  return t.split(/\s+/).length;
}

function buildCopyText(model: ModelWriting): string {
  const parts: string[] = [];
  const m = model.metaHeader;
  if (m?.orgName) parts.push(m.orgName);
  if (m?.docBadge) parts.push(m.docBadge);
  if (m?.senderAddress?.length) parts.push(m.senderAddress.join("\n"));
  if (m?.day && m?.date) parts.push(`${m.day}, ${m.date}`);
  else if (m?.date) parts.push(m.date);
  if (m?.time) parts.push(m.time);
  if (m?.receiverAddress?.length) parts.push(m.receiverAddress.join("\n"));
  if (m?.to) parts.push(`To: ${m.to}`);
  if (m?.cc) parts.push(`Cc: ${m.cc}`);
  if (m?.subject) parts.push(`Subject: ${m.subject}`);
  if (m?.headline) parts.push(m.headline);
  if (m?.byline) parts.push(m.byline);
  if (m?.salutation) parts.push(m.salutation);

  const body = model.bodyParagraphs.map((p, idx) =>
    idx === 0 && m?.dateline ? `${m.dateline} ${p}` : p
  );
  parts.push(body.join("\n\n"));

  if (m?.moral) parts.push(m.moral);
  if (m?.signOff) parts.push(m.signOff);
  if (m?.signatureName) parts.push(m.signatureName);
  if (m?.designation) parts.push(m.designation);

  return parts.join("\n\n");
}

export function ModelWritingCard({ model }: { model: ModelWriting }) {
  const { lang } = useLanguage();
  const [copied, setCopied] = useState(false);

  const bodyWordCount = countWords(model.bodyParagraphs.join(" "));
  const sourceWordCount = model.sourceInput
    ? countWords(model.sourceInput.content)
    : 0;
  const compressionPct =
    model.layout === "precis" && sourceWordCount > 0
      ? Math.round((bodyWordCount / sourceWordCount) * 100)
      : null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildCopyText(model));
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore
    }
  };

  const m = model.metaHeader;

  return (
    <article className="writing-print-card overflow-hidden studio-bento rounded-2xl">
      {/* Prompt & Metadata Header */}
      <div className="border-b border-line bg-surface-subtle/45 px-5 py-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-[11px]">
              <span className="rounded-md border border-accent-border bg-accent-soft px-2 py-0.5 font-mono font-bold text-accent-text">
                {model.level}
              </span>
              <span className="rounded-md border border-line bg-bg px-2 py-0.5 font-mono font-semibold text-ink-muted">
                {bodyWordCount} words
              </span>
              {compressionPct !== null && (
                <span className="rounded-md border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 font-mono font-semibold text-emerald-700 dark:text-emerald-300">
                  {sourceWordCount}w → {bodyWordCount}w ({compressionPct}%)
                </span>
              )}
            </div>

            <h3 className="mt-2 text-base font-bold text-ink sm:text-lg">
              <BiText
                text={model.title}
                bnClassName="mt-0.5 text-xs sm:text-sm font-medium text-ink-muted"
              />
            </h3>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="print-hidden inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-line bg-bg px-3 text-xs font-semibold text-ink-body transition hover:border-line-strong hover:text-ink"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Model</span>
              </>
            )}
          </button>
        </div>

        {/* Exam Prompt Box */}
        <div className="mt-3 rounded-xl border border-line bg-bg px-3.5 py-2.5 text-xs leading-relaxed text-ink-body">
          <span className="font-bold uppercase tracking-wider text-accent-text">
            {lang === "bn" ? "প্রশ্ন: " : "Prompt: "}
          </span>
          <BiText text={model.prompt} inline />
        </div>

        {/* Optional Source Passage / Outline Hints / Data Table */}
        {model.sourceInput && (
          <div className="mt-3 rounded-xl border border-dashed border-line-strong bg-bg/80 p-3.5 text-xs">
            <p className="mb-1.5 font-bold uppercase tracking-wider text-ink-muted">
              {lang === "bn"
                ? model.sourceInput.label.bn
                : model.sourceInput.label.en}
            </p>
            <p className="whitespace-pre-line leading-relaxed text-ink-body">
              {model.sourceInput.content}
            </p>
          </div>
        )}
      </div>

      {/* Authentic Formatted Document Sheet */}
      <div className="p-5 sm:p-7">
        {/* ---- LAYOUT 1: BOXED NOTICE ---- */}
        {model.layout === "notice" && (
          <div className="mx-auto max-w-xl rounded-xl border-2 border-ink/70 bg-bg p-6 text-sm shadow-xs">
            <div className="text-center">
              {m?.orgName && (
                <p className="text-xs font-bold tracking-wider uppercase text-ink sm:text-sm">
                  {m.orgName}
                </p>
              )}
              <p className="mt-1.5 inline-block border-y border-line-strong px-4 py-0.5 font-mono text-xs font-bold tracking-[0.2em] text-accent-text">
                {m?.docBadge ?? "NOTICE"}
              </p>
            </div>

            {m?.date && (
              <p className="mt-4 text-xs font-medium text-ink-muted">
                Date: {m.date}
              </p>
            )}

            {m?.headline && (
              <h4 className="mt-3 text-center text-sm font-bold tracking-tight text-ink underline decoration-line-strong underline-offset-4 sm:text-base">
                {m.headline}
              </h4>
            )}

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink-body">
              {model.bodyParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-6 border-t border-line pt-3 text-xs">
              {m?.signatureName && (
                <p className="font-bold text-ink">{m.signatureName}</p>
              )}
              {m?.designation && (
                <p className="text-ink-muted">{m.designation}</p>
              )}
            </div>
          </div>
        )}

        {/* ---- LAYOUT 2: FORMAL & INFORMAL LETTERS ---- */}
        {(model.layout === "letter-formal" ||
          model.layout === "letter-informal") && (
          <div className="mx-auto max-w-2xl rounded-xl border border-line bg-bg p-6 text-sm leading-relaxed text-ink-body sm:p-7">
            {m?.senderAddress && (
              <div className="text-xs leading-snug text-ink-muted">
                {m.senderAddress.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            )}

            {m?.date && (
              <p className="mt-3 text-xs font-semibold text-ink">{m.date}</p>
            )}

            {m?.receiverAddress && (
              <div className="mt-4 text-xs leading-snug text-ink">
                {m.receiverAddress.map((line, i) => (
                  <p key={i} className={i === 0 ? "font-semibold" : ""}>
                    {line}
                  </p>
                ))}
              </div>
            )}

            {m?.subject && (
              <p className="mt-4 rounded-lg border-l-3 border-l-accent bg-accent-soft/60 px-3 py-2 text-xs font-bold text-ink">
                Subject: {m.subject}
              </p>
            )}

            {m?.salutation && (
              <p className="mt-5 font-semibold text-ink">{m.salutation}</p>
            )}

            <div className="mt-3 space-y-3.5">
              {model.bodyParagraphs.map((p, i) => (
                <p key={i} className="whitespace-pre-line">
                  {p}
                </p>
              ))}
            </div>

            <div className="mt-6 text-sm">
              {m?.signOff && <p className="text-ink-body">{m.signOff}</p>}
              {m?.signatureName && (
                <p className="mt-1 font-bold text-ink">{m.signatureName}</p>
              )}
              {m?.designation && (
                <p className="mt-0.5 text-xs text-ink-muted">{m.designation}</p>
              )}
            </div>
          </div>
        )}

        {/* ---- LAYOUT 3: WORKPLACE EMAIL ---- */}
        {model.layout === "email" && (
          <div className="mx-auto max-w-2xl overflow-hidden rounded-xl border border-line bg-bg text-sm">
            <div className="space-y-1.5 border-b border-line bg-surface-subtle/60 px-5 py-3.5 text-xs">
              <div className="flex items-center gap-2 text-ink-muted">
                <Mail className="h-3.5 w-3.5 text-accent-text" />
                <span className="w-14 font-semibold">To:</span>
                <span className="font-mono text-ink">{m?.to}</span>
              </div>
              {m?.cc && (
                <div className="flex items-center gap-2 text-ink-muted">
                  <span className="ml-5.5 w-14 font-semibold">Cc:</span>
                  <span className="font-mono text-ink-body">{m.cc}</span>
                </div>
              )}
              <div className="flex items-start gap-2 text-ink-muted">
                <span className="ml-5.5 w-14 shrink-0 font-semibold">
                  Subject:
                </span>
                <span className="font-bold text-ink">{m?.subject}</span>
              </div>
            </div>

            <div className="space-y-3.5 p-5 leading-relaxed text-ink-body sm:p-6">
              {m?.salutation && (
                <p className="font-semibold text-ink">{m.salutation}</p>
              )}
              {model.bodyParagraphs.map((p, i) => (
                <p key={i} className="whitespace-pre-line">
                  {p}
                </p>
              ))}
              <div className="border-t border-line pt-4 text-xs">
                {m?.signOff && <p className="text-ink-body">{m.signOff}</p>}
                {m?.signatureName && (
                  <p className="mt-1 text-sm font-bold text-ink">
                    {m.signatureName}
                  </p>
                )}
                {m?.designation && (
                  <p className="text-ink-muted">{m.designation}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ---- LAYOUT 4: NEWSPAPER / EVENT REPORT ---- */}
        {model.layout === "report" && (
          <div className="mx-auto max-w-2xl rounded-xl border border-line bg-bg p-6 sm:p-7">
            <div className="border-b-2 border-ink/80 pb-3 text-center">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-accent-text">
                <Newspaper className="h-3.5 w-3.5" /> Press &amp; Event Report
              </span>
              {m?.headline && (
                <h4 className="mt-1.5 text-lg font-bold leading-snug text-ink sm:text-xl">
                  {m.headline}
                </h4>
              )}
              {m?.byline && (
                <p className="mt-1 text-xs font-medium italic text-ink-muted">
                  — {m.byline}
                </p>
              )}
            </div>

            <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-ink-body">
              {model.bodyParagraphs.map((p, i) => (
                <p key={i}>
                  {i === 0 && m?.dateline && (
                    <strong className="mr-1.5 font-bold text-ink">
                      {m.dateline}
                    </strong>
                  )}
                  {p}
                </p>
              ))}
            </div>
          </div>
        )}

        {/* ---- LAYOUT 5: DIALOGUE SCRIPT ---- */}
        {model.layout === "dialogue" && (
          <div className="mx-auto max-w-2xl rounded-xl border border-line bg-bg p-5 sm:p-6">
            {m?.headline && (
              <h4 className="mb-4 border-b border-line pb-2.5 text-center text-sm font-bold text-ink sm:text-base">
                {m.headline}
              </h4>
            )}
            <div className="space-y-2.5">
              {model.bodyParagraphs.map((turn, idx) => {
                const colonIdx = turn.indexOf(":");
                const speaker =
                  colonIdx > 0 ? turn.slice(0, colonIdx).trim() : "Speaker";
                const speech =
                  colonIdx > 0 ? turn.slice(colonIdx + 1).trim() : turn;
                const isEven = idx % 2 === 0;

                return (
                  <div
                    key={idx}
                    className={`flex items-start gap-3 rounded-xl border px-3.5 py-2.5 text-sm ${
                      isEven
                        ? "border-line bg-surface"
                        : "border-accent-border/50 bg-accent-soft/35"
                    }`}
                  >
                    <span className="mt-0.5 w-20 shrink-0 font-mono text-xs font-bold text-accent-text">
                      {speaker}:
                    </span>
                    <p className="flex-1 leading-relaxed text-ink-body">
                      {speech}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ---- LAYOUT 6: DIARY ENTRY ---- */}
        {model.layout === "diary" && (
          <div className="mx-auto max-w-2xl rounded-xl border border-line bg-bg p-6 sm:p-7">
            <div className="flex items-start justify-between border-b border-dashed border-line-strong pb-3 text-xs">
              <div>
                <p className="font-bold text-ink">
                  {m?.day}, {m?.date}
                </p>
                {m?.time && (
                  <p className="mt-0.5 font-mono text-ink-muted">{m.time}</p>
                )}
              </div>
              <NotebookPen className="h-4 w-4 text-accent-text" />
            </div>

            {m?.salutation && (
              <p className="mt-4 text-sm font-semibold italic text-ink">
                {m.salutation}
              </p>
            )}

            <div className="mt-3 space-y-3.5 text-sm leading-relaxed text-ink-body">
              {model.bodyParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {m?.signatureName && (
              <p className="mt-5 font-semibold text-ink">{m.signatureName}</p>
            )}
          </div>
        )}

        {/* ---- LAYOUT 7: RESUME SHEET ---- */}
        {model.layout === "resume" && (
          <div className="mx-auto max-w-2xl rounded-xl border border-line bg-bg p-6 sm:p-7">
            <div className="border-b-2 border-ink/80 pb-3 text-center">
              {m?.headline && (
                <h4 className="text-base font-bold tracking-wide text-ink sm:text-lg">
                  {m.headline}
                </h4>
              )}
              {m?.byline && (
                <p className="mt-1 font-mono text-[11px] text-ink-muted">
                  {m.byline}
                </p>
              )}
            </div>

            <div className="mt-4 space-y-4 text-xs leading-relaxed text-ink-body sm:text-sm">
              {model.bodyParagraphs.map((block, i) => {
                const lines = block.split("\n");
                const heading = lines[0];
                const rest = lines.slice(1).join("\n");
                return (
                  <div key={i}>
                    <h5 className="border-b border-line pb-1 font-mono text-[11px] font-bold tracking-wider uppercase text-accent-text">
                      {heading}
                    </h5>
                    <p className="mt-2 whitespace-pre-line">{rest}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ---- LAYOUT 8: PRÉCIS & GENERAL PROSE (Paragraph, Essay, Process, Bio, Story, Article, Data) ---- */}
        {(model.layout === "prose" || model.layout === "precis") && (
          <div className="mx-auto max-w-2xl rounded-xl border border-line bg-bg p-6 sm:p-7">
            {m?.headline && (
              <div className="mb-4 border-b border-line pb-3 text-center">
                {model.layout === "precis" && (
                  <span className="mb-1 inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-widest text-accent-text">
                    <FileText className="h-3 w-3" /> Final 1/3rd Précis
                  </span>
                )}
                <h4 className="text-base font-bold text-ink sm:text-lg">
                  {m.headline}
                </h4>
                {m?.byline && (
                  <p className="mt-1 text-xs font-medium italic text-ink-muted">
                    {m.byline}
                  </p>
                )}
              </div>
            )}

            <div className="space-y-4 text-sm leading-[1.8] text-ink-body sm:text-[15px]">
              {model.bodyParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {model.layout === "precis" && (
              <p className="mt-4 text-right font-mono text-xs font-semibold text-ink-muted">
                (Words: {bodyWordCount})
              </p>
            )}

            {m?.moral && (
              <div className="mt-5 rounded-xl border border-accent-border bg-accent-soft/60 px-4 py-2.5 text-xs font-semibold text-accent-text">
                {m.moral}
              </div>
            )}
          </div>
        )}

        {/* Why This Model Scores Full Marks (Annotations) */}
        {model.annotations.length > 0 && (
          <div className="mt-5 rounded-xl border border-line bg-surface-subtle/40 p-4">
            <p className="mb-2 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-accent-text">
              <Sparkles className="h-3.5 w-3.5" />
              {lang === "bn"
                ? "কেন এই লেখাটি পূর্ণ নম্বর পাবে"
                : "Why This Model Scores Full Marks"}
            </p>
            <ul className="space-y-1.5 text-xs text-ink-body">
              {model.annotations.map((note, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                  <BiText text={note} bnClassName="mt-0.5 text-ink-muted" />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  );
}
