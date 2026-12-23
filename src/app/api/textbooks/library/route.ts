import { NextResponse, connection } from "next/server";
import { getTextbooksHubData } from "@/lib/textbooks";

export async function GET() {
  await connection();
  try {
    const data = await getTextbooksHubData();
    if (!data.connected) {
      return NextResponse.json(
        { ok: false, error: data.error ?? "Database unavailable" },
        { status: 503 }
      );
    }
    return NextResponse.json({
      ok: true,
      writings: data.globalWritings,
    });
  } catch (err) {
    console.error("[Textbooks Library Error]", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error
            ? err.message
            : "Failed to load standalone writings.",
      },
      { status: 500 }
    );
  }
}
