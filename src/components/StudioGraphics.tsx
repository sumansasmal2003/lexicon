import React from "react";

export type StudioGraphicVariant =
  | "grammar"
  | "writing"
  | "textbooks"
  | "dictionary"
  | "labs"
  | "checker"
  | "mock"
  | "cheatsheet"
  | "mistakes"
  | "notfound";

/**
 * Architectural Monochrome Orbital Graphic for the Homepage Hero backdrop.
 * Subtle concentric hairlines, drafting crosshairs, and floating bilingual glyph tokens
 * that stay whisper-quiet behind the headline in both Light and Obsidian Dark themes.
 */
export function HeroOrbitalGraphic({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 1200 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="mx-auto h-full w-full max-w-6xl text-ink"
      >
        <defs>
          <radialGradient id="lexHeroFade" cx="50%" cy="38%" r="54%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.16" />
            <stop offset="55%" stopColor="currentColor" stopOpacity="0.06" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="lexBeam" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
            <stop offset="50%" stopColor="currentColor" stopOpacity="0.22" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Soft monochrome halo */}
        <ellipse cx="600" cy="190" rx="420" ry="180" fill="url(#lexHeroFade)" />

        {/* Concentric Architectural Orbital Arcs */}
        <circle
          cx="600"
          cy="210"
          r="195"
          stroke="currentColor"
          strokeOpacity="0.075"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle
          cx="600"
          cy="210"
          r="295"
          stroke="currentColor"
          strokeOpacity="0.06"
          strokeWidth="1"
        />
        <circle
          cx="600"
          cy="210"
          r="410"
          stroke="currentColor"
          strokeOpacity="0.045"
          strokeWidth="1"
          strokeDasharray="2 8"
        />

        {/* Horizontal & Vertical Drafting Hairlines */}
        <line
          x1="80"
          y1="210"
          x2="1120"
          y2="210"
          stroke="url(#lexBeam)"
          strokeWidth="1"
        />
        <line
          x1="600"
          y1="14"
          x2="600"
          y2="460"
          stroke="currentColor"
          strokeOpacity="0.045"
          strokeWidth="1"
        />

        {/* Registration Crosshair Ticks */}
        {[
          [190, 210],
          [305, 210],
          [895, 210],
          [1010, 210],
          [600, 15],
        ].map(([x, y], i) => (
          <g key={i} stroke="currentColor" strokeOpacity="0.22" strokeWidth="1">
            <line x1={x - 5} y1={y} x2={x + 5} y2={y} />
            <line x1={x} y1={y - 5} x2={x} y2={y + 5} />
          </g>
        ))}

        {/* Left Architectural Typographic Cluster (Desktop) */}
        <g className="studio-float-slow" opacity="0.9">
          <rect
            x="92"
            y="84"
            width="112"
            height="72"
            rx="14"
            stroke="currentColor"
            strokeOpacity="0.11"
            strokeWidth="1"
            fill="currentColor"
            fillOpacity="0.02"
          />
          <text
            x="112"
            y="124"
            fill="currentColor"
            fillOpacity="0.22"
            fontSize="24"
            fontWeight="700"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            Aa
          </text>
          <text
            x="156"
            y="122"
            fill="currentColor"
            fillOpacity="0.16"
            fontSize="16"
            fontWeight="600"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            অ
          </text>
          <line
            x1="112"
            y1="138"
            x2="184"
            y2="138"
            stroke="currentColor"
            strokeOpacity="0.14"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="204" cy="120" r="3" fill="currentColor" fillOpacity="0.24" />
          <path
            d="M207 120 H268 L294 146"
            stroke="currentColor"
            strokeOpacity="0.1"
            strokeWidth="1"
          />
        </g>

        {/* Bottom-Left Syntax Node Card */}
        <g opacity="0.85">
          <rect
            x="136"
            y="290"
            width="138"
            height="56"
            rx="12"
            stroke="currentColor"
            strokeOpacity="0.1"
            strokeWidth="1"
            fill="currentColor"
            fillOpacity="0.018"
          />
          <text
            x="154"
            y="314"
            fill="currentColor"
            fillOpacity="0.2"
            fontSize="10"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
            letterSpacing="1.2"
          >
            S + V + O
          </text>
          <line
            x1="154"
            y1="328"
            x2="252"
            y2="328"
            stroke="currentColor"
            strokeOpacity="0.11"
            strokeWidth="1.5"
            strokeDasharray="16 5"
            strokeLinecap="round"
          />
        </g>

        {/* Right Architectural Drafting Card (Nib & CEFR Scale) */}
        <g className="studio-float-slow-alt" opacity="0.9">
          <rect
            x="996"
            y="78"
            width="116"
            height="76"
            rx="14"
            stroke="currentColor"
            strokeOpacity="0.11"
            strokeWidth="1"
            fill="currentColor"
            fillOpacity="0.02"
          />
          <text
            x="1014"
            y="104"
            fill="currentColor"
            fillOpacity="0.2"
            fontSize="10"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
            letterSpacing="1.4"
          >
            PRE-A1 → C2
          </text>
          {/* Mini stepped progress bars */}
          <rect x="1014" y="118" width="12" height="18" rx="3" fill="currentColor" fillOpacity="0.1" />
          <rect x="1032" y="114" width="12" height="22" rx="3" fill="currentColor" fillOpacity="0.14" />
          <rect x="1050" y="108" width="12" height="28" rx="3" fill="currentColor" fillOpacity="0.18" />
          <rect x="1068" y="102" width="12" height="34" rx="3" fill="currentColor" fillOpacity="0.24" />
          <circle cx="996" cy="116" r="3" fill="currentColor" fillOpacity="0.24" />
          <path
            d="M993 116 H932 L906 142"
            stroke="currentColor"
            strokeOpacity="0.1"
            strokeWidth="1"
          />
        </g>

        {/* Bottom-Right Phonetic & Grammar Mark */}
        <g opacity="0.85">
          <rect
            x="928"
            y="292"
            width="136"
            height="56"
            rx="12"
            stroke="currentColor"
            strokeOpacity="0.1"
            strokeWidth="1"
            fill="currentColor"
            fillOpacity="0.018"
          />
          <text
            x="946"
            y="316"
            fill="currentColor"
            fillOpacity="0.22"
            fontSize="11"
            fontWeight="600"
            fontFamily="ui-monospace, monospace"
          >
            /ˈlek.sɪ.kən/
          </text>
          <text
            x="946"
            y="334"
            fill="currentColor"
            fillOpacity="0.14"
            fontSize="10"
            fontFamily="ui-monospace, monospace"
          >
            60 CH · 16 WR
          </text>
        </g>

        {/* Orbital Satellite Dots */}
        <circle cx="405" cy="210" r="3.5" fill="currentColor" fillOpacity="0.18" />
        <circle cx="795" cy="210" r="3.5" fill="currentColor" fillOpacity="0.18" />
        <circle cx="470" cy="64" r="2.5" fill="currentColor" fillOpacity="0.2" />
        <circle cx="730" cy="64" r="2.5" fill="currentColor" fillOpacity="0.2" />
      </svg>
    </div>
  );
}

