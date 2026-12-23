import { NextResponse } from "next/server";
import {
  buildPdfFilename,
  buildTestPaperPdf,
  type PdfExportMode,
  type PdfPaperInput,
} from "@/lib/test-paper-pdf";

interface PostPdfPayload {
  paper: PdfPaperInput;
  mode?: PdfExportMode;
  includeStudentHeader?: boolean;
  targetPages?: number;
}

export async function POST(req: Request) {
  let body: PostPdfPayload;
  try {
    body = (await req.json()) as PostPdfPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload for PDF generation." },
      { status: 400 }
    );
  }

  if (!body.paper || !Array.isArray(body.paper.sections)) {
    return NextResponse.json(
      { ok: false, error: "A valid paper object with sections is required." },
      { status: 400 }
    );
  }

  const mode: PdfExportMode =
    body.mode === "key" || body.mode === "combined" ? body.mode : "student";

  const targetPages =
    typeof body.targetPages === "number"
      ? body.targetPages
      : mode === "key"
        ? 0
        : 4;

  try {
    const pdfBytes = await buildTestPaperPdf(body.paper, {
      mode,
      includeStudentHeader: body.includeStudentHeader ?? true,
      targetPages,
    });

    const filename = buildPdfFilename(body.paper, mode);

    return new NextResponse(Buffer.from(pdfBytes), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("[Test Paper PDF Generation Error]", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error
            ? err.message
            : "Failed to generate PDF document.",
      },
      { status: 500 }
    );
  }
}
