import type { SVGProps } from "react";

export const LEXICON_LOGO_VIEWBOX = "0 0 100 100";

export const LEXICON_LOGO_PATHS = [
  // Floating geometric fountain-pen nib with breather diamond & slit
  "M50 10.5L56.8 22.8L50.85 34L50.85 24.4L52.4 22.8L50 20.4L47.6 22.8L49.15 24.4L49.15 34L43.2 22.8Z",
  // Left inner page with angled page-fold highlight cut
  "M23.5 22.5L41.2 33.2L48.5 42.5L48.5 86.2L36.8 73.2L23.5 65.2L23.5 34.6L36.4 42.4L37.7 40.2L23.5 31.6Z",
  // Right inner page (exact horizontal mirror)
  "M76.5 22.5L58.8 33.2L51.5 42.5L51.5 86.2L63.2 73.2L76.5 65.2L76.5 34.6L63.6 42.4L62.3 40.2L76.5 31.6Z",
  // Left outer cover wing
  "M14 28L20.6 32L20.6 67L35 75.7L47.2 89.2L14 69.2Z",
  // Right outer cover wing (exact horizontal mirror)
  "M86 28L79.4 32L79.4 67L65 75.7L52.8 89.2L86 69.2Z",
] as const;

interface LexiconLogoMarkProps extends Omit<SVGProps<SVGSVGElement>, "viewBox"> {
  decorative?: boolean;
  label?: string;
}

export function LexiconLogoMark({
  className = "h-5 w-5",
  decorative = true,
  label = "Lexicon logo",
  ...props
}: LexiconLogoMarkProps) {
  return (
    <svg
      viewBox={LEXICON_LOGO_VIEWBOX}
      fill="currentColor"
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : label}
      className={className}
      {...props}
    >
      {LEXICON_LOGO_PATHS.map((d, idx) => (
        <path key={idx} d={d} />
      ))}
    </svg>
  );
}

const BADGE_SIZES = {
  xs: { box: "h-7 w-7", mark: "h-4 w-4" },
  sm: { box: "h-8 w-8", mark: "h-[18px] w-[18px]" },
  md: { box: "h-9 w-9", mark: "h-5 w-5" },
  lg: { box: "h-12 w-12", mark: "h-7 w-7" },
} as const;

export function LexiconLogoBadge({
  size = "sm",
  className = "",
  markClassName = "",
}: {
  size?: keyof typeof BADGE_SIZES;
  className?: string;
  markClassName?: string;
}) {
  const s = BADGE_SIZES[size];
  return (
    <span
      className={`studio-btn-primary flex shrink-0 items-center justify-center rounded-full ${s.box} ${className}`}
    >
      <LexiconLogoMark className={`${s.mark} ${markClassName}`} />
    </span>
  );
}
