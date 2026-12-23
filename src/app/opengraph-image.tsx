import { ImageResponse } from "next/og";
import {
  LEXICON_LOGO_PATHS,
  LEXICON_LOGO_VIEWBOX,
} from "@/components/LexiconLogo";

export const alt = "Lexicon — Complete English Grammar & Writing Studio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#070707",
          color: "#fafafa",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Subtle Architectural Frame */}
        <div
          style={{
            position: "absolute",
            inset: "24px",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: "28px",
            display: "flex",
          }}
        />

        {/* Top Brand Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            zIndex: 1,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "9999px",
                backgroundColor: "#fafafa",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                width="38"
                height="38"
                viewBox={LEXICON_LOGO_VIEWBOX}
                fill="#070707"
              >
                {LEXICON_LOGO_PATHS.map((d, idx) => (
                  <path key={idx} d={d} />
                ))}
              </svg>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "30px",
                  fontWeight: 700,
                  letterSpacing: "-0.03em",
                  color: "#fafafa",
                }}
              >
                Lexicon
              </span>
              <span
                style={{
                  fontSize: "15px",
                  color: "#a1a1aa",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                Bilingual English Studio
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              padding: "10px 20px",
              borderRadius: "9999px",
              border: "1px solid rgba(255,255,255,0.18)",
              backgroundColor: "#121212",
              fontSize: "16px",
              fontWeight: 600,
              color: "#e4e4e7",
            }}
          >
            CEFR Pre-A1 → C2
          </div>
        </div>

        {/* Center Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "940px",
            zIndex: 1,
          }}
        >
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.04em",
              color: "#fafafa",
            }}
          >
            English grammar &amp; writing, engineered from first principles.
          </div>
          <div
            style={{
              fontSize: "24px",
              lineHeight: 1.4,
              color: "#a1a1aa",
            }}
          >
            60 bilingual chapters, 16 writing formats, interactive grammar labs,
            class textbooks, and Gemini AI study tools.
          </div>
        </div>

        {/* Bottom Stats Pills */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
            zIndex: 1,
          }}
        >
          <div style={{ display: "flex", gap: "16px" }}>
            {["7 Stages · 60 Chapters", "16 Writing Formats · 96 Models", "Interactive Labs & AI"].map(
              (item) => (
                <div
                  key={item}
                  style={{
                    display: "flex",
                    padding: "8px 16px",
                    borderRadius: "12px",
                    backgroundColor: "#141414",
                    border: "1px solid rgba(255,255,255,0.10)",
                    fontSize: "16px",
                    color: "#d4d4d8",
                  }}
                >
                  {item}
                </div>
              )
            )}
          </div>
          <div style={{ fontSize: "16px", color: "#71717a" }}>
            English + Bengali
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
