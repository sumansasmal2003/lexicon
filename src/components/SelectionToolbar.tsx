"use client";

import { useEffect, useState } from "react";
import { BookA, BookmarkPlus, Copy, Volume2 } from "lucide-react";
import { appendToChapterNote } from "@/lib/study-stats";
import { speakEnglishText } from "./SpeakButton";
import { showToast } from "./StudioToast";
import { QuickDefinePopover } from "./dictionary/QuickDefinePopover";

export function SelectionToolbar({
  containerRef,
  lessonKey,
  onSaved,
}: {
  containerRef: React.RefObject<HTMLElement | null>;
  lessonKey?: string;
  onSaved?: () => void;
}) {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [selectedText, setSelectedText] = useState("");
  const [defineTarget, setDefineTarget] = useState<string | null>(null);

  useEffect(() => {
    const updateSelection = () => {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed) {
        setPos(null);
        setSelectedText("");
        return;
      }
      const text = sel.toString().trim();
      if (text.length < 2 || text.length > 500) {
        setPos(null);
        setSelectedText("");
        return;
      }
      const container = containerRef.current;
      if (!container || !sel.anchorNode || !container.contains(sel.anchorNode)) {
        setPos(null);
        return;
      }
      const rect = sel.getRangeAt(0).getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) return;

      const x = Math.max(
        118,
        Math.min(window.innerWidth - 118, rect.left + rect.width / 2)
      );
      const y = Math.max(76, rect.top - 10);
      setSelectedText(text);
      setPos({ x, y });
    };

    const onMouseUp = () => window.setTimeout(updateSelection, 10);
    const onScroll = () => setPos(null);

    document.addEventListener("mouseup", onMouseUp);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("scroll", onScroll);
    };
  }, [containerRef]);

  const canDefine = selectedText.length >= 2 && selectedText.length <= 64;

  return (
    <>
      {pos && selectedText && (
        <div
          style={{ left: pos.x, top: pos.y }}
          onMouseDown={(e) => e.preventDefault()}
          className="print-hidden studio-dock fixed z-[115] flex -translate-x-1/2 -translate-y-full items-center gap-0.5 rounded-full p-1"
        >
          {canDefine && (
            <button
              type="button"
              onClick={() => {
                setDefineTarget(selectedText);
                setPos(null);
              }}
              className="studio-btn-primary inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[11px] font-semibold transition"
            >
              <BookA className="h-3 w-3" />
              <span>Define</span>
            </button>
          )}

          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(selectedText);
                showToast("Selection copied", "success");
              } catch {
                showToast("Clipboard unavailable", "warn");
              }
              setPos(null);
            }}
            className="inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[11px] font-semibold text-ink-body transition hover:bg-tint-hover hover:text-ink"
          >
            <Copy className="h-3 w-3" />
            <span>Copy</span>
          </button>

          <button
            type="button"
            onClick={() => {
              speakEnglishText(selectedText);
              setPos(null);
            }}
            className="inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[11px] font-semibold text-ink-body transition hover:bg-tint-hover hover:text-ink"
          >
            <Volume2 className="h-3 w-3" />
            <span>Speak</span>
          </button>

          {lessonKey && (
            <button
              type="button"
              onClick={() => {
                appendToChapterNote(lessonKey, selectedText);
                showToast("Saved quote to Chapter Notes", "success");
                onSaved?.();
                window.getSelection()?.removeAllRanges();
                setPos(null);
              }}
              className="inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[11px] font-semibold text-ink-body transition hover:bg-tint-hover hover:text-ink"
            >
              <BookmarkPlus className="h-3 w-3" />
              <span>Note</span>
            </button>
          )}
        </div>
      )}

      <QuickDefinePopover
        word={defineTarget}
        onClose={() => setDefineTarget(null)}
      />
    </>
  );
}
