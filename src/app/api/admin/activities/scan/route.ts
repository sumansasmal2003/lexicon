import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB, isMongoConfigured } from "@/lib/mongodb";
import { requireAdmin } from "@/lib/admin-auth";
import { checkRateLimitAsync, rateLimitResponse } from "@/lib/rate-limit";

export const maxDuration = 60;
import {
  generateAiJson,
  isAiConfigured,
  type AiInlineImage,
} from "@/lib/ai";
import Chapter, { ACTIVITY_TYPES } from "@/models/Chapter";
import type {
  SerializedQuestion,
  TextbookActivityType,
} from "@/lib/textbook-types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type RawDoc = Record<string, any>;

const VALID_TYPES = new Set<string>(ACTIVITY_TYPES);

interface ScanRequestBody {
  chapterId: string;
  unitIndices?: number[];
  images: {
    name?: string;
    mimeType: string;
    base64: string;
  }[];
}

interface RawScannedActivity {
  detectedLabel?: string;
  type?: string;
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
}

interface RawScanOutput {
  activities?: RawScannedActivity[];
}

function coerceActivityType(raw?: string): TextbookActivityType {
  const upper = (raw ?? "")
    .trim()
    .toUpperCase()
    .replace(/[\s-]+/g, "_");
  if (VALID_TYPES.has(upper)) {
    return upper as TextbookActivityType;
  }
  if (upper.includes("TRUE") || upper.includes("FALSE")) return "TRUE_FALSE";
  if (upper.includes("MCQ") || upper.includes("CHOICE")) return "MCQ";
  if (upper.includes("WORD") && upper.includes("BOX")) return "WORD_BOX";
  if (upper.includes("BLANK") || upper.includes("FILL")) return "FILL_BLANKS";
  if (upper.includes("MATCH")) return "MATCHING";
  if (upper.includes("CAUSE")) return "CAUSE_EFFECT";
  if (upper.includes("CHART") || upper.includes("TABLE")) return "CHART_FILL";
  if (upper.includes("CATEG") || upper.includes("CLASSIF")) return "CATEGORIZE";
  if (upper.includes("REARRANGE") || upper.includes("ORDER")) return "REARRANGE";
  if (upper.includes("CIRCLE")) return "UNDERLINE_CIRCLE";
  if (upper.includes("UNDERLINE")) return "UNDERLINE";
  return "QA";
}

function buildChapterReferenceContext(
  doc: RawDoc,
  unitIndices: number[]
): string {
  const units = Array.isArray(doc.units) ? doc.units : [];
  const selectedBlocks: string[] = [];
  const fallbackBlocks: string[] = [];

  units.forEach((u: RawDoc, idx: number) => {
    const header = `=== UNIT ${idx + 1}: ${String(u.title ?? `Unit ${idx + 1}`)} ===`;
    const paras = Array.isArray(u.paragraphs) ? u.paragraphs : [];
    const text = paras
      .map((p: RawDoc) => String(p.english ?? "").trim())
      .filter(Boolean)
      .join("\n\n");

    if (!text) return;
    const block = `${header}\n${text}`;
    fallbackBlocks.push(block);
    if (unitIndices.includes(idx)) {
      selectedBlocks.push(block);
    }
  });

  // Prioritize selected units first, then include remaining chapter text for cross-unit answers
  const ordered =
    selectedBlocks.length > 0
      ? [
          ...selectedBlocks,
          ...fallbackBlocks.filter((b) => !selectedBlocks.includes(b)),
        ]
      : fallbackBlocks;

  return ordered.join("\n\n").slice(0, 9500);
}

