import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB, isMongoConfigured } from "@/lib/mongodb";
import { generateAiJson, isAiConfigured } from "@/lib/ai";
import { checkRateLimitAsync, rateLimitResponse } from "@/lib/rate-limit";

export const maxDuration = 60;
const MAX_ASSISTANT_MESSAGE_CHARS = 4000;
import Chapter from "@/models/Chapter";
import type {
  AssistantGeneratedQuestion,
  AssistantQuestionType,
  ChapterAssistantApiRequest,
} from "@/lib/chapter-assistant-types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type RawDoc = Record<string, any>;

const VALID_Q_TYPES = new Set<AssistantQuestionType>([
  "MCQ",
  "TRUE_FALSE",
  "FILL_BLANKS",
  "SAQ",
  "LAQ",
]);

function coerceQuestionType(raw?: string): AssistantQuestionType {
  const up = (raw ?? "")
    .trim()
    .toUpperCase()
    .replace(/[\s-]+/g, "_");
  if (VALID_Q_TYPES.has(up as AssistantQuestionType)) {
    return up as AssistantQuestionType;
  }
  if (up.includes("MCQ") || up.includes("CHOICE")) return "MCQ";
  if (up.includes("TRUE") || up.includes("FALSE") || up === "TF")
    return "TRUE_FALSE";
  if (up.includes("BLANK") || up.includes("FILL")) return "FILL_BLANKS";
  if (up.includes("LONG") || up === "LAQ") return "LAQ";
  return "SAQ";
}

function buildFullChapterContext(
  doc: RawDoc,
  focusUnitIndex: number | "all" = "all"
): {
  title: string;
  author: string;
  classLevel: number;
  unitTitles: string[];
  contextText: string;
} {
  const title = String(doc.title ?? "Untitled Chapter");
  const author = doc.author ? String(doc.author) : "";
  const classLevel = Number(doc.classLevel ?? 5);
  const units = Array.isArray(doc.units) ? doc.units : [];
  const unitTitles: string[] = [];
  const sections: string[] = [];

  units.forEach((u: RawDoc, idx: number) => {
    const uTitle = String(u.title ?? `Unit ${idx + 1}`);
    unitTitles.push(uTitle);

    if (focusUnitIndex !== "all" && focusUnitIndex !== idx) {
      return;
    }

    const lines: string[] = [`=== UNIT ${idx + 1}: ${uTitle} ===`];

    const paras = Array.isArray(u.paragraphs) ? u.paragraphs : [];
    paras.forEach((p: RawDoc, pi: number) => {
      const en = String(p.english ?? "").trim();
      const bn = String(p.bengali ?? "").trim();
      if (en) {
        lines.push(`[Paragraph ${pi + 1} - EN] ${en}`);
      }
      if (bn && paras.length <= 18) {
        lines.push(`[Paragraph ${pi + 1} - BN] ${bn}`);
      }
    });

    const acts = Array.isArray(u.activities) ? u.activities : [];
    if (acts.length > 0) {
      lines.push(
        `[Existing Textbook Activities in Unit ${idx + 1}: ${acts
          .map((a: RawDoc) => `${String(a.type ?? "QA")} (${String(a.instruction ?? "").slice(0, 60)})`)
          .join("; ")}]`
      );
    }

    sections.push(lines.join("\n"));
  });

  // Cap total context cleanly (~26,000 chars) so whole multi-unit chapters fit comfortably
  const contextText = sections.join("\n\n").slice(0, 11500);
  return { title, author, classLevel, unitTitles, contextText };
}

interface RawAiAssistantOutput {
  reply?: string;
  bengaliSummary?: string;
  questions?: {
    type?: string;
    question?: string;
    options?: string[];
    answer?: string;
    isTrue?: boolean;
    supportingStatement?: string;
    explanation?: string;
    marks?: number;
    unitRef?: string;
  }[];
  followUps?: string[];
}

