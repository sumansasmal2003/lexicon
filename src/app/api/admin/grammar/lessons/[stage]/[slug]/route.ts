import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import {
  getGrammarLessonFromDb,
  updateGrammarLessonInDb,
} from "@/lib/grammar-db";
import type {
  LessonSection,
  LocalizedText,
  PracticeQuestion,
} from "@/curriculum/types";

export async function GET(
  req: Request,
  context: { params: Promise<{ stage: string; slug: string }> }
) {
  const authError = requireAdmin(req);
  if (authError) return authError;

  const { stage, slug } = await context.params;
  const result = await getGrammarLessonFromDb(stage, slug);
  if (!result.lesson) {
    return NextResponse.json(
      { ok: false, error: `Chapter "${stage}/${slug}" not found.` },
      { status: 404 }
    );
  }
  return NextResponse.json({
    ok: true,
    source: result.source,
    lesson: result.lesson,
  });
}

export async function PUT(
  req: Request,
  context: { params: Promise<{ stage: string; slug: string }> }
) {
  const authError = requireAdmin(req);
  if (authError) return authError;

  const { stage, slug } = await context.params;

  let body: {
    title?: LocalizedText;
    subtitle?: LocalizedText;
    cefr?: string;
    sections?: LessonSection[];
    drill?: PracticeQuestion[];
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body." },
      { status: 400 }
    );
  }

  if (body.sections !== undefined && !Array.isArray(body.sections)) {
    return NextResponse.json(
      { ok: false, error: "sections must be an array." },
      { status: 400 }
    );
  }
  if (body.drill !== undefined && !Array.isArray(body.drill)) {
    return NextResponse.json(
      { ok: false, error: "drill must be an array." },
      { status: 400 }
    );
  }

  const res = await updateGrammarLessonInDb(stage, slug, body);
  if (!res.ok) {
    return NextResponse.json(res, { status: 400 });
  }
  return NextResponse.json(res);
}
