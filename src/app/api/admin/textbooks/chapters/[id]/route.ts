import { NextResponse, connection } from "next/server";
import mongoose from "mongoose";
import { connectDB, isMongoConfigured } from "@/lib/mongodb";
import { requireAdmin } from "@/lib/admin-auth";
import Chapter from "@/models/Chapter";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type RawDoc = Record<string, any>;

interface EditableUnitInput {
  id?: string;
  title?: string;
  paragraphs?: { english?: string; bengali?: string; image?: string }[];
}

export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  await connection();
  const authError = requireAdmin(req);
  if (authError) return authError;

  if (!isMongoConfigured()) {
    return NextResponse.json(
      { ok: false, error: "MONGODB_URI is not configured in .env.local." },
      { status: 503 }
    );
  }

  const { id } = await context.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json(
      { ok: false, error: "Invalid chapter ID." },
      { status: 400 }
    );
  }

  try {
    await connectDB();
    const doc = (await Chapter.findById(id).lean()) as RawDoc | null;
    if (!doc) {
      return NextResponse.json(
        { ok: false, error: "Chapter not found." },
        { status: 404 }
      );
    }

    const units = Array.isArray(doc.units)
      ? doc.units.map((u: RawDoc, idx: number) => ({
          id: u._id ? String(u._id) : `u-${idx}`,
          title: String(u.title ?? `Unit ${idx + 1}`),
          paragraphs: Array.isArray(u.paragraphs)
            ? u.paragraphs.map((p: RawDoc) => ({
                english: String(p.english ?? ""),
                bengali: String(p.bengali ?? ""),
                image: p.image ? String(p.image) : "",
              }))
            : [],
          activityCount: Array.isArray(u.activities) ? u.activities.length : 0,
          writingCount: Array.isArray(u.writings) ? u.writings.length : 0,
        }))
      : [];

    return NextResponse.json({
      ok: true,
      chapter: {
        id: String(doc._id),
        classLevel: Number(doc.classLevel),
        chapterNumber:
          typeof doc.chapterNumber === "number" ? doc.chapterNumber : undefined,
        title: String(doc.title ?? ""),
        author: doc.author ? String(doc.author) : "",
        coverImage: doc.coverImage ? String(doc.coverImage) : "",
        units,
      },
    });
  } catch (err) {
    console.error("[GET /api/admin/textbooks/chapters/[id]]", err);
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "Failed to load chapter.",
      },
      { status: 500 }
    );
  }
}

export async function PUT(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  await connection();
  const authError = requireAdmin(req);
  if (authError) return authError;

  if (!isMongoConfigured()) {
    return NextResponse.json(
      { ok: false, error: "MONGODB_URI is not configured in .env.local." },
      { status: 503 }
    );
  }

  const { id } = await context.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json(
      { ok: false, error: "Invalid chapter ID." },
      { status: 400 }
    );
  }

  let body: {
    classLevel?: number;
    chapterNumber?: number | null;
    title?: string;
    author?: string;
    coverImage?: string;
    units?: EditableUnitInput[];
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body." },
      { status: 400 }
    );
  }

  try {
    await connectDB();
    const doc = await Chapter.findById(id);
    if (!doc) {
      return NextResponse.json(
        { ok: false, error: "Chapter not found." },
        { status: 404 }
      );
    }

    if (body.classLevel !== undefined) {
      const lvl = Number(body.classLevel);
      if (!Number.isInteger(lvl) || lvl < 1 || lvl > 12) {
        return NextResponse.json(
          { ok: false, error: "classLevel must be 1–12." },
          { status: 400 }
        );
      }
      doc.classLevel = lvl;
    }

    if (body.chapterNumber !== undefined) {
      doc.chapterNumber =
        body.chapterNumber === null || !Number.isFinite(Number(body.chapterNumber))
          ? undefined
          : Math.max(1, Math.floor(Number(body.chapterNumber)));
    }

    if (typeof body.title === "string" && body.title.trim()) {
      doc.title = body.title.trim().slice(0, 200);
    }
    if (body.author !== undefined) {
      doc.author = String(body.author).trim().slice(0, 140) || undefined;
    }
    if (body.coverImage !== undefined) {
      doc.coverImage = String(body.coverImage).trim().slice(0, 1200) || undefined;
    }

    // Merge incoming units while preserving existing activities & writings on matched units
    if (Array.isArray(body.units)) {
      const existingUnits = (Array.isArray(doc.units) ? doc.units : []) as RawDoc[];
      const existingById = new Map<string, RawDoc>();
      existingUnits.forEach((u, idx) => {
        existingById.set(u._id ? String(u._id) : `u-${idx}`, u);
      });

      const nextUnits = body.units.slice(0, 30).map((u, idx) => {
        const matched = (u.id ? existingById.get(u.id) : undefined) ?? existingUnits[idx];
        const paragraphs = Array.isArray(u.paragraphs)
          ? u.paragraphs
              .filter(
                (p) =>
                  String(p?.english ?? "").trim() ||
                  String(p?.bengali ?? "").trim()
              )
              .map((p) => ({
                english: String(p?.english ?? "").trim() || "—",
                bengali: String(p?.bengali ?? "").trim() || "—",
                ...(String(p?.image ?? "").trim()
                  ? { image: String(p?.image ?? "").trim() }
                  : {}),
              }))
          : [];

        return {
          ...(matched?._id ? { _id: matched._id } : {}),
          title: String(u.title ?? `Unit ${idx + 1}`).trim() || `Unit ${idx + 1}`,
          paragraphs,
          activities: Array.isArray(matched?.activities) ? matched.activities : [],
          writings: Array.isArray(matched?.writings) ? matched.writings : [],
        };
      });

      doc.units = nextUnits;
      doc.markModified("units");
    }

    await doc.save();

    return NextResponse.json({
      ok: true,
      id: String(doc._id),
      title: doc.title,
      unitCount: Array.isArray(doc.units) ? doc.units.length : 0,
    });
  } catch (err) {
    console.error("[PUT /api/admin/textbooks/chapters/[id]]", err);
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "Failed to update chapter.",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  await connection();
  const authError = requireAdmin(req);
  if (authError) return authError;

  if (!isMongoConfigured()) {
    return NextResponse.json(
      { ok: false, error: "MONGODB_URI is not configured in .env.local." },
      { status: 503 }
    );
  }

  const { id } = await context.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json(
      { ok: false, error: "Invalid chapter ID." },
      { status: 400 }
    );
  }

  try {
    await connectDB();
    const deleted = await Chapter.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json(
        { ok: false, error: "Chapter not found." },
        { status: 404 }
      );
    }
    return NextResponse.json({ ok: true, id });
  } catch (err) {
    console.error("[DELETE /api/admin/textbooks/chapters/[id]]", err);
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "Failed to delete chapter.",
      },
      { status: 500 }
    );
  }
}
