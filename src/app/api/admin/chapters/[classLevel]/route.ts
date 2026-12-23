import { NextResponse } from "next/server";
import { connectDB, isMongoConfigured } from "@/lib/mongodb";
import { requireAdmin } from "@/lib/admin-auth";
import Chapter from "@/models/Chapter";
import type { AdminChapterListItem } from "@/lib/admin-activity-types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type RawDoc = Record<string, any>;

export async function GET(
  req: Request,
  context: { params: Promise<{ classLevel: string }> }
) {
  const authError = requireAdmin(req);
  if (authError) return authError;

  if (!isMongoConfigured()) {
    return NextResponse.json(
      { ok: false, error: "MONGODB_URI is not configured in .env.local." },
      { status: 503 }
    );
  }

  const { classLevel } = await context.params;
  const lvl = Number(classLevel);
  if (!Number.isInteger(lvl) || lvl < 1 || lvl > 12) {
    return NextResponse.json(
      { ok: false, error: "Invalid class level." },
      { status: 400 }
    );
  }

  try {
    await connectDB();
    const docs = (await Chapter.find({ classLevel: lvl })
      .sort({ chapterNumber: 1, createdAt: 1 })
      .lean()) as RawDoc[];

    const chapters: AdminChapterListItem[] = docs.map((doc) => {
      const units = Array.isArray(doc.units) ? doc.units : [];
      return {
        id: String(doc._id),
        classLevel: Number(doc.classLevel),
        chapterNumber:
          typeof doc.chapterNumber === "number" ? doc.chapterNumber : undefined,
        title: String(doc.title ?? "Untitled Chapter"),
        author: doc.author ? String(doc.author) : undefined,
        units: units.map((u: RawDoc, idx: number) => ({
          unitIndex: idx,
          id: u._id ? String(u._id) : `u-${idx}`,
          title: String(u.title ?? `Unit ${idx + 1}`),
          paragraphCount: Array.isArray(u.paragraphs) ? u.paragraphs.length : 0,
          activityCount: Array.isArray(u.activities) ? u.activities.length : 0,
          writingCount: Array.isArray(u.writings) ? u.writings.length : 0,
        })),
      };
    });

    return NextResponse.json({ ok: true, chapters });
  } catch (err) {
    console.error("[Admin Chapters Fetch Error]", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error ? err.message : "Failed to load class chapters.",
      },
      { status: 500 }
    );
  }
}
