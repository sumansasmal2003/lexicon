import { NextResponse, connection } from "next/server";
import { connectDB, isMongoConfigured } from "@/lib/mongodb";
import { requireAdmin } from "@/lib/admin-auth";
import ClassInfo from "@/models/ClassInfo";
import Chapter from "@/models/Chapter";

export async function GET(req: Request) {
  await connection();
  const authError = requireAdmin(req);
  if (authError) return authError;

  if (!isMongoConfigured()) {
    return NextResponse.json(
      { ok: false, error: "MONGODB_URI is not configured in .env.local." },
      { status: 503 }
    );
  }

  try {
    await connectDB();
    const [classDocs, chapterAgg] = await Promise.all([
      ClassInfo.find({}).sort({ classLevel: 1 }).lean(),
      Chapter.aggregate<{ _id: number; count: number }>([
        { $group: { _id: "$classLevel", count: { $sum: 1 } } },
      ]),
    ]);

    const countMap = new Map(chapterAgg.map((r) => [Number(r._id), r.count]));
    const seen = new Set<number>();

    const classes = classDocs.map((c) => {
      const lvl = Number(c.classLevel);
      seen.add(lvl);
      return {
        id: String(c._id),
        classLevel: lvl,
        coverImage: c.coverImage ? String(c.coverImage) : "",
        chapterCount: countMap.get(lvl) ?? 0,
        updatedAt: c.updatedAt ? new Date(c.updatedAt).toISOString() : undefined,
      };
    });

    for (const [lvl, count] of countMap.entries()) {
      if (!seen.has(lvl)) {
        classes.push({
          id: `implicit-${lvl}`,
          classLevel: lvl,
          coverImage: "",
          chapterCount: count,
          updatedAt: undefined,
        });
      }
    }
    classes.sort((a, b) => a.classLevel - b.classLevel);

    return NextResponse.json({ ok: true, classes });
  } catch (err) {
    console.error("[GET /api/admin/textbooks/classes]", err);
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "Failed to load classes.",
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

  let body: { classLevel?: number; coverImage?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body." },
      { status: 400 }
    );
  }

  const lvl = Number(body.classLevel);
  if (!Number.isInteger(lvl) || lvl < 1 || lvl > 12) {
    return NextResponse.json(
      { ok: false, error: "classLevel must be an integer between 1 and 12." },
      { status: 400 }
    );
  }

  const coverImage = String(body.coverImage ?? "").trim().slice(0, 1200);

  try {
    await connectDB();
    const saved = await ClassInfo.findOneAndUpdate(
      { classLevel: lvl },
      { $set: { classLevel: lvl, coverImage } },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    ).lean();

    return NextResponse.json({
      ok: true,
      classInfo: {
        id: String(saved?._id),
        classLevel: lvl,
        coverImage: saved?.coverImage ? String(saved.coverImage) : "",
      },
    });
  } catch (err) {
    console.error("[POST /api/admin/textbooks/classes]", err);
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "Failed to save class.",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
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

  const lvl = Number(url.searchParams.get("classLevel"));
  if (!Number.isInteger(lvl) || lvl < 1 || lvl > 12) {
    return NextResponse.json(
      { ok: false, error: "Valid classLevel (1–12) query param is required." },
      { status: 400 }
    );
  }

  try {
    await connectDB();
    const chapterCount = await Chapter.countDocuments({ classLevel: lvl });
    if (chapterCount > 0 && url.searchParams.get("force") !== "1") {
      return NextResponse.json(
        {
          ok: false,
          error: `Class ${lvl} still has ${chapterCount} chapter(s). Delete its chapters first or pass force=1.`,
        },
        { status: 409 }
      );
    }

    await ClassInfo.deleteOne({ classLevel: lvl });
    return NextResponse.json({ ok: true, classLevel: lvl });
  } catch (err) {
    console.error("[DELETE /api/admin/textbooks/classes]", err);
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "Failed to delete class.",
      },
      { status: 500 }
    );
  }
}
