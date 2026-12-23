import { NextResponse, connection } from "next/server";
import { getWritingHubFromDb } from "@/lib/writing-db";

export async function GET() {
  await connection();
  try {
    const result = await getWritingHubFromDb();
    return NextResponse.json({
      ok: true,
      source: result.source,
      categories: result.categories,
      guides: result.guides,
      totalModels: result.totalModels,
      ...(result.error ? { warning: result.error } : {}),
    });
  } catch (err) {
    console.error("[GET /api/writing]", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error ? err.message : "Failed to load writing guides.",
      },
      { status: 500 }
    );
  }
}
