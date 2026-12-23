import { NextResponse, connection } from "next/server";
import { connectDB, isMongoConfigured } from "@/lib/mongodb";
import { checkRateLimitAsync, rateLimitResponse } from "@/lib/rate-limit";
import TestPaper from "@/models/TestPaper";

export async function GET(req: Request) {
  await connection();
  const url = new URL(req.url);
  const classLevel = url.searchParams.get("classLevel")?.trim();

  if (!isMongoConfigured()) {
    return NextResponse.json(
      { ok: false, error: "MONGODB_URI is not configured." },
      { status: 503 }
    );
  }

  try {
    await connectDB();
    const filter = classLevel ? { classLevel } : {};

    const docs = await TestPaper.find(filter)
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();

    const papers = docs.map((d) => ({
      id: String(d._id),
      title: String(d.title ?? "Untitled Paper"),
      classLevel: String(d.classLevel ?? ""),
      totalMarks: Number(d.totalMarks ?? 0),
      time: String(d.time ?? "2 Hours 30 Minutes"),
      sectionCount: Array.isArray(d.sections) ? d.sections.length : 0,
      createdAt: d.createdAt ? new Date(d.createdAt).toISOString() : undefined,
    }));

    return NextResponse.json({ ok: true, papers });
  } catch (err) {
    console.error("[GET /api/textbooks/test-papers]", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error ? err.message : "Failed to load saved papers.",
      },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  const rl = await checkRateLimitAsync(req, "save-test-paper", 20, 5 * 60_000);
  if (!rl.allowed) return rateLimitResponse(rl);

  if (!isMongoConfigured()) {
    return NextResponse.json(
      { ok: false, error: "MONGODB_URI is not configured in .env.local." },
      { status: 503 }
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let body: Record<string, any>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const title = String(body.title ?? "").trim();
  const classLevel = String(body.classLevel ?? "").trim();
  const totalMarks = Number(body.totalMarks);
  const time = String(body.time ?? "2 Hours 30 Minutes").trim();
  const sections = Array.isArray(body.sections) ? body.sections : [];

  if (!title) {
    return NextResponse.json(
      { ok: false, error: "Paper title is required." },
      { status: 400 }
    );
  }
  if (!classLevel) {
    return NextResponse.json(
      { ok: false, error: "Class level is required." },
      { status: 400 }
    );
  }
  if (!Number.isFinite(totalMarks) || totalMarks <= 0 || totalMarks > 500) {
    return NextResponse.json(
      { ok: false, error: "Total marks must be between 1 and 500." },
      { status: 400 }
    );
  }
  if (sections.length === 0) {
    return NextResponse.json(
      { ok: false, error: "Paper must contain at least one section." },
      { status: 400 }
    );
  }

  try {
    await connectDB();

    const created = await TestPaper.create({
      title: title.slice(0, 200),
      classLevel: classLevel.slice(0, 20),
      totalMarks: Math.round(totalMarks),
      time: time.slice(0, 80),
      scope:
        body.scope && typeof body.scope === "object"
          ? {
              selectedChapterIds: Array.isArray(body.scope.selectedChapterIds)
                ? body.scope.selectedChapterIds.map(String)
                : [],
              selectedUnitIndices:
                body.scope.selectedUnitIndices &&
                typeof body.scope.selectedUnitIndices === "object"
                  ? body.scope.selectedUnitIndices
                  : undefined,
            }
          : undefined,
      sections,
    });

    return NextResponse.json(
      {
        ok: true,
        id: String(created._id),
        title: created.title,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/textbooks/test-papers]", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error
            ? err.message
            : "Failed to save question paper to MongoDB.",
      },
      { status: 500 }
    );
  }
}