export async function POST(req: Request) {
  const authError = requireAdmin(req);
  if (authError) return authError;

  const rl = await checkRateLimitAsync(req, "admin-scan", 15, 5 * 60_000);
  if (!rl.allowed) return rateLimitResponse(rl);

  if (!isMongoConfigured()) {
    return NextResponse.json(
      { ok: false, error: "MONGODB_URI is not configured in .env.local." },
      { status: 503 }
    );
  }

  if (!isAiConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "GEMINI_API_KEY is missing in .env.local. Add your Google AI Studio Gemini key and restart the server.",
      },
      { status: 503 }
    );
  }

  let body: ScanRequestBody;
  try {
    body = (await req.json()) as ScanRequestBody;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  if (!body.chapterId || !mongoose.Types.ObjectId.isValid(body.chapterId)) {
    return NextResponse.json(
      { ok: false, error: "Valid chapterId is required." },
      { status: 400 }
    );
  }

  if (!Array.isArray(body.images) || body.images.length === 0) {
    return NextResponse.json(
      { ok: false, error: "At least one activity screenshot is required." },
      { status: 400 }
    );
  }

  try {
    await connectDB();
    const doc = (await Chapter.findById(body.chapterId).lean()) as RawDoc | null;
    if (!doc) {
      return NextResponse.json(
        { ok: false, error: "Chapter not found in MongoDB." },
        { status: 404 }
      );
    }

    const unitIndices = Array.isArray(body.unitIndices)
      ? body.unitIndices.map(Number).filter((n) => Number.isInteger(n) && n >= 0)
      : [0];

    const chapterText = buildChapterReferenceContext(doc, unitIndices);
    const chapterTitle = String(doc.title ?? "Untitled Chapter");
    const classLevel = Number(doc.classLevel ?? 5);

    const inlineImages: AiInlineImage[] = body.images.map((img) => ({
      mimeType: img.mimeType || "image/png",
      data: img.base64,
    }));

    const systemInstruction = `You are an expert OCR and English textbook curriculum digitizer specializing in West Bengal Board (WBBSE Butterfly / Blossoms) and CBSE English textbooks.
Your job is to accurately extract EVERY textbook activity shown in the uploaded screenshot(s) AND solve every single question accurately using the provided chapter text.

CRITICAL RULES:
1. Return ONLY valid JSON matching the exact schema below.
2. MULTI-PART SPLITTING: If a screenshot shows multiple activities or sub-activities (for example "ACTIVITY 1 [A] Write T for true and F for false..." AND "[B] Answer the following questions:", or Activity 2 + Activity 3), extract EACH one as a SEPARATE object inside the "activities" array in exact top-to-bottom order!
3. EXACT TYPE ENUM: Each activity "type" MUST be one of:
   MCQ, FILL_BLANKS, TRUE_FALSE, MATCHING, QA, WORD_BOX, REARRANGE, UNDERLINE, UNDERLINE_CIRCLE, CATEGORIZE, CAUSE_EFFECT, CHART_FILL
4. SCHEMA MAPPING BY TYPE:
   - TRUE_FALSE: Set "text" (statement without leading (1)/(a) numbering), "isTrue" (boolean true/false), "correctAnswer" ("True" or "False"), AND "supportingStatement" (exact verbatim sentence from the chapter text proving it!).
   - QA: Set "text" (question without leading (a)/(1) numbering) and "correctAnswer" (clear, complete, Class ${classLevel}-appropriate answer grounded in the chapter text).
   - MCQ: Set "text", "options" (array of option texts without A/B/C prefixes), and "correctAnswer" (exact matching option text).
   - FILL_BLANKS: Set "text" (preserve blanks as "____"), optional "options" if choices are given in brackets, and "correctAnswer".
   - WORD_BOX: Put the Help Box / Word Box words in "options" on the first question (or every question), "text" with "____", and "correctAnswer".
   - MATCHING / CAUSE_EFFECT / CHART_FILL / CATEGORIZE: Set "columnHeaders" (2 strings, e.g. ["Column A", "Column B"] or ["Cause", "Effect"] or ["Who", "Did What"]), and for each row set "leftItem", "rightItem", "text" (copy of leftItem), and "correctAnswer" (copy of rightItem).
   - REARRANGE: Put each jumbled sentence in "text" and its final sequence number + ordered sentence in "correctAnswer" (e.g. "3 (3rd in sequence)").
   - UNDERLINE / UNDERLINE_CIRCLE: Set "text" (full sentence) and "correctAnswer" (the exact word(s) to underline/circle).
5. Preserve the exact textbook instruction wording (including label like "Activity 1 [A]: Write 'T' for true and 'F' for false sentences in the given boxes:").
6. Strip leading item numbers like "(1)", "(a)", "i." from question "text" so the UI doesn't double-number them.`;

    const userPrompt = `Digitize all textbook activities visible in the attached screenshot(s) for:
Class: ${classLevel}
Chapter: "${chapterTitle}"${doc.author ? ` by ${String(doc.author)}` : ""}

REFERENCE TEXTBOOK CHAPTER PASSAGES (use this text to verify every answer, True/False verdict, and verbatim supporting statement):
"""
${chapterText || "(Chapter text not populated yet — answer using standard textbook knowledge and visual context.)"}
"""

Return JSON with this exact shape:
{
  "activities": [
    {
      "detectedLabel": "Activity 1 [A]",
      "type": "TRUE_FALSE",
      "instruction": "Activity 1 [A]: Write 'T' for true and 'F' for false sentences in the given boxes:",
      "columnHeaders": [],
      "questions": [
        {
          "text": "Grandfather told the boy a story.",
          "options": [],
          "correctAnswer": "False",
          "isTrue": false,
          "supportingStatement": "Exact sentence from the chapter text...",
          "leftItem": "",
          "rightItem": ""
        }
      ]
    }
  ]
}`;

    const { data: rawOutput, modelUsed } =
      await generateAiJson<RawScanOutput>({
        systemInstruction,
        userPrompt,
        images: inlineImages,
        temperature: 0.2,
        maxOutputTokens: 2600,
        quality: "fast",
      });

    const rawActivities = Array.isArray(rawOutput?.activities)
      ? rawOutput.activities
      : [];

    const sourceImageName =
      body.images.length === 1
        ? body.images[0].name || "Screenshot"
        : `${body.images.length} screenshots`;

    const normalized = rawActivities
      .filter((a) => Array.isArray(a.questions) && a.questions.length > 0)
      .map((a, aIdx) => {
        const type = coerceActivityType(a.type);
        const questions: SerializedQuestion[] = (a.questions ?? []).map(
          (q, qIdx) => {
            const cleanText = String(q.text ?? q.leftItem ?? "")
              .trim()
              .replace(/^(?:\(\s*[a-z0-9]+\s*\)|[a-z0-9]+[.)])\s+/i, "");

            const isTrue =
              type === "TRUE_FALSE"
                ? typeof q.isTrue === "boolean"
                  ? q.isTrue
                  : String(q.correctAnswer ?? "")
                      .trim()
                      .toLowerCase()
                      .startsWith("t")
                : undefined;

            const correctAnswer =
              type === "TRUE_FALSE"
                ? isTrue
                  ? "True"
                  : "False"
                : String(q.correctAnswer ?? q.rightItem ?? "").trim();

            return {
              id: `scan-${Date.now()}-${aIdx}-${qIdx}`,
              text: cleanText,
              options: Array.isArray(q.options)
                ? q.options.map((o) => String(o).trim()).filter(Boolean)
                : [],
              correctAnswer,
              isTrue,
              supportingStatement: q.supportingStatement
                ? String(q.supportingStatement).trim()
                : undefined,
              leftItem:
                q.leftItem !== undefined && String(q.leftItem).trim()
                  ? String(q.leftItem).trim()
                  : undefined,
              rightItem:
                q.rightItem !== undefined && String(q.rightItem).trim()
                  ? String(q.rightItem).trim()
                  : undefined,
            };
          }
        );

        return {
          draftId: `draft-${Date.now()}-${aIdx}-${Math.random().toString(36).slice(2, 6)}`,
          detectedLabel: a.detectedLabel
            ? String(a.detectedLabel).trim()
            : `Activity ${aIdx + 1}`,
          sourceImageName,
          type,
          instruction: String(
            a.instruction ?? "Answer the following questions:"
          ).trim(),
          columnHeaders: Array.isArray(a.columnHeaders)
            ? a.columnHeaders.map((h) => String(h).trim()).filter(Boolean)
            : [],
          questions,
          targetUnitIndices: unitIndices.length > 0 ? unitIndices : [0],
        };
      });

    return NextResponse.json({
      ok: true,
      activities: normalized,
      modelUsed,
    });
  } catch (err) {
    console.error("[Admin Scan Activities Error]", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error
            ? err.message
            : "Failed to scan activity screenshot with Gemini AI.",
      },
      { status: 500 }
    );
  }
}
