import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import {
  getWritingGuideFromDb,
  updateWritingGuideInDb,
} from "@/lib/writing-db";
import type { WritingGuidePatch } from "@/lib/writing-types";

const ARRAY_KEYS: (keyof WritingGuidePatch)[] = [
  "examTags",
  "blueprint",
  "procedure",
  "phraseBank",
  "dos",
  "donts",
  "rubric",
  "models",
  "checklist",
  "practicePrompts",
];

export async function GET(
  req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const authError = requireAdmin(req);
  if (authError) return authError;

  const { slug } = await context.params;
  const result = await getWritingGuideFromDb(slug);
  if (!result.guide) {
    return NextResponse.json(
      { ok: false, error: `Writing guide "${slug}" not found.` },
      { status: 404 }
    );
  }
  return NextResponse.json({
    ok: true,
    source: result.source,
    guide: result.guide,
  });
}

export async function PUT(
  req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const authError = requireAdmin(req);
  if (authError) return authError;

  const { slug } = await context.params;

  let body: WritingGuidePatch;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body." },
      { status: 400 }
    );
  }

  for (const key of ARRAY_KEYS) {
    if (body[key] !== undefined && !Array.isArray(body[key])) {
      return NextResponse.json(
        { ok: false, error: `${String(key)} must be an array.` },
        { status: 400 }
      );
    }
  }

  const res = await updateWritingGuideInDb(slug, body);
  if (!res.ok) {
    return NextResponse.json(res, { status: 400 });
  }
  return NextResponse.json(res);
}
