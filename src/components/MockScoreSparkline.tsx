"use client";

import { useState } from "react";
import type { MockAttemptSummary } from "@/lib/mistake-store";

export function MockScoreSparkline({
  history,
}: {
  history: MockAttemptSummary[];
}) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  if (history.length === 0) return null;

  // Show chronological oldest -> newest (max 12)
  const pts = [...history].slice(0, 12).reverse();
  const avgAcc = Math.round(
    pts.reduce((s, p) => s + p.accuracyPct, 0) / pts.length
  );
  const bestAcc = Math.max(...pts.map((p) => p.accuracyPct));

  const W = 280;
  const H = 84;
  const padX = 10;
  const padY = 12;
  const innerW = W - padX * 2;
  const innerH = H - padY * 2;

  const coords = pts.map((p, i) => {
    const x =
      pts.length === 1
        ? W / 2
        : padX + (i / (pts.length - 1)) * innerW;
    const clamped = Math.max(0, Math.min(100, p.accuracyPct));
    const y = padY + (1 - clamped / 100) * innerH;
    return { x, y, item: p };
  });

  const linePath = coords
    .map((c, i) => `${i === 0 ? "M" : "L"}${c.x.toFixed(1)},${c.y.toFixed(1)}`)
    .join(" ");

  const areaPath =
    coords.length > 1
      ? `${linePath} L${coords[coords.length - 1].x.toFixed(1)},${H - padY} L${coords[0].x.toFixed(1)},${H - padY} Z`
      : "";

  const activePoint = hoverIdx !== null ? coords[hoverIdx] : coords[coords.length - 1];

  return (
    <div className="mt-3 rounded-xl border border-line bg-surface-inset p-3">
      <div className="mb-2 flex items-center justify-between gap-2 text-[11px]">
        <div className="flex items-center gap-2">
          <span className="font-mono font-bold tabular-nums text-ink">
            {activePoint.item.accuracyPct}%
          </span>
          <span className="truncate text-ink-muted">
            {activePoint.item.netScore}/{activePoint.item.maxScore}
          </span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px] text-ink-muted">
          <span>Avg {avgAcc}%</span>
          <span>Best {bestAcc}%</span>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Mock test accuracy trend sparkline"
        className="h-20 w-full overflow-visible"
      >
        <defs>
          <linearGradient id="lexicon-mono-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style={{ stopColor: "var(--spark-fill-start)" }} />
            <stop offset="100%" style={{ stopColor: "var(--spark-fill-end)" }} />
          </linearGradient>
        </defs>

        {/* Horizontal 50% and 100% guides */}
        <line
          x1={padX}
          y1={padY}
          x2={W - padX}
          y2={padY}
          stroke="var(--spark-grid)"
          strokeDasharray="3 3"
        />
        <line
          x1={padX}
          y1={padY + innerH / 2}
          x2={W - padX}
          y2={padY + innerH / 2}
          stroke="var(--spark-grid-mid)"
          strokeDasharray="3 3"
        />
        <line
          x1={padX}
          y1={H - padY}
          x2={W - padX}
          y2={H - padY}
          stroke="var(--spark-grid)"
        />

        {areaPath && <path d={areaPath} fill="url(#lexicon-mono-area)" />}
        {coords.length > 1 && (
          <path
            d={linePath}
            fill="none"
            stroke="var(--spark-stroke)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {coords.map((c, idx) => {
          const active =
            hoverIdx !== null ? hoverIdx === idx : idx === coords.length - 1;
          return (
            <circle
              key={c.item.id}
              cx={c.x}
              cy={c.y}
              r={active ? 4 : 2.5}
              fill={active ? "var(--spark-dot-active)" : "var(--spark-dot-bg)"}
              stroke="var(--spark-stroke)"
              strokeWidth={active ? 2 : 1.5}
              className="cursor-pointer transition-all"
              onMouseEnter={() => setHoverIdx(idx)}
              onMouseLeave={() => setHoverIdx(null)}
            />
          );
        })}
      </svg>
    </div>
  );
}
