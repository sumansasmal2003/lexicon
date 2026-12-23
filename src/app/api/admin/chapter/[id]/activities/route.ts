import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB, isMongoConfigured } from "@/lib/mongodb";
import { requireAdmin } from "@/lib/admin-auth";
import Chapter, { ACTIVITY_TYPES } from "@/models/Chapter";
import type {
  AdminChapterActivitiesPayload,
  AdminDraftActivity,
} from "@/lib/admin-activity-types";
import type {
  SerializedActivity,
  TextbookActivityType,
} from "@/lib/textbook-types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type RawDoc = Record<string, any>;

const VALID_TYPES = new Set<string>(ACTIVITY_TYPES);

function serializeActivity(raw: RawDoc, idx: number): SerializedActivity {
  return {
    id: raw._id ? String(raw._id) : `act-${idx}`,
    type: (raw.type ?? "QA") as TextbookActivityType,
    instruction: String(raw.instruction ?? "Answer the following questions:"),
    columnHeaders: Array.isArray(raw.columnHeaders)
      ? raw.columnHeaders.map(String)
      : [],
    questions: Array.isArray(raw.questions)
      ? raw.questions.map((q: RawDoc, qi: number) => ({
          id: q._id ? String(q._id) : `q-${idx}-${qi}`,
          text: String(q.text ?? ""),
          options: Array.isArray(q.options) ? q.options.map(String) : [],
          correctAnswer: String(q.correctAnswer ?? ""),
          isTrue: typeof q.isTrue === "boolean" ? q.isTrue : undefined,
          supportingStatement: q.supportingStatement
            ? String(q.supportingStatement)
            : undefined,
          leftItem:
            q.leftItem !== undefined && q.leftItem !== null
              ? String(q.leftItem)
              : undefined,
          rightItem:
            q.rightItem !== undefined && q.rightItem !== null
              ? String(q.rightItem)
              : undefined,
        }))
      : [],
  };
}

function toDbActivityPayload(item: {
  type: string;
  instruction?: string;
  columnHeaders?: string[];
  questions?: {
    text?: string;
    options?: string[];
    correctAnswer?: string;
    isTrue?: boolean;
    supportingStatement?: string;
    leftItem?: string;
    rightItem?: string;
  }[];
}) {
  const safeType = VALID_TYPES.has(item.type) ? item.type : "QA";
  return {
    type: safeType,
    instruction: String(
      item.instruction ?? "Answer the following questions:"
    ).trim(),
    columnHeaders: Array.isArray(item.columnHeaders)
      ? item.columnHeaders.map((h) => String(h).trim()).filter(Boolean)
      : [],
    questions: (item.questions ?? []).map((q) => {
      const isTrue =
        safeType === "TRUE_FALSE"
          ? typeof q.isTrue === "boolean"
            ? q.isTrue
            : String(q.correctAnswer ?? "")
                .trim()
                .toLowerCase()
                .startsWith("t")
          : undefined;
      return {
        text: String(q.text ?? q.leftItem ?? "").trim(),
        options: Array.isArray(q.options)
          ? q.options.map((o) => String(o).trim()).filter(Boolean)
          : [],
        correctAnswer:
          safeType === "TRUE_FALSE"
            ? isTrue
              ? "True"
              : "False"
            : String(q.correctAnswer ?? q.rightItem ?? "").trim(),
        ...(isTrue !== undefined ? { isTrue } : {}),
        ...(q.supportingStatement?.trim()
          ? { supportingStatement: q.supportingStatement.trim() }
          : {}),
        ...(q.leftItem?.trim() ? { leftItem: q.leftItem.trim() } : {}),
        ...(q.rightItem?.trim() ? { rightItem: q.rightItem.trim() } : {}),
      };
    }),
  };
}

function buildPayload(doc: RawDoc): AdminChapterActivitiesPayload {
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
      activities: Array.isArray(u.activities)
        ? u.activities.map((a: RawDoc, ai: number) => serializeActivity(a, ai))
        : [],
    })),
  };
}

/** GET: Load full chapter units & their existing activities */
export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const authError = requireAdmin(req);
  if (authError) return authError;

  if (!isMongoConfigured()) {
    return NextResponse.json(
      { ok: false, error: "MONGODB_URI is not configured." },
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

    return NextResponse.json({ ok: true, chapter: buildPayload(doc) });
  } catch (err) {
    console.error("[Admin Get Chapter Activities Error]", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error
            ? err.message
            : "Failed to fetch chapter activities.",
      },
      { status: 500 }
    );
  }
}

