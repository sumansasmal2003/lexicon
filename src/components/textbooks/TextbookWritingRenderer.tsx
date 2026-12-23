"use client";

import React, { useMemo, useState } from "react";
import {
  Check,
  Copy,
  Eye,
  EyeOff,
  FileText,
  NotebookPen,
  PenTool,
  Users,
} from "lucide-react";
import type {
  SerializedDbWriting,
  SerializedFamilyMember,
} from "@/lib/textbook-types";

const WRITING_TYPE_LABELS: Record<SerializedDbWriting["type"], string> = {
  PARAGRAPH: "Paragraph",
  STORY: "Story Writing",
  NOTICE: "Notice",
  FAMILY_CHART: "Family Chart",
  FORMAL_LETTER: "Formal Letter",
  INFORMAL_LETTER: "Informal Letter",
  PROCESS: "Process Writing",
  DIARY: "Diary Entry",
  DIALOGUE: "Dialogue",
  SUMMARY: "Summary / Précis",
};

function countWords(text: string): number {
  const t = text.trim();
  return t ? t.split(/\s+/).length : 0;
}

/**
 * Renders FAMILY_CHART grouped cleanly by generation using parentId & partnerId.
 */
function FamilyTreeChart({ members }: { members: SerializedFamilyMember[] }) {
  const generations = useMemo(() => {
    const byId = new Map(members.map((m) => [m.id, m]));
    const depthMemo = new Map<string, number>();

    const getDepth = (id: string, visiting = new Set<string>()): number => {
      if (depthMemo.has(id)) return depthMemo.get(id)!;
      if (visiting.has(id)) return 0;
      visiting.add(id);
      const node = byId.get(id);
      if (!node) return 0;
      if (node.parentId && byId.has(node.parentId)) {
        const d = 1 + getDepth(node.parentId, visiting);
        depthMemo.set(id, d);
        return d;
      }
      if (node.partnerId && byId.has(node.partnerId)) {
        const partner = byId.get(node.partnerId)!;
        if (partner.parentId && byId.has(partner.parentId)) {
          const d = 1 + getDepth(partner.parentId, visiting);
          depthMemo.set(id, d);
          return d;
        }
      }
      depthMemo.set(id, 0);
      return 0;
    };

    const grouped = new Map<number, SerializedFamilyMember[]>();
    for (const m of members) {
      const d = getDepth(m.id);
      const list = grouped.get(d) ?? [];
      list.push(m);
      grouped.set(d, list);
    }

    return {
      byId,
      levels: Array.from(grouped.entries()).sort((a, b) => a[0] - b[0]),
    };
  }, [members]);

  return (
    <div className="rounded-xl border border-line bg-bg p-4">
      <p className="mb-3 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-accent-text">
        <Users className="h-3.5 w-3.5" />
        Family Tree Chart
      </p>

      <div className="space-y-4">
        {generations.levels.map(([depth, nodes], lvlIdx) => (
          <div key={depth} className="space-y-2">
            {generations.levels.length > 1 && (
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                Generation {lvlIdx + 1}
              </p>
            )}
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {nodes.map((m) => {
                const parent = m.parentId
                  ? generations.byId.get(m.parentId)
                  : undefined;
                const partner = m.partnerId
                  ? generations.byId.get(m.partnerId)
                  : undefined;

                return (
                  <div
                    key={m.id}
                    className="rounded-xl border border-line bg-surface p-3 text-xs shadow-2xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-bold text-ink">{m.name}</p>
                      {m.relation && (
                        <span className="shrink-0 rounded-md bg-accent-soft px-2 py-0.5 text-[10px] font-semibold text-accent-text">
                          {m.relation}
                        </span>
                      )}
                    </div>
                    {m.details && (
                      <p className="mt-1.5 leading-relaxed text-ink-body">
                        {m.details}
                      </p>
                    )}
                    {(parent || partner) && (
                      <div className="mt-2 flex flex-wrap gap-1.5 border-t border-line pt-2 text-[10.5px] text-ink-muted">
                        {parent && (
                          <span className="rounded bg-bg px-1.5 py-0.5">
                            Child of: <strong className="text-ink">{parent.name}</strong>
                          </span>
                        )}
                        {partner && (
                          <span className="rounded bg-bg px-1.5 py-0.5">
                            Spouse: <strong className="text-ink">{partner.name}</strong>
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TextbookWritingRenderer({
  writing,
  defaultOpen = false,
  forceRevealAll = false,
  anchorId,
}: {
  writing: SerializedDbWriting;
  defaultOpen?: boolean;
  forceRevealAll?: boolean;
  anchorId?: string;
}) {
  const [localShowAnswer, setLocalShowAnswer] = useState(defaultOpen);
  const [practiceOpen, setPracticeOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState(false);

  const showAnswer = forceRevealAll || localShowAnswer;
  const d = writing.data;
  const isNotice = writing.type === "NOTICE";
  const isLetter =
    writing.type === "FORMAL_LETTER" || writing.type === "INFORMAL_LETTER";
  const isDialogue = writing.type === "DIALOGUE";
  const isDiary = writing.type === "DIARY";

  const modelWordCount = writing.modelAnswer
    ? countWords(writing.modelAnswer)
    : 0;
  const draftWordCount = countWords(draft);

  const dialogueLines = useMemo(() => {
    if (!isDialogue || !writing.modelAnswer) return null;
    const rawLines = writing.modelAnswer
      .split(/\n+/)
      .map((l) => l.trim())
      .filter(Boolean);
    const hasSpeakers = rawLines.some((l) => /^[^:]{1,28}:/.test(l));
    return hasSpeakers ? rawLines : null;
  }, [isDialogue, writing.modelAnswer]);

  const handleCopy = async () => {
    if (!writing.modelAnswer) return;
    try {
      await navigator.clipboard.writeText(writing.modelAnswer);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore
    }
  };

  return (
    <article
      id={anchorId}
      className="chapter-print-card scroll-mt-32 overflow-hidden studio-bento rounded-2xl"
    >
      {/* Header */}
      <div className="border-b border-line bg-surface-subtle/50 px-5 py-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 text-[11px]">
            <span className="rounded-md border border-accent-border bg-accent-soft px-2 py-0.5 font-mono font-bold text-accent-text">
              {WRITING_TYPE_LABELS[writing.type] ?? writing.type}
            </span>
            {d?.wordLimit && (
              <span className="rounded-md border border-line bg-bg px-2 py-0.5 font-mono font-medium text-ink-muted">
                Limit: {d.wordLimit}
              </span>
            )}
            {modelWordCount > 0 && (
              <span className="rounded-md border border-line bg-bg px-2 py-0.5 font-mono text-ink-muted">
                Model: {modelWordCount} words
              </span>
            )}
          </div>

          <div className="print-hidden flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPracticeOpen((v) => !v)}
              aria-pressed={practiceOpen}
              className={`inline-flex h-8 items-center gap-1 rounded-lg border px-2.5 text-[11px] font-semibold transition ${
                practiceOpen
                  ? "border-accent-border bg-accent-soft text-accent-text"
                  : "border-line bg-bg text-ink-body hover:border-line-strong hover:text-ink"
              }`}
            >
              <PenTool className="h-3 w-3" />
              Practice
            </button>

            {writing.modelAnswer && (
              <>
                {showAnswer && (
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex h-8 items-center gap-1 rounded-lg border border-line bg-bg px-2.5 text-[11px] font-semibold text-ink-body transition hover:border-line-strong hover:text-ink"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-500" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy
                      </>
                    )}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setLocalShowAnswer((v) => !v)}
                  aria-pressed={showAnswer}
                  className={`inline-flex h-8 items-center gap-1 rounded-lg border px-2.5 text-[11px] font-semibold transition ${
                    showAnswer
                      ? "border-accent-border bg-accent-soft text-accent-text"
                      : "border-line bg-bg text-ink-body hover:border-line-strong hover:text-ink"
                  }`}
                >
                  {showAnswer ? (
                    <>
                      <EyeOff className="h-3 w-3" />
                      Hide Model
                    </>
                  ) : (
                    <>
                      <Eye className="h-3 w-3" />
                      View Model
                    </>
                  )}
                </button>
              </>
            )}
          </div>
        </div>

        {writing.title && (
          <h3 className="mt-2.5 text-base font-bold text-ink">
            {writing.title}
          </h3>
        )}
        <p className="mt-1.5 text-sm leading-relaxed text-ink-body">
          {writing.question}
        </p>
      </div>

      {/* Prompt Aids + Practice Pad + Model Answer */}
      <div className="space-y-4 p-5">
        {d?.hints && d.hints.length > 0 && (
          <div className="rounded-xl border border-line bg-bg p-3.5 text-xs">
            <p className="mb-2 font-bold uppercase tracking-wider text-ink-muted">
              Hints / Points
            </p>
            <div className="flex flex-wrap gap-1.5">
              {d.hints.map((h, i) => (
                <span
                  key={i}
                  className="rounded-lg border border-line bg-surface px-2.5 py-1 text-ink-body"
                >
                  {h}
                </span>
              ))}
            </div>
          </div>
        )}

        {d?.passage && (
          <div className="rounded-xl border border-dashed border-line-strong bg-bg p-4 text-xs leading-relaxed text-ink-body">
            <p className="mb-1.5 font-bold uppercase tracking-wider text-ink-muted">
              Source Passage
            </p>
            <p className="whitespace-pre-line">{d.passage}</p>
          </div>
        )}

        {((d?.characters && d.characters.length > 0) || d?.setting) && (
          <div className="flex flex-wrap gap-3 rounded-xl border border-line bg-bg px-3.5 py-2.5 text-xs text-ink-body">
            {d?.characters && d.characters.length > 0 && (
              <span>
                <strong className="text-ink">Characters:</strong>{" "}
                {d.characters.join(", ")}
              </span>
            )}
            {d?.setting && (
              <span>
                <strong className="text-ink">Setting:</strong> {d.setting}
              </span>
            )}
          </div>
        )}

        {d?.familyMembers && d.familyMembers.length > 0 && (
          <FamilyTreeChart members={d.familyMembers} />
        )}

        {/* Quick Practice Scratchpad */}
        {practiceOpen && (
          <div className="print-hidden rounded-xl border border-accent-border bg-accent-soft/25 p-4">
            <div className="mb-2 flex items-center justify-between gap-2 text-xs">
              <span className="font-bold text-accent-text">
                Your Practice Draft
              </span>
              <span className="font-mono font-semibold text-ink-muted">
                {draftWordCount} words
                {d?.wordLimit ? ` · target: ${d.wordLimit}` : ""}
              </span>
            </div>
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              rows={6}
              placeholder="Write your own attempt here before comparing with the model answer..."
              className="w-full rounded-xl border border-line bg-surface p-3 text-sm leading-relaxed text-ink outline-none placeholder:text-ink-muted focus:border-accent-border"
            />
          </div>
        )}

        {/* Formatted Model Answer */}
        {showAnswer && writing.modelAnswer && (
          <div
            className={`rounded-xl border bg-bg p-5 text-sm leading-relaxed text-ink-body sm:p-6 ${
              isNotice
                ? "border-2 border-ink-muted/65"
                : "border-line"
            }`}
          >
            {/* Notice Header */}
            {isNotice && (d?.senderAddress || d?.subject || d?.date) && (
              <div className="mb-4 border-b border-line pb-3 text-center">
                {d.senderAddress && (
                  <p className="text-xs font-bold uppercase tracking-wider text-ink">
                    {d.senderAddress}
                  </p>
                )}
                <p className="mt-1 inline-block border-y border-line-strong px-3 py-0.5 font-mono text-[11px] font-bold tracking-[0.2em] text-accent-text">
                  NOTICE
                </p>
                {d.date && (
                  <p className="mt-2.5 text-left text-xs text-ink-muted">
                    Date: {d.date}
                  </p>
                )}
                {d.subject && (
                  <p className="mt-2 text-sm font-bold text-ink underline underline-offset-4">
                    {d.subject}
                  </p>
                )}
              </div>
            )}

            {/* Letter Header */}
            {isLetter &&
              (d?.senderAddress ||
                d?.date ||
                d?.receiverAddress ||
                d?.subject ||
                d?.salutation) && (
                <div className="mb-4 space-y-2 border-b border-line pb-3 text-xs">
                  {d.senderAddress && (
                    <p className="whitespace-pre-line text-ink-muted">
                      {d.senderAddress}
                    </p>
                  )}
                  {d.date && <p className="font-semibold text-ink">{d.date}</p>}
                  {d.receiverAddress && (
                    <p className="whitespace-pre-line font-medium text-ink">
                      {d.receiverAddress}
                    </p>
                  )}
                  {d.subject && (
                    <p className="rounded-lg border-l-3 border-l-accent bg-accent-soft/60 px-2.5 py-1.5 font-bold text-ink">
                      Subject: {d.subject}
                    </p>
                  )}
                  {d.salutation && (
                    <p className="pt-1 text-sm font-semibold text-ink">
                      {d.salutation}
                    </p>
                  )}
                </div>
              )}

            {/* Diary Header */}
            {isDiary && (d?.date || d?.salutation) && (
              <div className="mb-4 flex items-center justify-between border-b border-dashed border-line-strong pb-2.5 text-xs">
                <div>
                  {d.date && <p className="font-bold text-ink">{d.date}</p>}
                  {d.salutation && (
                    <p className="mt-0.5 italic text-ink-muted">
                      {d.salutation}
                    </p>
                  )}
                </div>
                <NotebookPen className="h-4 w-4 text-accent-text" />
              </div>
            )}

            {!isNotice && !isLetter && !isDiary && (
              <p className="mb-3 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-accent-text">
                <FileText className="h-3.5 w-3.5" />
                Model Answer
              </p>
            )}

            {/* Dialogue Turn Layout vs. Standard Prose */}
            {dialogueLines ? (
              <div className="space-y-2">
                {dialogueLines.map((line, idx) => {
                  const colonIdx = line.indexOf(":");
                  if (colonIdx <= 0 || colonIdx > 28) {
                    return (
                      <p key={idx} className="leading-relaxed">
                        {line}
                      </p>
                    );
                  }
                  const speaker = line.slice(0, colonIdx).trim();
                  const speech = line.slice(colonIdx + 1).trim();
                  return (
                    <div
                      key={idx}
                      className={`flex items-start gap-3 rounded-xl border px-3.5 py-2.5 text-sm ${
                        idx % 2 === 0
                          ? "border-line bg-surface"
                          : "border-accent-border/40 bg-accent-soft/30"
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
            ) : (
              <div className="whitespace-pre-line leading-[1.85] text-ink-body">
                {writing.modelAnswer}
              </div>
            )}

            {/* Letter / Notice / Diary Sign-Off */}
            {(isLetter || isNotice || isDiary) &&
              (d?.closing || d?.senderName || (isNotice && d?.salutation)) && (
                <div className="mt-5 border-t border-line pt-3 text-xs">
                  {d?.closing && <p className="text-ink-body">{d.closing}</p>}
                  {d?.senderName && (
                    <p className="mt-1 font-bold text-ink">{d.senderName}</p>
                  )}
                  {isNotice && d?.salutation && (
                    <p className="text-ink-muted">{d.salutation}</p>
                  )}
                </div>
              )}
          </div>
        )}
      </div>
    </article>
  );
}