export async function POST(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const rl = await checkRateLimitAsync(req, "chapter-assistant", 25, 5 * 60_000);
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

  const { id } = await context.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json(
      { ok: false, error: "Invalid chapter ID." },
      { status: 400 }
    );
  }

  let body: ChapterAssistantApiRequest;
  try {
    body = (await req.json()) as ChapterAssistantApiRequest;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const message = String(body.message ?? "").trim();
  if (!message) {
    return NextResponse.json(
      { ok: false, error: "Please enter a question or instruction." },
      { status: 400 }
    );
  }
  if (message.length > MAX_ASSISTANT_MESSAGE_CHARS) {
    return NextResponse.json(
      {
        ok: false,
        error: `Message is too long (maximum ${MAX_ASSISTANT_MESSAGE_CHARS} characters).`,
      },
      { status: 400 }
    );
  }

  const lang =
    body.lang === "bn" || body.lang === "en" ? body.lang : "both";
  const qReq = body.questionRequest;
  const requestedCount = qReq
    ? Math.max(1, Math.min(25, Math.round(Number(qReq.count) || 10)))
    : null;
  const focusUnit =
    qReq && typeof qReq.unitIndex === "number" ? qReq.unitIndex : "all";

  try {
    await connectDB();
    const doc = (await Chapter.findById(id).lean()) as RawDoc | null;
    if (!doc) {
      return NextResponse.json(
        { ok: false, error: "Chapter not found in MongoDB." },
        { status: 404 }
      );
    }

    const chapterCtx = buildFullChapterContext(doc, focusUnit);

    const historyLines = Array.isArray(body.history)
      ? body.history
          .slice(-8)
          .map(
            (m) =>
              `${m.role === "user" ? "Student" : "Assistant"}: ${String(
                m.text ?? ""
              ).slice(0, 500)}`
          )
          .join("\n")
      : "";

    const langDirective =
      lang === "bn"
        ? "Write your main 'reply' primarily in clear, natural Bengali (বাংলা), keeping English textbook quotes and generated English exam questions in English. Leave 'bengaliSummary' empty string."
        : lang === "both"
          ? "Write your main 'reply' in clear, student-friendly English, AND provide a concise 2–3 sentence Bengali explanation in 'bengaliSummary'."
          : "Write your main 'reply' in clear, student-friendly English. Leave 'bengaliSummary' empty string unless the student specifically asks for Bengali.";

    const questionGenDirective = requestedCount
      ? `\nEXPLICIT QUESTION GENERATION REQUEST:
- You MUST generate EXACTLY ${requestedCount} high-quality exam questions with accurate answers in the "questions" array.
- Scope: ${
          focusUnit === "all"
            ? `Across the WHOLE CHAPTER (${chapterCtx.unitTitles.length} units: ${chapterCtx.unitTitles.join(", ")}) — spread questions fairly across units!`
            : `Focused on Unit ${focusUnit + 1}: "${chapterCtx.unitTitles[focusUnit] ?? `Unit ${focusUnit + 1}`}".`
        }
- Question Type Requested: ${
          qReq?.type === "MIXED"
            ? "A balanced exam mix of MCQ (1M), TRUE_FALSE with verbatim supportingStatement (2M), FILL_BLANKS (1M), SAQ (1M), and LAQ (2M)."
            : qReq?.type
        }${qReq?.customFocus?.trim() ? `\n- Extra Teacher/Student Focus: ${qReq.customFocus.trim()}` : ""}`
      : `\nAUTO-DETECT QUESTION GENERATION:
- If the student asks you to generate, create, or give any number of questions (e.g., "generate 10 questions", "give me 5 MCQs and 5 short questions", "make a quiz from the whole chapter"), you MUST populate the "questions" array with the EXACT number and types requested, covering the whole chapter (or specified unit), with complete accurate answers!
- If the student is only asking a normal question (explanation, summary, word meaning, character sketch, grammar doubt), return "questions": [] and answer thoroughly in "reply".`;

    const systemInstruction = `You are Lexicon Chapter AI — a warm, accurate, Class ${chapterCtx.classLevel} English textbook tutor specializing in West Bengal Board (WBBSE) & CBSE English chapters.

CRITICAL RULES:
1. GROUNDING: Answer strictly from the provided MongoDB chapter text. Never invent plot events, characters, or quotes that do not exist in the chapter. If the student asks something outside the chapter, gently say so while still being helpful.
2. LANGUAGE: ${langDirective}
3. QUESTION OBJECT RULES (whenever "questions" is non-empty):
   - "type" MUST be one of: "MCQ", "TRUE_FALSE", "FILL_BLANKS", "SAQ", "LAQ".
   - "question": Clean question/statement text WITHOUT leading numbering like "1." or "(a)".
   - For "MCQ": Provide 4 clear "options" (without A/B/C/D prefixes), exact matching text in "answer", "marks": 1.
   - For "TRUE_FALSE": Provide boolean "isTrue", "answer" ("True" or "False"), AND exact verbatim "supportingStatement" copied from the chapter text, "marks": 2.
   - For "FILL_BLANKS": Use "____" for the blank, exact missing word(s) in "answer", "marks": 1.
   - For "SAQ": Concise 1-mark answer in "answer", "marks": 1.
   - For "LAQ": Complete 2–3 sentence 2-mark answer in "answer", "marks": 2.
   - Always include "unitRef" (e.g. "Unit 1" or "Unit 2") and optional brief "explanation".
4. ALWAYS return ONLY valid JSON matching the exact schema below. Include 2–3 helpful, chapter-specific "followUps".`;

    const userPrompt = `CHAPTER METADATA:
Class: ${chapterCtx.classLevel}
Title: "${chapterCtx.title}"${chapterCtx.author ? `\nAuthor: ${chapterCtx.author}` : ""}
Units (${chapterCtx.unitTitles.length}): ${chapterCtx.unitTitles.map((t, i) => `Unit ${i + 1}: ${t}`).join(" | ")}

COMPLETE CHAPTER TEXT FROM MONGODB:
"""
${chapterCtx.contextText || "(No paragraphs stored yet — rely on title and metadata.)"}
"""
${historyLines ? `\nRECENT CONVERSATION:\n${historyLines}\n` : ""}${questionGenDirective}

CURRENT STUDENT REQUEST:
"${message}"

REQUIRED JSON RESPONSE FORMAT:
{
  "reply": "Clear, structured response (use short paragraphs or bullet points with '- ' for readability).",
  "bengaliSummary": "",
  "questions": [
    {
      "type": "MCQ | TRUE_FALSE | FILL_BLANKS | SAQ | LAQ",
      "question": "Question or statement text",
      "options": [],
      "answer": "Complete accurate answer",
      "isTrue": true,
      "supportingStatement": "Verbatim quote from chapter (required for TRUE_FALSE)",
      "explanation": "Brief optional note",
      "marks": 1,
      "unitRef": "Unit 1"
    }
  ],
  "followUps": [
    "Short relevant follow-up prompt 1",
    "Short relevant follow-up prompt 2"
  ]
}`;

    const { data: raw, modelUsed } =
      await generateAiJson<RawAiAssistantOutput>({
        systemInstruction,
        userPrompt,
        temperature: requestedCount ? 0.45 : 0.4,
        maxOutputTokens: 2400,
      });

    const questions: AssistantGeneratedQuestion[] = Array.isArray(raw?.questions)
      ? raw.questions
          .filter((q) => String(q?.question ?? "").trim().length > 0)
          .map((q, idx) => {
            const type = coerceQuestionType(q.type);
            const cleanQ = String(q.question ?? "")
              .trim()
              .replace(/^(?:\(\s*[a-z0-9]+\s*\)|[a-z0-9]+[.)])\s+/i, "");

            const isTrue =
              type === "TRUE_FALSE"
                ? typeof q.isTrue === "boolean"
                  ? q.isTrue
                  : String(q.answer ?? "")
                      .trim()
                      .toLowerCase()
                      .startsWith("t")
                : undefined;

            const answer =
              type === "TRUE_FALSE"
                ? isTrue
                  ? "True"
                  : "False"
                : String(q.answer ?? "").trim();

            const defaultMarks =
              type === "LAQ" || type === "TRUE_FALSE" ? 2 : 1;

            return {
              id: `aiq-${Date.now()}-${idx}`,
              type,
              question: cleanQ,
              options:
                type === "MCQ" && Array.isArray(q.options)
                  ? q.options.map((o) => String(o).trim()).filter(Boolean)
                  : undefined,
              answer,
              isTrue,
              supportingStatement: q.supportingStatement
                ? String(q.supportingStatement).trim()
                : undefined,
              explanation: q.explanation
                ? String(q.explanation).trim()
                : undefined,
              marks: Math.max(1, Math.round(Number(q.marks) || defaultMarks)),
              unitRef: q.unitRef ? String(q.unitRef).trim() : undefined,
            };
          })
      : [];

    const followUps = Array.isArray(raw?.followUps)
      ? raw.followUps
          .map((f) => String(f).trim())
          .filter(Boolean)
          .slice(0, 3)
      : [];

    return NextResponse.json({
      ok: true,
      reply:
        String(raw?.reply ?? "").trim() ||
        (questions.length > 0
          ? `Generated ${questions.length} chapter-grounded questions with answers.`
          : "I could not generate a response. Please try asking again."),
      bengaliSummary: raw?.bengaliSummary
        ? String(raw.bengaliSummary).trim()
        : undefined,
      questions,
      followUps,
      modelUsed,
    });
  } catch (err) {
    console.error("[Chapter AI Assistant Error]", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error
            ? err.message
            : "Failed to get response from Chapter AI Assistant.",
      },
      { status: 500 }
    );
  }
}
