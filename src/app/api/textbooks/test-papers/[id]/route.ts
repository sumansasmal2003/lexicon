import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB, isMongoConfigured } from "@/lib/mongodb";
import { requireAdmin } from "@/lib/admin-auth";
import { getTestPaperDetail } from "@/lib/textbooks";
import TestPaper from "@/models/TestPaper";

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json(
      { ok: false, error: "Invalid paper ID." },
      { status: 400 }
    );
  }

  try {
    const res = await getTestPaperDetail(id);
    if (!res.connected) {
      return NextResponse.json(
        { ok: false, error: res.error ?? "Database unavailable." },
        { status: 503 }
      );
    }
    if (!res.paper) {
      return NextResponse.json(
        { ok: false, error: "Test paper not found." },
        { status: 404 }
      );
    }
    return NextResponse.json({ ok: true, paper: res.paper });
  } catch (err) {
    console.error("[GET /api/textbooks/test-papers/[id]]", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error ? err.message : "Failed to load test paper.",
      },
      { status: 500 }
    );
  }
}

export async function PATCH(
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
      { ok: false, error: "Invalid paper ID." },
      { status: 400 }
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let body: Record<string, any>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body." },
      { status: 400 }
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const update: Record<string, any> = {};
  if (typeof body.title === "string" && body.title.trim()) {
    update.title = body.title.trim().slice(0, 200);
  }
  if (typeof body.time === "string" && body.time.trim()) {
    update.time = body.time.trim().slice(0, 80);
  }
  if (body.totalMarks !== undefined) {
    const marks = Number(body.totalMarks);
    if (!Number.isFinite(marks) || marks <= 0 || marks > 500) {
      return NextResponse.json(
        { ok: false, error: "Total marks must be between 1 and 500." },
        { status: 400 }
      );
    }
    update.totalMarks = Math.round(marks);
  }
  if (Array.isArray(body.sections)) {
    update.sections = body.sections;
  }

  if (Object.keys(update).length === 0) {
    return NextResponse.json(
      { ok: false, error: "No valid fields to update." },
      { status: 400 }
    );
  }

  try {
    await connectDB();
    const updated = await TestPaper.findByIdAndUpdate(
      id,
      { $set: update },
      { new: true }
    ).lean();

    if (!updated) {
      return NextResponse.json(
        { ok: false, error: "Test paper not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      ok: true,
      paper: {
        id: String(updated._id),
        title: String(updated.title),
        time: String(updated.time),
        totalMarks: Number(updated.totalMarks),
      },
    });
  } catch (err) {
    console.error("[PATCH /api/textbooks/test-papers/[id]]", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error ? err.message : "Failed to update test paper.",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(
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
      { ok: false, error: "Invalid paper ID." },
      { status: 400 }
    );
  }

  try {
    await connectDB();
    const deleted = await TestPaper.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json(
        { ok: false, error: "Test paper not found." },
        { status: 404 }
      );
    }
    return NextResponse.json({ ok: true, id });
  } catch (err) {
    console.error("[DELETE /api/textbooks/test-papers/[id]]", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error ? err.message : "Failed to delete test paper.",
      },
      { status: 500 }
    );
  }
}
