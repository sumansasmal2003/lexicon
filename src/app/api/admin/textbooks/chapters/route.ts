import { NextResponse, connection } from "next/server";
import { connectDB, isMongoConfigured } from "@/lib/mongodb";
import { requireAdmin } from "@/lib/admin-auth";
import Chapter from "@/models/Chapter";
import ClassInfo from "@/models/ClassInfo";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type RawDoc = Record<string, any>;

interface UnitInput {
  title?: string;
  paragraphs?: { english?: string; bengali?: string; image?: string }[];
}

function sanitizeUnitsForCreate(rawUnits: unknown) {
  if (!Array.isArray(rawUnits) || rawUnits.length === 0) {
    return [
      {
        title: "Unit 1",
        paragraphs: [],
        activities: [],
        writings: [],
      },
    ];
  }
  return rawUnits.slice(0, 30).map((u: UnitInput, idx: number) => ({
    title: String(u?.title ?? `Unit ${idx + 1}`).trim() || `Unit ${idx + 1}`,
    paragraphs: Array.isArray(u?.paragraphs)
      ? u.paragraphs
          .filter(
            (p) =>
              String(p?.english ?? "").trim() || String(p?.bengali ?? "").trim()
          )
          .map((p) => ({
            english: String(p?.english ?? "").trim() || "—",
            bengali: String(p?.bengali ?? "").trim() || "—",
            ...(String(p?.image ?? "").trim()
              ? { image: String(p?.image ?? "").trim() }
              : {}),
          }))
      : [],
    activities: [],
    writings: [],
  }));
}

export async function GET(req: Request) {
  await connection();
  const url = new URL(req.url);
  const authError = requireAdmin(req);
  if (authError) return authError;

  if (!isMongoConfigured()) {
    return NextResponse.json(
      { ok: false, error: "MONGODB_URI is not configured in .env.local." },
      { status: 503 }
    );
  }

  const classParam = url.searchParams.get("classLevel");
  const filter: Record<string, unknown> = {};
  if (classParam) {
    const lvl = Number(classParam);
    if (!Number.isInteger(lvl) || lvl < 1 || lvl > 12) {
      return NextResponse.json(
        { ok: false, error: "Invalid classLevel parameter." },
        { status: 400 }
      );
    }
    filter.classLevel = lvl;
  }

  try {
    await connectDB();
    const docs = (await Chapter.find(filter)
      .sort({ classLevel: 1, chapterNumber: 1, createdAt: 1 })
      .lean()) as RawDoc[];

    const chapters = docs.map((doc) => {
      const units = Array.isArray(doc.units) ? doc.units : [];
      let paragraphCount = 0;
      let activityCount = 0;
      let writingCount = 0;
      for (const u of units) {
        paragraphCount += Array.isArray(u.paragraphs) ? u.paragraphs.length : 0;
        activityCount += Array.isArray(u.activities) ? u.activities.length : 0;
        writingCount += Array.isArray(u.writings) ? u.writings.length : 0;
      }
      return {
        id: String(doc._id),
        classLevel: Number(doc.classLevel),
        chapterNumber:
          typeof doc.chapterNumber === "number" ? doc.chapterNumber : undefined,
        title: String(doc.title ?? "Untitled Chapter"),
        author: doc.author ? String(doc.author) : "",
        coverImage: doc.coverImage ? String(doc.coverImage) : "",
        unitCount: units.length,
        paragraphCount,
        activityCount,
        writingCount,
        updatedAt: doc.updatedAt
          ? new Date(doc.updatedAt).toISOString()
          : undefined,
      };
    });

    return NextResponse.json({ ok: true, chapters });
  } catch (err) {
    console.error("[GET /api/admin/textbooks/chapters]", err);
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "Failed to load chapters.",
      },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  await connection();
  const authError = requireAdmin(req);
  if (authError) return authError;

  if (!isMongoConfigured()) {
    return NextResponse.json(
      { ok: false, error: "MONGODB_URI is not configured in .env.local." },
      { status: 503 }
    );
  }

  let body: {
    classLevel?: number;
    chapterNumber?: number;
    title?: string;
    author?: string;
    coverImage?: string;
    units?: UnitInput[];
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body." },
      { status: 400 }
    );
  }

  const classLevel = Number(body.classLevel);
  const title = String(body.title ?? "").trim();
  if (!Number.isInteger(classLevel) || classLevel < 1 || classLevel > 12) {
    return NextResponse.json(
      { ok: false, error: "classLevel must be an integer between 1 and 12." },
      { status: 400 }
    );
  }
  if (!title) {
    return NextResponse.json(
      { ok: false, error: "Chapter title is required." },
      { status: 400 }
    );
  }

  const chapterNumber =
    body.chapterNumber !== undefined && Number.isFinite(Number(body.chapterNumber))
      ? Math.max(1, Math.floor(Number(body.chapterNumber)))
      : undefined;

  try {
    await connectDB();

    await ClassInfo.updateOne(
      { classLevel },
      { $setOnInsert: { classLevel } },
      { upsert: true }
    );

    const created = await Chapter.create({
      classLevel,
      ...(chapterNumber !== undefined ? { chapterNumber } : {}),
      title: title.slice(0, 200),
      author: String(body.author ?? "").trim().slice(0, 140) || undefined,
      coverImage: String(body.coverImage ?? "").trim().slice(0, 1200) || undefined,
      units: sanitizeUnitsForCreate(body.units),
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
    console.error("[POST /api/admin/textbooks/chapters]", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error ? err.message : "Failed to create chapter.",
      },
      { status: 500 }
    );
  }
}
