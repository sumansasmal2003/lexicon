import { NextResponse, connection } from "next/server";
import { connectDB, isMongoConfigured } from "@/lib/mongodb";
import { requireAdmin } from "@/lib/admin-auth";
import DeviceUser from "@/models/DeviceUser";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type RawDoc = Record<string, any>;

function computeCurrentStreak(activity: Record<string, number>): number {
  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);
  const keyOf = (d: Date) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
      d.getDate()
    ).padStart(2, "0")}`;

  if ((activity[keyOf(cursor)] ?? 0) === 0) {
    cursor.setDate(cursor.getDate() - 1);
  }

  let streak = 0;
  while ((activity[keyOf(cursor)] ?? 0) > 0) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
    if (streak > 3650) break;
  }
  return streak;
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

  const q = (url.searchParams.get("q") ?? "").trim().slice(0, 80);
  const limitParam = Number(url.searchParams.get("limit") ?? 100);
  const limit = Number.isFinite(limitParam)
    ? Math.max(1, Math.min(200, Math.floor(limitParam)))
    : 100;

  try {
    await connectDB();

    const filter = q
      ? {
          $or: [
            {
              deviceId: {
                $regex: q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                $options: "i",
              },
            },
            {
              deviceLabel: {
                $regex: q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                $options: "i",
              },
            },
          ],
        }
      : {};

    const [docs, totalCount] = await Promise.all([
      DeviceUser.find(filter).sort({ lastSeenAt: -1 }).limit(limit).lean(),
      DeviceUser.countDocuments(),
    ]);

    const nowMs = Date.now();
    const dayAgo = nowMs - 24 * 60 * 60 * 1000;
    const weekAgo = nowMs - 7 * 24 * 60 * 60 * 1000;

    let active24h = 0;
    let active7d = 0;
    let totalStudyActions = 0;
    let totalAiEvaluations = 0;

    const users = (docs as RawDoc[]).map((doc) => {
      const lastSeenMs = doc.lastSeenAt
        ? new Date(doc.lastSeenAt).getTime()
        : doc.updatedAt
          ? new Date(doc.updatedAt).getTime()
          : 0;
      if (lastSeenMs >= dayAgo) active24h += 1;
      if (lastSeenMs >= weekAgo) active7d += 1;

      const activityMap: Record<string, number> =
        doc.studyActivity && typeof doc.studyActivity === "object"
          ? (doc.studyActivity as Record<string, number>)
          : {};
      const actions = Object.values(activityMap).reduce(
        (sum, n) => sum + Math.max(0, Number(n) || 0),
        0
      );
      totalStudyActions += actions;

      const mistakesObj: Record<string, RawDoc> =
        doc.mistakes && typeof doc.mistakes === "object"
          ? (doc.mistakes as Record<string, RawDoc>)
          : {};
      const mistakeEntries = Object.values(mistakesObj);
      const dueMistakesCount = mistakeEntries.filter(
        (m) => (typeof m?.dueAt === "number" ? m.dueAt : 0) <= nowMs
      ).length;

      const evalsCount = Array.isArray(doc.writingEvaluations)
        ? doc.writingEvaluations.length
        : 0;
      totalAiEvaluations += evalsCount;

      return {
        deviceId: String(doc.deviceId),
        deviceLabel: String(doc.deviceLabel ?? "Web Browser"),
        lang: String(doc.lang ?? "both"),
        theme: String(doc.theme ?? "dark"),
        dailyGoal: Number(doc.dailyGoal ?? 5),
        examTarget:
          doc.examTarget &&
          typeof doc.examTarget === "object" &&
          doc.examTarget.name
            ? {
                name: String(doc.examTarget.name),
                date: String(doc.examTarget.date ?? ""),
              }
            : null,
        grammarCompletedCount: Array.isArray(doc.grammarCompleted)
          ? doc.grammarCompleted.length
          : 0,
        writingCompletedCount: Array.isArray(doc.writingCompleted)
          ? doc.writingCompleted.length
          : 0,
        textbookCompletedCount: Array.isArray(doc.textbookCompleted)
          ? doc.textbookCompleted.length
          : 0,
        mistakesCount: mistakeEntries.length,
        dueMistakesCount,
        mockAttemptsCount: Array.isArray(doc.mockHistory)
          ? doc.mockHistory.length
          : 0,
        notesCount:
          doc.chapterNotes && typeof doc.chapterNotes === "object"
            ? Object.keys(doc.chapterNotes).length
            : 0,
        writingDraftsCount:
          doc.writingDrafts && typeof doc.writingDrafts === "object"
            ? Object.keys(doc.writingDrafts).length
            : 0,
        writingEvalsCount: evalsCount,
        currentStreak: computeCurrentStreak(activityMap),
        totalActions: actions,
        lastSeenAt: lastSeenMs > 0 ? new Date(lastSeenMs).toISOString() : null,
        createdAt: doc.createdAt
          ? new Date(doc.createdAt).toISOString()
          : null,
      };
    });

    return NextResponse.json({
      ok: true,
      summary: {
        totalUsers: totalCount,
        returnedUsers: users.length,
        active24h,
        active7d,
        totalStudyActions,
        totalAiEvaluations,
      },
      users,
    });
  } catch (err) {
    console.error("[GET /api/admin/users]", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error
            ? err.message
            : "Failed to load synced device users.",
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

  const deviceId = (url.searchParams.get("deviceId") ?? "").trim();
  if (!deviceId) {
    return NextResponse.json(
      { ok: false, error: "deviceId query parameter is required." },
      { status: 400 }
    );
  }

  try {
    await connectDB();
    const deleted = await DeviceUser.findOneAndDelete({ deviceId }).lean();
    if (!deleted) {
      return NextResponse.json(
        { ok: false, error: "Device user not found." },
        { status: 404 }
      );
    }
    return NextResponse.json({ ok: true, deviceId });
  } catch (err) {
    console.error("[DELETE /api/admin/users]", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error ? err.message : "Failed to delete device user.",
      },
      { status: 500 }
    );
  }
}
