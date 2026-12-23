import { ImageResponse } from "next/og";
import {
  LEXICON_LOGO_PATHS,
  LEXICON_LOGO_VIEWBOX,
} from "@/components/LexiconLogo";

export async function GET(
  _req: Request,
  context: { params: Promise<{ variant: string }> }
) {
  const { variant } = await context.params;
  const isMaskable = variant === "maskable-512";
  const size = variant === "192" ? 192 : 512;
  const iconSize = isMaskable ? Math.round(size * 0.56) : Math.round(size * 0.68);
  const radius = isMaskable ? 0 : Math.round(size * 0.22);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#070707",
          borderRadius: `${radius}px`,
        }}
      >
        <svg
          width={iconSize}
          height={iconSize}
          viewBox={LEXICON_LOGO_VIEWBOX}
          fill="#fafafa"
        >
          {LEXICON_LOGO_PATHS.map((d, idx) => (
            <path key={idx} d={d} />
          ))}
        </svg>
      </div>
    ),
    {
      width: size,
      height: size,
      headers: {
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    }
  );
}
