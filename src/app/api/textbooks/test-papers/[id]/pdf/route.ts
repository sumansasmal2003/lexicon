import { NextResponse } from "next/server";
import { getTestPaperDetail } from "@/lib/textbooks";
import {
  buildPdfFilename,
  buildTestPaperPdf,
  type PdfExportMode,
} from "@/lib/test-paper-pdf";

export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const { searchParams } = new URL(req.url);
  const rawMode = searchParams.get("mode");
  const mode: PdfExportMode =
    rawMode === "key" || rawMode === "combined" ? rawMode : "student";
  const inline = searchParams.get("inline") === "1";
  const rawTarget = searchParams.get("targetPages");
  const targetPages =
    rawTarget !== null && Number.isFinite(Number(rawTarget))
      ? Number(rawTarget)
      : mode === "key"
        ? 0
        : 4;

  const data = await getTestPaperDetail(id);
  if (!data.connected) {
    return NextResponse.json(
      { ok: false, error: data.error ?? "Database unavailable." },
      { status: 503 }
    );
  }
  if (!data.paper) {
    return NextResponse.json(
      { ok: false, error: "Test paper not found." },
      { status: 404 }
    );
  }

  try {
    const pdfBytes = await buildTestPaperPdf(data.paper, {
      mode,
      includeStudentHeader: true,
      targetPages,
    });
    const filename = buildPdfFilename(data.paper, mode);

    return new NextResponse(Buffer.from(pdfBytes), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `${inline ? "inline" : "attachment"}; filename="${filename}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("[Saved Test Paper PDF Error]", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error
            ? err.message
            : "Failed to build question paper PDF.",
      },
      { status: 500 }
    );
  }
}
