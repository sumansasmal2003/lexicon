import { NextResponse, connection } from "next/server";
import { checkRateLimitAsync, rateLimitResponse } from "@/lib/rate-limit";
import { lookupFreeDictionary } from "@/lib/dictionary-api";

export async function GET(req: Request) {
  await connection();
  const url = new URL(req.url);
  const q = (url.searchParams.get("q") ?? "").trim();

  if (!q) {
    return NextResponse.json(
      { ok: false, error: "Query parameter ?q=<word> is required." },
      { status: 400 }
    );
  }

  const rl = await checkRateLimitAsync(req, "dictionary-lookup", 60, 60_000);
  if (!rl.allowed) return rateLimitResponse(rl);

  const result = await lookupFreeDictionary(q);
  if (!result.ok || !result.entry) {
    return NextResponse.json(
      {
        ok: false,
        entry: null,
        error: result.error,
        resolution: result.resolution,
      },
      { status: result.status }
    );
  }

  return NextResponse.json(
    { ok: true, entry: result.entry },
    {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    }
  );
}
