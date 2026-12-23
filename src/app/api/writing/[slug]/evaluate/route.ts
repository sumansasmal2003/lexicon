import { NextResponse } from "next/server";
import { generateAiJson, isAiConfigured } from "@/lib/ai";
import { checkRateLimitAsync, rateLimitResponse } from "@/lib/rate-limit";
import { getWritingGuideFromDb } from "@/lib/writing-db";

export const maxDuration = 60;

export interface WritingRubricScore {
  criterion: string;
  weight: string;
  scoreOutOf10: number;
  feedback: { en: string; bn: string };
}

export interface WritingGrammarFix {
  original: string;
  corrected: string;
  reason: { en: string; bn: string };
}

export interface WritingEvaluationResult {
  overallScore: number;
  gradeBand: string;
  cefrEstimate: string;
  wordCount: number;
  wordCountVerdict: { en: string; bn: string };
  summary: { en: string; bn: string };
  rubricScores: WritingRubricScore[];
  grammarFixes: WritingGrammarFix[];
  strengths: { en: string; bn: string }[];
  improvements: { en: string; bn: string }[];
  upgradedSample: string;
  modelUsed: string;
}

const MAX_DRAFT_CHARS = 8000;

export async function POST(
  req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const rl = await checkRateLimitAsync(req, "writing-eval", 15, 5 * 60_000);
  if (!rl.allowed) return rateLimitResponse(rl);

  if (!isAiConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        error:
          'GEMINI_API_KEY is missing in .env.local. Add your Google AI Studio Gemini key and restart the server.',
      },
      { status: 503 }
    );
  }

  const { slug } = await context.params;
  let body: {
    draft?: string;
    promptTitle?: string;
    promptText?: string;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const draft = String(body.draft ?? "").trim();
  if (draft.length < 25) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please write at least a short paragraph (25+ characters) before asking Gemini AI to evaluate.",
      },
      { status: 400 }
    );
  }
  if (draft.length > MAX_DRAFT_CHARS) {
    return NextResponse.json(
      {
        ok: false,
        error: `Draft is too long (maximum ${MAX_DRAFT_CHARS} characters).`,
      },
      { status: 400 }
    );
  }

  const { guide } = await getWritingGuideFromDb(slug);
  if (!guide) {
    return NextResponse.json(
      { ok: false, error: `Writing guide "${slug}" not found.` },
      { status: 404 }
    );
  }

  const wordCount = draft.split(/\s+/).filter(Boolean).length;
  const rubricText = guide.rubric
    .map(
      (r, i) =>
        `${i + 1}. ${r.criterion.en} (Weight: ${r.weight}) — Examiners check: ${r.whatExaminersCheck.en}`
    )
    .join("\n");
  const blueprintText = guide.blueprint
    .map((b, i) => `${i + 1}. ${b.slot}: ${b.detail.en}`)
    .join("\n");
  const dosText = guide.dos.slice(0, 6).map((d) => `- ${d.en}`).join("\n");
  const dontsText = guide.donts.slice(0, 6).map((d) => `- ${d.en}`).join("\n");

  const systemInstruction = `You are a strict yet encouraging bilingual (English + Bengali) English Composition Examiner for Lexicon Grammar Mastery.
Grade the student's draft strictly against the provided Writing Format Blueprint, Marking Rubric, Word Limit, and Do's/Don'ts.
Provide accurate, actionable feedback in both clear English ("en") and natural, idiomatic Bengali ("bn").
Return ONLY valid JSON matching the exact schema requested. Do not invent grammar mistakes where the sentence is correct.`;

  const userPrompt = `WRITING FORMAT: ${guide.title.en} (${guide.title.bn})
TARGET CEFR: ${guide.cefr}
TARGET WORD LIMIT: ${guide.targetMinWords}–${guide.targetMaxWords} words (${guide.wordLimitLabel})
STUDENT WORD COUNT: ${wordCount} words
TONE: ${guide.tone.en}
${body.promptText ? `PROMPT GIVEN: ${body.promptTitle ? `${body.promptTitle} — ` : ""}${body.promptText}\n` : ""}
FORMAT BLUEPRINT:
${blueprintText}

MARKING RUBRIC:
${rubricText}

DO'S:
${dosText}

DON'TS:
${dontsText}

STUDENT'S DRAFT:
"""
${draft}
"""

Return JSON with this exact shape:
{
  "overallScore": 78,
  "gradeBand": "B+",
  "cefrEstimate": "B1+",
  "wordCountVerdict": { "en": "...", "bn": "..." },
  "summary": { "en": "2-sentence overview", "bn": "বাংলায় সংক্ষিপ্ত মূল্যায়ন" },
  "rubricScores": [
    {
      "criterion": "Criterion name from rubric",
      "weight": "e.g. 30%",
      "scoreOutOf10": 8,
      "feedback": { "en": "...", "bn": "..." }
    }
  ],
  "grammarFixes": [
    {
      "original": "exact snippet from student's draft",
      "corrected": "improved/corrected snippet",
      "reason": { "en": "...", "bn": "..." }
    }
  ],
  "strengths": [
    { "en": "...", "bn": "..." }
  ],
  "improvements": [
    { "en": "...", "bn": "..." }
  ],
  "upgradedSample": "Polished model rewrite of the student's opening or weakest section (40–90 words) matching the exact format."
}`;

  try {
    const { data: raw, modelUsed } = await generateAiJson<
      Partial<WritingEvaluationResult>
    >({
      systemInstruction,
      userPrompt,
      maxOutputTokens: 2800,
      quality: "high",
    });

    const clamp = (n: unknown, min: number, max: number, fb: number) => {
      const num = Number(n);
      return Number.isFinite(num)
        ? Math.max(min, Math.min(max, Math.round(num)))
        : fb;
    };

    const loc = (v: unknown): { en: string; bn: string } => {
      if (v && typeof v === "object") {
        const obj = v as { en?: unknown; bn?: unknown };
        const en = String(obj.en ?? "").trim();
        const bn = String(obj.bn ?? en).trim();
        return { en, bn };
      }
      const s = String(v ?? "").trim();
      return { en: s, bn: s };
    };

    const result: WritingEvaluationResult = {
      overallScore: clamp(raw.overallScore, 0, 100, 70),
      gradeBand: String(raw.gradeBand ?? "B"),
      cefrEstimate: String(raw.cefrEstimate ?? guide.cefr),
      wordCount,
      wordCountVerdict: loc(raw.wordCountVerdict),
      summary: loc(raw.summary),
      rubricScores: Array.isArray(raw.rubricScores)
        ? raw.rubricScores.slice(0, 8).map((r) => ({
            criterion: String(r?.criterion ?? "Criterion"),
            weight: String(r?.weight ?? ""),
            scoreOutOf10: clamp(r?.scoreOutOf10, 1, 10, 7),
            feedback: loc(r?.feedback),
          }))
        : [],
      grammarFixes: Array.isArray(raw.grammarFixes)
        ? raw.grammarFixes
            .slice(0, 8)
            .filter((g) => g?.original && g?.corrected)
            .map((g) => ({
              original: String(g.original),
              corrected: String(g.corrected),
              reason: loc(g.reason),
            }))
        : [],
      strengths: Array.isArray(raw.strengths)
        ? raw.strengths.slice(0, 5).map(loc).filter((x) => x.en)
        : [],
      improvements: Array.isArray(raw.improvements)
        ? raw.improvements.slice(0, 5).map(loc).filter((x) => x.en)
        : [],
      upgradedSample: String(raw.upgradedSample ?? "").trim(),
      modelUsed,
    };

    return NextResponse.json({ ok: true, evaluation: result });
  } catch (err) {
    console.error("[POST /api/writing/[slug]/evaluate]", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error
            ? err.message
            : "Gemini AI failed to evaluate your writing draft.",
      },
      { status: 502 }
    );
  }
}
