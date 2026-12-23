"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play, RotateCcw, Timer } from "lucide-react";
import { showToast } from "./StudioToast";

const PRESETS = [
  { key: "focus", label: "25m Focus", sec: 25 * 60 },
  { key: "short", label: "5m Break", sec: 5 * 60 },
  { key: "long", label: "15m Deep", sec: 15 * 60 },
] as const;

type PresetKey = (typeof PRESETS)[number]["key"];

function playSoftChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(523.25, ctx.currentTime);
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.6);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.62);
  } catch {
    // ignore audio block
  }
}

export function FocusTimerPill() {
  const [open, setOpen] = useState(false);
  const [preset, setPreset] = useState<PresetKey>("focus");
  const [remaining, setRemaining] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          setRunning(false);
          playSoftChime();
          showToast(
            preset === "short"
              ? "Break finished — ready to study!"
              : "Focus session complete!",
            "success"
          );
          const p = PRESETS.find((x) => x.key === preset) ?? PRESETS[0];
          return p.sec;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, preset]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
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

  const mins = String(Math.floor(remaining / 60)).padStart(2, "0");
  const secs = String(remaining % 60).padStart(2, "0");

  const selectPreset = (key: PresetKey) => {
    const found = PRESETS.find((p) => p.key === key) ?? PRESETS[0];
    setPreset(found.key);
    setRunning(false);
    setRemaining(found.sec);
  };

  return (
    <div className="print-hidden relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        title="Pomodoro focus timer"
        aria-label="Focus study timer"
        className={`inline-flex h-8 items-center gap-1.5 rounded-xl border px-2.5 font-mono text-[11px] font-semibold tabular-nums transition ${
          running
            ? "studio-btn-primary border-transparent"
            : open
              ? "border-line-strong bg-tint-active text-ink"
              : "border-line bg-surface-inset text-ink-muted hover:border-line-strong hover:text-ink"
        }`}
      >
        <Timer className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">
          {mins}:{secs}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.14 }}
            className="studio-popover absolute right-0 z-50 mt-2 w-60 rounded-2xl p-4"
          >
            <div className="grid grid-cols-3 gap-1 rounded-xl border border-line bg-surface-inset p-1">
              {PRESETS.map((p) => (
                <button
                  key={p.key}
                  type="button"
                  onClick={() => selectPreset(p.key)}
                  className={`rounded-lg py-1 text-[10.5px] font-semibold transition ${
                    preset === p.key
                      ? "bg-tint-active text-ink"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {p.label.split(" ")[0]}
                </button>
              ))}
            </div>

            <div className="my-4 text-center font-mono text-4xl font-bold tracking-tight tabular-nums text-ink">
              {mins}:{secs}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setRunning((r) => !r)}
                className="studio-btn-primary inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-xl text-xs font-semibold transition"
              >
                {running ? (
                  <>
                    <Pause className="h-3.5 w-3.5" /> Pause
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" /> Start
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setRunning(false);
                  const found =
                    PRESETS.find((p) => p.key === preset) ?? PRESETS[0];
                  setRemaining(found.sec);
                }}
                aria-label="Reset timer"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface-inset text-ink-muted transition hover:border-line-strong hover:text-ink"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