/** POST: Save one or more extracted/edited activities into selected chapter unit(s) */
export async function POST(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const authError = requireAdmin(req);
  if (authError) return authError;

  if (!isMongoConfigured()) {
    return NextResponse.json(
      { ok: false, error: "MONGODB_URI is not configured." },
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
    mode?: "append" | "replace";
    activities: AdminDraftActivity[];
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  if (!Array.isArray(body.activities) || body.activities.length === 0) {
    return NextResponse.json(
      { ok: false, error: "Please provide at least one activity to save." },
      { status: 400 }
    );
  }

  try {
    await connectDB();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const chapter = (await Chapter.findById(id)) as any;
    if (!chapter) {
      return NextResponse.json(
        { ok: false, error: "Chapter not found." },
        { status: 404 }
      );
    }

    const unitCount = Array.isArray(chapter.units) ? chapter.units.length : 0;
    if (unitCount === 0) {
      return NextResponse.json(
        {
          ok: false,
          error: "This chapter has no units yet. Add a unit before saving activities.",
        },
        { status: 400 }
      );
    }

    // Track which units are targeted so "replace" only clears targeted units
    const touchedUnits = new Set<number>();
    for (const act of body.activities) {
      const indices =
        Array.isArray(act.targetUnitIndices) && act.targetUnitIndices.length > 0
          ? act.targetUnitIndices
          : [0];
      for (const idx of indices) {
        if (idx >= 0 && idx < unitCount) touchedUnits.add(idx);
      }
    }

    if (body.mode === "replace") {
      for (const uIdx of touchedUnits) {
        chapter.units[uIdx].activities = [];
      }
    }

    let insertedCount = 0;
    for (const act of body.activities) {
      if (!Array.isArray(act.questions) || act.questions.length === 0) continue;
      const indices =
        Array.isArray(act.targetUnitIndices) && act.targetUnitIndices.length > 0
          ? Array.from(new Set(act.targetUnitIndices))
          : [0];

      for (const uIdx of indices) {
        if (uIdx < 0 || uIdx >= unitCount) continue;
        if (!Array.isArray(chapter.units[uIdx].activities)) {
          chapter.units[uIdx].activities = [];
        }
        // Fresh object per unit so Mongoose generates distinct subdocument _ids
        chapter.units[uIdx].activities.push(toDbActivityPayload(act));
        insertedCount++;
      }
    }

    chapter.markModified("units");
    await chapter.save();

    return NextResponse.json({
      ok: true,
      insertedCount,
      touchedUnitIndices: Array.from(touchedUnits).sort((a, b) => a - b),
      chapter: buildPayload(chapter.toObject()),
    });
  } catch (err) {
    console.error("[Admin Save Activities Error]", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error
            ? err.message
            : "Failed to save activities to MongoDB.",
      },
      { status: 500 }
    );
  }
}

/** PUT: Update an existing saved activity inside a specific unit */
export async function PUT(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const authError = requireAdmin(req);
  if (authError) return authError;

  const { id } = await context.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json(
      { ok: false, error: "Invalid chapter ID." },
      { status: 400 }
    );
  }

  let body: {
    unitIndex: number;
    activityIndex: number;
    activity: SerializedActivity;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  try {
    await connectDB();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const chapter = (await Chapter.findById(id)) as any;
    if (!chapter) {
      return NextResponse.json(
        { ok: false, error: "Chapter not found." },
        { status: 404 }
      );
    }

    const unit = chapter.units?.[body.unitIndex];
    if (!unit || !unit.activities?.[body.activityIndex]) {
      return NextResponse.json(
        { ok: false, error: "Target unit or activity index not found." },
        { status: 404 }
      );
    }

    unit.activities[body.activityIndex] = toDbActivityPayload(body.activity);
    chapter.markModified("units");
    await chapter.save();

    return NextResponse.json({
      ok: true,
      chapter: buildPayload(chapter.toObject()),
    });
  } catch (err) {
    console.error("[Admin Update Activity Error]", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error ? err.message : "Failed to update activity.",
      },
      { status: 500 }
    );
  }
}

/** DELETE: Remove an existing saved activity from a specific unit */
export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const authError = requireAdmin(req);
  if (authError) return authError;

  const { id } = await context.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json(
      { ok: false, error: "Invalid chapter ID." },
      { status: 400 }
    );
  }

  const { searchParams } = new URL(req.url);
  const unitIndex = Number(searchParams.get("unitIndex"));
  const activityIndex = Number(searchParams.get("activityIndex"));

  if (!Number.isInteger(unitIndex) || !Number.isInteger(activityIndex)) {
    return NextResponse.json(
      { ok: false, error: "unitIndex and activityIndex are required." },
      { status: 400 }
    );
  }

  try {
    await connectDB();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const chapter = (await Chapter.findById(id)) as any;
    if (!chapter) {
      return NextResponse.json(
        { ok: false, error: "Chapter not found." },
        { status: 404 }
      );
    }

    const unit = chapter.units?.[unitIndex];
    if (!unit || !unit.activities?.[activityIndex]) {
      return NextResponse.json(
        { ok: false, error: "Target activity not found." },
        { status: 404 }
      );
    }

    unit.activities.splice(activityIndex, 1);
    chapter.markModified("units");
    await chapter.save();

    return NextResponse.json({
      ok: true,
      chapter: buildPayload(chapter.toObject()),
    });
  } catch (err) {
    console.error("[Admin Delete Activity Error]", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error ? err.message : "Failed to delete activity.",
      },
      { status: 500 }
    );
  }
}