/**
 * Architectural Corner Registration Ticks — adds subtle print-drafting precision to studio headers.
 */
export function StudioCornerTicks({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 select-none text-ink ${className}`}
    >
      <span className="absolute left-3.5 top-3.5 h-2.5 w-2.5 border-l border-t border-current opacity-20" />
      <span className="absolute right-3.5 top-3.5 h-2.5 w-2.5 border-r border-t border-current opacity-20" />
      <span className="absolute bottom-3.5 left-3.5 h-2.5 w-2.5 border-b border-l border-current opacity-20" />
      <span className="absolute bottom-3.5 right-3.5 h-2.5 w-2.5 border-b border-r border-current opacity-20" />
    </div>
  );
}

/**
 * Minimalist Editorial Section Divider with a geometric diamond nib ornament matching Lexicon's logo.
 */
export function StudioSectionDivider({
  label,
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden={label ? undefined : true}
      className={`flex items-center gap-3 text-ink-muted ${className}`}
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-line-strong to-line-strong" />
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="h-3.5 w-3.5 shrink-0 text-ink opacity-55"
      >
        <path d="M12 2L17 11L12.6 19.5V12.6L13.8 11.4L12 9.6L10.2 11.4L11.4 12.6V19.5L7 11Z" />
      </svg>
      {label && (
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink-muted">
          {label}
        </span>
      )}
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-line-strong to-line-strong" />
    </div>
  );
}

/**
 * Bespoke Monochrome Architectural SVG Illustrations for each Lexicon Studio Page Header.
 * Rendered as right-aligned watermark artwork inside `relative overflow-hidden` bento headers.
 */
export function StudioPageGraphic({
  variant,
  className = "",
}: {
  variant: StudioGraphicVariant;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none text-ink ${className}`}
    >
      {variant === "grammar" && (
        <svg viewBox="0 0 280 200" fill="none" className="h-full w-full">
          {/* Syntax Tree & Clause Blueprint */}
          <rect x="18" y="18" width="244" height="164" rx="18" stroke="currentColor" strokeOpacity="0.08" strokeDasharray="4 5" />
          {/* Root Node */}
          <rect x="108" y="34" width="64" height="24" rx="8" stroke="currentColor" strokeOpacity="0.28" fill="currentColor" fillOpacity="0.05" />
          <text x="140" y="50" textAnchor="middle" fill="currentColor" fillOpacity="0.45" fontSize="9.5" fontWeight="700" fontFamily="ui-monospace, monospace">
            CLAUSE
          </text>
          {/* Branches */}
          <path d="M140 58 V76 M68 76 H212 M68 76 V94 M140 76 V94 M212 76 V94" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.2" />
          {/* S / V / O Nodes */}
          {[
            { x: 40, label: "SUBJ" },
            { x: 112, label: "VERB" },
            { x: 184, label: "OBJ" },
          ].map((node) => (
            <g key={node.label}>
              <rect x={node.x} y="94" width="56" height="24" rx="8" stroke="currentColor" strokeOpacity="0.24" fill="currentColor" fillOpacity="0.04" />
              <text x={node.x + 28} y="110" textAnchor="middle" fill="currentColor" fillOpacity="0.4" fontSize="9" fontWeight="700" fontFamily="ui-monospace, monospace">
                {node.label}
              </text>
            </g>
          ))}
          {/* Bottom modifier arc */}
          <path d="M68 118 C68 152, 212 152, 212 118" stroke="currentColor" strokeOpacity="0.14" strokeWidth="1.2" strokeDasharray="3 4" />
          <circle cx="140" cy="143" r="4" fill="currentColor" fillOpacity="0.24" />
          <line x1="60" y1="164" x2="220" y2="164" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1" />
        </svg>
      )}

      {variant === "writing" && (
        <svg viewBox="0 0 280 200" fill="none" className="h-full w-full">
          {/* Editorial Drafting Sheet */}
          <rect x="42" y="18" width="144" height="164" rx="14" stroke="currentColor" strokeOpacity="0.18" fill="currentColor" fillOpacity="0.025" />
          <line x1="64" y1="46" x2="132" y2="46" stroke="currentColor" strokeOpacity="0.28" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="64" y1="64" x2="164" y2="64" stroke="currentColor" strokeOpacity="0.13" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="64" y1="78" x2="152" y2="78" stroke="currentColor" strokeOpacity="0.13" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="64" y1="92" x2="160" y2="92" stroke="currentColor" strokeOpacity="0.13" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="64" y="108" width="98" height="32" rx="6" stroke="currentColor" strokeOpacity="0.14" strokeDasharray="3 3" />
          <line x1="64" y1="156" x2="118" y2="156" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1.5" strokeLinecap="round" />
          {/* Geometric Fountain Pen Nib Accent */}
          <g transform="translate(174 36) rotate(24)">
            <path
              d="M36 6 L60 48 L38.5 88 V52 L44 46.5 L36 38.5 L28 46.5 L33.5 52 V88 L12 48 Z"
              fill="currentColor"
              fillOpacity="0.18"
              stroke="currentColor"
              strokeOpacity="0.32"
              strokeWidth="1.2"
            />
            <circle cx="36" cy="46.5" r="3" fill="currentColor" fillOpacity="0.35" />
          </g>
          {/* Ink flow curve */}
          <path d="M164 146 Q192 162 232 146 T262 152" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      )}

      {variant === "textbooks" && (
        <svg viewBox="0 0 280 200" fill="none" className="h-full w-full">
          {/* Isometric Stacked Open Books */}
          <g stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round">
            {/* Bottom Book */}
            <path d="M44 138 L140 166 L236 138 L236 154 L140 182 L44 154 Z" fill="currentColor" fillOpacity="0.05" strokeOpacity="0.2" />
            <path d="M44 138 L140 110 L236 138 L140 166 Z" fill="currentColor" fillOpacity="0.03" strokeOpacity="0.18" />
            {/* Middle Book */}
            <path d="M52 106 L140 132 L228 106 L228 122 L140 148 L52 122 Z" fill="currentColor" fillOpacity="0.06" strokeOpacity="0.22" />
            <path d="M52 106 L140 80 L228 106 L140 132 Z" fill="currentColor" fillOpacity="0.03" strokeOpacity="0.2" />
            {/* Top Open Spread */}
            <path d="M58 64 L138 88 V116 L58 92 Z" fill="currentColor" fillOpacity="0.07" strokeOpacity="0.28" />
            <path d="M222 64 L142 88 V116 L222 92 Z" fill="currentColor" fillOpacity="0.04" strokeOpacity="0.28" />
            <line x1="140" y1="88" x2="140" y2="118" strokeOpacity="0.35" strokeWidth="1.5" />
            {/* Page text lines */}
            <line x1="74" y1="78" x2="122" y2="92" strokeOpacity="0.16" />
            <line x1="74" y1="88" x2="114" y2="100" strokeOpacity="0.12" />
            <line x1="158" y1="92" x2="206" y2="78" strokeOpacity="0.16" />
            <line x1="166" y1="100" x2="206" y2="88" strokeOpacity="0.12" />
          </g>
          {/* Floating Class Badge Nodes */}
          <circle cx="140" cy="34" r="16" stroke="currentColor" strokeOpacity="0.18" strokeDasharray="3 3" />
          <text x="140" y="38" textAnchor="middle" fill="currentColor" fillOpacity="0.35" fontSize="9" fontWeight="700" fontFamily="ui-monospace, monospace">
            1–12
          </text>
        </svg>
      )}

      {variant === "dictionary" && (
        <svg viewBox="0 0 280 200" fill="none" className="h-full w-full">
          {/* Layered A-Z Index Cards */}
          <rect x="64" y="24" width="164" height="122" rx="14" stroke="currentColor" strokeOpacity="0.1" fill="currentColor" fillOpacity="0.015" />
          <rect x="46" y="40" width="164" height="122" rx="14" stroke="currentColor" strokeOpacity="0.16" fill="currentColor" fillOpacity="0.025" />
          <rect x="28" y="56" width="164" height="122" rx="14" stroke="currentColor" strokeOpacity="0.26" fill="currentColor" fillOpacity="0.04" />

          {/* Index Tab Letter Chips */}
          <rect x="228" y="34" width="26" height="22" rx="6" stroke="currentColor" strokeOpacity="0.22" fill="currentColor" fillOpacity="0.06" />
          <text x="241" y="49" textAnchor="middle" fill="currentColor" fillOpacity="0.45" fontSize="10" fontWeight="700" fontFamily="ui-monospace, monospace">A</text>
          <rect x="228" y="64" width="26" height="22" rx="6" stroke="currentColor" strokeOpacity="0.16" />
          <text x="241" y="79" textAnchor="middle" fill="currentColor" fillOpacity="0.3" fontSize="10" fontWeight="700" fontFamily="ui-monospace, monospace">M</text>
          <rect x="228" y="94" width="26" height="22" rx="6" stroke="currentColor" strokeOpacity="0.12" />
          <text x="241" y="109" textAnchor="middle" fill="currentColor" fillOpacity="0.25" fontSize="10" fontWeight="700" fontFamily="ui-monospace, monospace">Z</text>

          {/* Front Card Typography */}
          <text x="46" y="96" fill="currentColor" fillOpacity="0.34" fontSize="28" fontWeight="700" fontFamily="ui-sans-serif, system-ui, sans-serif">
            Aa
          </text>
          <text x="92" y="94" fill="currentColor" fillOpacity="0.24" fontSize="11" fontFamily="ui-monospace, monospace">
            /ˈwɜːd/
          </text>
          <line x1="46" y1="116" x2="170" y2="116" stroke="currentColor" strokeOpacity="0.18" strokeWidth="2" strokeLinecap="round" />
          <line x1="46" y1="132" x2="154" y2="132" stroke="currentColor" strokeOpacity="0.12" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="46" y1="146" x2="132" y2="146" stroke="currentColor" strokeOpacity="0.12" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )}

      {variant === "labs" && (
        <svg viewBox="0 0 280 200" fill="none" className="h-full w-full">
          {/* Interactive Kinetic Orbit & Swap Matrix */}
          <circle cx="140" cy="100" r="74" stroke="currentColor" strokeOpacity="0.1" strokeDasharray="4 5" />
          <circle cx="140" cy="100" r="46" stroke="currentColor" strokeOpacity="0.18" />
          {/* Tense Timeline Axis */}
          <line x1="34" y1="100" x2="246" y2="100" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.2" />
          <circle cx="66" cy="100" r="6" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeOpacity="0.35" />
          <circle cx="140" cy="100" r="9" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeOpacity="0.45" />
          <circle cx="214" cy="100" r="6" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeOpacity="0.35" />
          {/* Active <-> Passive Swap Arcs */}
          <path d="M88 64 Q140 24 192 64" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.3" />
          <path d="M186 64 L193 64 L190 57" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M192 136 Q140 176 88 136" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.3" />
          <path d="M94 136 L87 136 L90 143" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          {/* Waveform Bars */}
          {[0, 1, 2, 3, 4].map((i) => {
            const heights = [12, 22, 16, 26, 10];
            return (
              <rect
                key={i}
                x={226 + i * 7}
                y={40 - heights[i] / 2}
                width="3.5"
                height={heights[i]}
                rx="2"
                fill="currentColor"
                fillOpacity="0.22"
              />
            );
          })}
          <text x="66" y="122" textAnchor="middle" fill="currentColor" fillOpacity="0.28" fontSize="8.5" fontFamily="ui-monospace, monospace">PAST</text>
          <text x="140" y="124" textAnchor="middle" fill="currentColor" fillOpacity="0.38" fontSize="8.5" fontWeight="700" fontFamily="ui-monospace, monospace">NOW</text>
          <text x="214" y="122" textAnchor="middle" fill="currentColor" fillOpacity="0.28" fontSize="8.5" fontFamily="ui-monospace, monospace">NEXT</text>
        </svg>
      )}

      {variant === "checker" && (
        <svg viewBox="0 0 280 200" fill="none" className="h-full w-full">
          {/* Diagnostic Reticle & Syntax Diff Scanner */}
          <rect x="28" y="34" width="224" height="132" rx="16" stroke="currentColor" strokeOpacity="0.16" fill="currentColor" fillOpacity="0.02" />
          {/* Scanner Line */}
          <line x1="28" y1="86" x2="252" y2="86" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.2" strokeDasharray="6 4" />
          {/* Sentence Token Chips */}
          <rect x="46" y="54" width="44" height="20" rx="6" stroke="currentColor" strokeOpacity="0.2" />
          <rect x="98" y="54" width="54" height="20" rx="6" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeOpacity="0.34" />
          <rect x="160" y="54" width="68" height="20" rx="6" stroke="currentColor" strokeOpacity="0.2" />
          {/* Correction arrow & verified badge */}
          <path d="M125 74 V104" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.2" />
          <rect x="76" y="106" width="128" height="36" rx="10" stroke="currentColor" strokeOpacity="0.26" fill="currentColor" fillOpacity="0.045" />
          <circle cx="96" cy="124" r="8" stroke="currentColor" strokeOpacity="0.35" />
          <path d="M92.5 124 L95 126.5 L99.5 121.5" stroke="currentColor" strokeOpacity="0.48" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="112" y1="120" x2="188" y2="120" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" strokeLinecap="round" />
          <line x1="112" y1="130" x2="164" y2="130" stroke="currentColor" strokeOpacity="0.14" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )}

      {variant === "mock" && (
        <svg viewBox="0 0 280 200" fill="none" className="h-full w-full">
          {/* Chronograph Dial + CBT Bubble Grid */}
          <circle cx="106" cy="102" r="64" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1.2" />
          <circle cx="106" cy="102" r="52" stroke="currentColor" strokeOpacity="0.1" strokeDasharray="2 6" />
          <path d="M106 38 A64 64 0 0 1 170 102" stroke="currentColor" strokeOpacity="0.36" strokeWidth="2.5" strokeLinecap="round" />
          {/* Crown + Clock Hands */}
          <rect x="96" y="26" width="20" height="8" rx="3" stroke="currentColor" strokeOpacity="0.26" />
          <line x1="106" y1="102" x2="106" y2="66" stroke="currentColor" strokeOpacity="0.36" strokeWidth="2" strokeLinecap="round" />
          <line x1="106" y1="102" x2="134" y2="102" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="106" cy="102" r="4" fill="currentColor" fillOpacity="0.38" />
          {/* Right CBT Answer Grid */}
          {[0, 1, 2, 3].map((row) => (
            <g key={row}>
              {[0, 1, 2].map((col) => {
                const filled = (row === 0 && col === 1) || (row === 1 && col === 2) || (row === 2 && col === 0) || (row === 3 && col === 1);
                return (
                  <circle
                    key={col}
                    cx={202 + col * 20}
                    cy={64 + row * 24}
                    r="6"
                    fill={filled ? "currentColor" : "none"}
                    fillOpacity={filled ? 0.24 : 0}
                    stroke="currentColor"
                    strokeOpacity={filled ? 0.42 : 0.16}
                  />
                );
              })}
            </g>
          ))}
        </svg>
      )}

      {variant === "cheatsheet" && (
        <svg viewBox="0 0 280 200" fill="none" className="h-full w-full">
          {/* Terminal Rule Cards & Curly Braces */}
          <rect x="36" y="26" width="208" height="148" rx="16" stroke="currentColor" strokeOpacity="0.16" fill="currentColor" fillOpacity="0.025" />
          <line x1="36" y1="54" x2="244" y2="54" stroke="currentColor" strokeOpacity="0.12" />
          <circle cx="56" cy="40" r="3" fill="currentColor" fillOpacity="0.24" />
          <circle cx="68" cy="40" r="3" fill="currentColor" fillOpacity="0.16" />
          <circle cx="80" cy="40" r="3" fill="currentColor" fillOpacity="0.1" />
          <text x="58" y="108" fill="currentColor" fillOpacity="0.24" fontSize="34" fontWeight="600" fontFamily="ui-monospace, monospace">
            {"{"}
          </text>
          <line x1="90" y1="84" x2="190" y2="84" stroke="currentColor" strokeOpacity="0.26" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="90" y1="102" x2="174" y2="102" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="90" y1="120" x2="184" y2="120" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="90" y1="138" x2="146" y2="138" stroke="currentColor" strokeOpacity="0.12" strokeWidth="1.6" strokeLinecap="round" />
          <text x="200" y="108" fill="currentColor" fillOpacity="0.24" fontSize="34" fontWeight="600" fontFamily="ui-monospace, monospace">
            {"}"}
          </text>
        </svg>
      )}

      {variant === "mistakes" && (
        <svg viewBox="0 0 280 200" fill="none" className="h-full w-full">
          {/* SM-2 Spaced Repetition Retention Curve */}
          <line x1="34" y1="162" x2="250" y2="162" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.2" />
          <line x1="34" y1="32" x2="34" y2="162" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.2" />
          {/* Horizontal Retention Guide Lines */}
          <line x1="34" y1="68" x2="250" y2="68" stroke="currentColor" strokeOpacity="0.08" strokeDasharray="3 4" />
          <line x1="34" y1="114" x2="250" y2="114" stroke="currentColor" strokeOpacity="0.08" strokeDasharray="3 4" />
          {/* Progressive Memory Recall Arcs (1d -> 3d -> 6d -> 14d) */}
          <path
            d="M34 52 Q58 128 84 126 L84 50 Q116 98 148 92 L148 48 Q194 74 242 54"
            stroke="currentColor"
            strokeOpacity="0.34"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {[
            { x: 84, y: 50, lbl: "1d" },
            { x: 148, y: 48, lbl: "6d" },
            { x: 242, y: 54, lbl: "14d" },
          ].map((pt) => (
            <g key={pt.lbl}>
              <circle cx={pt.x} cy={pt.y} r="4.5" fill="currentColor" fillOpacity="0.32" />
              <text x={pt.x} y="178" textAnchor="middle" fill="currentColor" fillOpacity="0.32" fontSize="9.5" fontFamily="ui-monospace, monospace">
                {pt.lbl}
              </text>
            </g>
          ))}
        </svg>
      )}

      {variant === "notfound" && (
        <svg viewBox="0 0 280 180" fill="none" className="h-full w-full">
          {/* Unbound Compass & Broken Orbit */}
          <circle cx="140" cy="90" r="68" stroke="currentColor" strokeOpacity="0.12" strokeDasharray="6 6" />
          <circle cx="140" cy="90" r="42" stroke="currentColor" strokeOpacity="0.18" />
          <line x1="56" y1="90" x2="224" y2="90" stroke="currentColor" strokeOpacity="0.1" />
          <line x1="140" y1="14" x2="140" y2="166" stroke="currentColor" strokeOpacity="0.1" />
          <polygon points="140,46 150,90 140,134 130,90" stroke="currentColor" strokeOpacity="0.26" fill="currentColor" fillOpacity="0.06" />
        </svg>
      )}
    </div>
  );
}

