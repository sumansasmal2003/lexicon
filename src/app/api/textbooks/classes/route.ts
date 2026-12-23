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
      classes: data.classes,
      counts: {
        classes: data.classes.length,
        standaloneWritings: data.globalWritings.length,
      },
    });
  } catch (err) {
    console.error("[Textbooks Classes Error]", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error ? err.message : "Failed to load textbook classes.",
      },
      { status: 500 }
    );
  }
}
