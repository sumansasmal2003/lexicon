import { NextResponse } from "next/server";
import { generateAiJson, isAiConfigured } from "@/lib/ai";
import { checkRateLimitAsync, rateLimitResponse } from "@/lib/rate-limit";
import { getGrammarLessonFromDb } from "@/lib/grammar-db";

export const maxDuration = 60;
const MAX_MSG_CHARS = 4000;

export interface GrammarTutorQuestion {
  prompt: { en: string; bn: string };
  options: string[];
  correctIndex: number;
  explanation: { en: string; bn: string };
}

interface RawTutorOutput {
  answer?: string;
  answerBn?: string;
  keyTakeaways?: string[];
  quiz?: {
    prompt?: { en?: string; bn?: string } | string;
    options?: string[];
    correctIndex?: number;
    explanation?: { en?: string; bn?: string } | string;
  }[];
}

function buildLessonContext(
  lesson: NonNullable<Awaited<ReturnType<typeof getGrammarLessonFromDb>>["lesson"]>
): string {
  const parts: string[] = [
    `Chapter ${lesson.number}: ${lesson.title.en} (${lesson.title.bn})`,
    `CEFR Level: ${lesson.cefr}`,
    `Summary: ${lesson.subtitle.en}`,
  ];

  for (const s of lesson.sections.slice(0, 14)) {
    parts.push(`\n## ${s.heading.en}`);
    if (s.formula) parts.push(`Formula: ${s.formula}`);
    parts.push(s.body.en.slice(0, 500));
    if (s.examples?.length) {
      parts.push(
        "Examples: " +
          s.examples
            .slice(0, 3)
            .map((e) => e.en)
            .join(" | ")
      );
    }
    if (s.comparisons?.length) {
      parts.push(
        "Mistake Traps: " +
          s.comparisons
            .slice(0, 2)
            .map((c) => `Avoid "${c.incorrect}" -> Use "${c.correct}"`)
            .join("; ")
      );
    }
    if (s.note?.en) parts.push(`Note: ${s.note.en.slice(0, 260)}`);
  }

  // Cap context size for snappy latency
  return parts.join("\n").slice(0, 14_000);
}

export async function POST(
  req: Request,
  context: { params: Promise<{ stage: string; slug: string }> }
) {
  const rl = await checkRateLimitAsync(req, "grammar-tutor", 25, 5 * 60_000);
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

  const { stage, slug } = await context.params;
  let body: {
    message?: string;
    mode?: "ask" | "quiz";
    questionCount?: number;
    history?: { role: "user" | "assistant"; text: string }[];
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const message = String(body.message ?? "").trim();
  if (!message) {
    return NextResponse.json(
      { ok: false, error: "Please enter a question or prompt." },
      { status: 400 }
    );
  }
  if (message.length > MAX_MSG_CHARS) {
    return NextResponse.json(
      {
        ok: false,
        error: `Question is too long (maximum ${MAX_MSG_CHARS} characters).`,
      },
      { status: 400 }
    );
  }

  const mode: "ask" | "quiz" = body.mode === "quiz" ? "quiz" : "ask";
  const questionCount = Math.max(
    2,
    Math.min(8, Math.floor(Number(body.questionCount ?? 4) || 4))
  );

  const { lesson } = await getGrammarLessonFromDb(stage, slug);
  if (!lesson) {
    return NextResponse.json(
      { ok: false, error: `Grammar chapter "${stage}/${slug}" not found.` },
      { status: 404 }
    );
  }

  const lessonContext = buildLessonContext(lesson);
  const recentHistory = Array.isArray(body.history)
    ? body.history
        .slice(-6)
        .map((h) => `${h.role === "user" ? "Student" : "Tutor"}: ${String(h.text ?? "").slice(0, 400)}`)
        .join("\n")
    : "";

  const systemInstruction = `You are the Lexicon Bilingual Grammar Tutor (English + বাংলা).
Answer strictly with accurate English grammar explanations grounded in the current chapter reference below.
Keep explanations clear, structured, exam-oriented (SSC, WBCS, RRB, school boards, IELTS), and concise.
Return ONLY valid JSON matching the requested schema.`;

  const userPrompt =
    mode === "quiz"
      ? `CHAPTER REFERENCE:
"""
${lessonContext}
"""

REQUEST: Generate ${questionCount} fresh, high-yield multiple-choice questions specifically testing "${message}" from this chapter (do NOT repeat trivial filler). Each MCQ must have 4 options, 0-based "correctIndex", and bilingual explanations.

Return JSON:
{
  "answer": "Short intro summarizing what this mini-quiz tests.",
  "answerBn": "বাংলায় সংক্ষিপ্ত ভূমিকা।",
  "quiz": [
    {
      "prompt": { "en": "Choose the correct sentence:", "bn": "সঠিক বাক্যটি বেছে নিন:" },
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctIndex": 1,
      "explanation": { "en": "Why option B is correct...", "bn": "কেন B সঠিক..." }
    }
  ]
}`
      : `CHAPTER REFERENCE:
"""
${lessonContext}
"""

${recentHistory ? `RECENT CONVERSATION:
${recentHistory}

` : ""}STUDENT QUESTION: ${message}

Return JSON:
{
  "answer": "Clear English explanation with bullet-style line breaks and concrete examples.",
  "answerBn": "সহজ বাংলায় পরিষ্কার ব্যাখ্যা ও উদাহরণ।",
  "keyTakeaways": ["Short rule 1", "Short rule 2"]
}`;

  try {
    const { data: raw, modelUsed } = await generateAiJson<RawTutorOutput>({
      systemInstruction,
      userPrompt,
      maxOutputTokens: mode === "quiz" ? 2600 : 1800,
      quality: mode === "quiz" ? "high" : "balanced",
    });

    const loc = (v: unknown): { en: string; bn: string } => {
      if (v && typeof v === "object") {
        const o = v as { en?: unknown; bn?: unknown };
        const en = String(o.en ?? "").trim();
        const bn = String(o.bn ?? en).trim();
        return { en, bn };
      }
      const s = String(v ?? "").trim();
      return { en: s, bn: s };
    };

    const quiz: GrammarTutorQuestion[] = Array.isArray(raw.quiz)
      ? raw.quiz
          .slice(0, 8)
          .filter((q) => Array.isArray(q?.options) && q.options.length >= 2)
          .map((q) => {
            const opts = q.options!.slice(0, 4).map(String);
            const idxNum = Number(q.correctIndex ?? 0);
            const correctIndex =
              Number.isInteger(idxNum) && idxNum >= 0 && idxNum < opts.length
                ? idxNum
                : 0;
            return {
              prompt: loc(q.prompt),
              options: opts,
              correctIndex,
              explanation: loc(q.explanation),
            };
          })
      : [];

    return NextResponse.json({
      ok: true,
      mode,
      answer: String(raw.answer ?? "Here is the explanation for your question."),
      answerBn: raw.answerBn ? String(raw.answerBn) : undefined,
      keyTakeaways: Array.isArray(raw.keyTakeaways)
        ? raw.keyTakeaways.slice(0, 4).map(String).filter(Boolean)
        : [],
      quiz,
      modelUsed,
    });
  } catch (err) {
    console.error("[POST /api/grammar/lessons/.../assistant]", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error
            ? err.message
            : "Gemini AI tutor could not answer right now.",
      },
      { status: 502 }
    );
  }
}