/**
 * Compact 64x64 Corner Watermark Line-Art for Homepage Workspace Hub Cards.
 */
export function WorkspaceCardArt({
  kind,
}: {
  kind: "textbooks" | "writing" | "mock" | "cheatsheet";
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 80 80"
      fill="none"
      className="pointer-events-none absolute -bottom-2 -right-2 h-20 w-20 select-none text-ink opacity-[0.07] transition-all duration-300 group-hover:scale-105 group-hover:opacity-[0.13]"
    >
      {kind === "textbooks" && (
        <g stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
          <path d="M12 24 L40 34 V66 L12 56 Z" />
          <path d="M68 24 L40 34 V66 L68 56 Z" />
          <path d="M20 18 L40 25 L60 18" strokeOpacity="0.6" />
        </g>
      )}
      {kind === "writing" && (
        <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M40 10 L58 40 L42 68 V44 L46 40 L40 34 L34 40 L38 44 V68 L22 40 Z" />
          <line x1="14" y1="70" x2="66" y2="70" strokeOpacity="0.55" />
        </g>
      )}
      {kind === "mock" && (
        <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <circle cx="40" cy="44" r="24" />
          <line x1="34" y1="14" x2="46" y2="14" />
          <line x1="40" y1="44" x2="40" y2="28" />
          <line x1="40" y1="44" x2="53" y2="44" />
        </g>
      )}
      {kind === "cheatsheet" && (
        <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <rect x="12" y="16" width="56" height="48" rx="10" />
          <path d="M24 34 L32 40 L24 46" />
          <line x1="38" y1="46" x2="54" y2="46" />
        </g>
      )}
    </svg>
  );
}
