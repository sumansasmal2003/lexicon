import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB, isMongoConfigured } from "@/lib/mongodb";
import { generateAiJson, isAiConfigured } from "@/lib/ai";
import { checkRateLimitAsync, rateLimitResponse } from "@/lib/rate-limit";

export const maxDuration = 60;
import Chapter from "@/models/Chapter";
import type {
  GeneratePaperRequest,
  GeneratedPaperDraft,
} from "@/lib/paper-builder-types";
import type { SerializedTestSection } from "@/lib/textbook-types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type RawDoc = Record<string, any>;

interface RawQuestion {
  text?: string;
  marks?: number;
  options?: string[];
  correctAnswer?: string;
  explanation?: string;
}

interface RawGroup {
  type?: string;
  instruction?: string;
  passage?: string;
  questions?: RawQuestion[];
}

interface RawSeenOutput {
  sectionTitle?: string;
  excerpt?: string;
  groups?: RawGroup[];
}

interface RawUnseenOutput {
  sectionTitle?: string;
  passageTitle?: string;
  passage?: string;
  groups?: RawGroup[];
}

interface RawGrammarOutput {
  sectionTitle?: string;
  groups?: RawGroup[];
}

interface RawWritingAssistOutput {
  writingPolished?: {
    id: string;
    question: string;
    modelAnswer: string;
  }[];
}

function extractChapterText(doc: RawDoc): {
  title: string;
  author: string;
  fullText: string;
} {
  const title = String(doc.title ?? "Untitled Chapter");
  const author = doc.author ? String(doc.author) : "";
  const units = Array.isArray(doc.units) ? doc.units : [];
  const blocks: string[] = [];

  for (const u of units) {
    if (u.title) blocks.push(`[${String(u.title)}]`);
    const paras = Array.isArray(u.paragraphs) ? u.paragraphs : [];
    for (const p of paras) {
      if (p.english) blocks.push(String(p.english).trim());
    }
  }

  // Budget ~7,500 chars per chapter so local 3B/1.5B CPU models stay sharp within N_CTX=6144
  const fullText = blocks.join("\n\n").slice(0, 7500);
  return { title, author, fullText };
}

function normalizeGroups(
  rawGroups: RawGroup[] | undefined,
  prefix: string
) {
  if (!Array.isArray(rawGroups)) return [];
  return rawGroups
    .filter((g) => Array.isArray(g.questions) && g.questions.length > 0)
    .map((g, gi) => ({
      id: `${prefix}-grp-${gi + 1}`,
      type: String(g.type ?? "SAQ"),
      instruction: String(g.instruction ?? "Answer the following:"),
      passage: g.passage ? String(g.passage) : undefined,
      questions: (g.questions ?? []).map((q) => ({
        text: String(q.text ?? "").trim(),
        marks: Math.max(1, Math.round(Number(q.marks) || 1)),
        options: Array.isArray(q.options) ? q.options.map(String) : [],
        correctAnswer: q.correctAnswer ? String(q.correctAnswer).trim() : "",
        explanation: q.explanation ? String(q.explanation).trim() : undefined,
      })),
    }));
}

export async function POST(req: Request) {
  const rl = await checkRateLimitAsync(req, "generate-paper", 10, 10 * 60_000);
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
          "GEMINI_API_KEY is missing in .env.local. Add your Google AI Studio Gemini key and restart the dev server.",
      },
      { status: 503 }
    );
  }

  let body: GeneratePaperRequest;
  try {
    body = (await req.json()) as GeneratePaperRequest;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const classLevel = Number(body.classLevel);
  if (!Number.isInteger(classLevel) || classLevel < 1 || classLevel > 12) {
    return NextResponse.json(
      { ok: false, error: "Please select a valid Class (1–12)." },
      { status: 400 }
    );
  }

  if (
    !body.seenChapter1Id ||
    !body.seenChapter2Id ||
    !mongoose.Types.ObjectId.isValid(body.seenChapter1Id) ||
    !mongoose.Types.ObjectId.isValid(body.seenChapter2Id)
  ) {
    return NextResponse.json(
      { ok: false, error: "Please select two valid chapters for the Seen section." },
      { status: 400 }
    );
  }

  if (!Array.isArray(body.grammarTopics) || body.grammarTopics.length === 0) {
    return NextResponse.json(
      { ok: false, error: "Please select at least one Grammar topic." },
      { status: 400 }
    );
  }

  if (
    !Array.isArray(body.writings) ||
    body.writings.length < 1 ||
    body.writings.length > 3
  ) {
    return NextResponse.json(
      { ok: false, error: "Please choose between 1 and 3 Writing questions." },
      { status: 400 }
    );
  }

  const seen1Marks = Math.max(5, Number(body.seenChapter1Marks) || 20);
  const seen2Marks = Math.max(5, Number(body.seenChapter2Marks) || 10);
  const unseenMarks = Math.max(5, Number(body.unseenMarks) || 15);
  const grammarMarks = Math.max(5, Number(body.grammarMarks) || 15);
  const writingMarks = Math.max(5, Number(body.writingMarks) || 10);

  try {
    await connectDB();

    const [doc1, doc2] = (await Promise.all([
      Chapter.findById(body.seenChapter1Id).lean(),
      Chapter.findById(body.seenChapter2Id).lean(),
    ])) as [RawDoc | null, RawDoc | null];

    if (!doc1 || !doc2) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "One or both selected chapters could not be found in MongoDB.",
        },
        { status: 404 }
      );
    }

    const ch1 = extractChapterText(doc1);
    const ch2 = extractChapterText(doc2);

    const baseSystem = `You are a senior WBBSE/CBSE Class ${classLevel} English examination paper setter.
Return ONLY valid JSON matching the exact schema requested. No commentary outside JSON.
Every question MUST have a concise, accurate "correctAnswer". For TRUE_FALSE questions, include the verbatim supporting sentence from the passage inside "correctAnswer".`;

    // -------------------------------------------------------------------------
    // CALL 1: SEEN PASSAGE 1 (20 Marks)
    // -------------------------------------------------------------------------
    const seen1Res = await generateAiJson<RawSeenOutput>({
      systemInstruction: baseSystem,
      userPrompt: `Create SECTION A (Seen Prose — EXACTLY ${seen1Marks} MARKS) for Class ${classLevel}.
Chapter: "${ch1.title}"${ch1.author ? ` by ${ch1.author}` : ""}
Chapter Text:
"""
${ch1.fullText}
"""

Requirements:
1. Copy ONE continuous excerpt (180–260 words) verbatim from the chapter text above into "excerpt".
2. Create 4 groups summing to EXACTLY ${seen1Marks} marks (all answerable directly from "excerpt"):
   - Group 1 (FILL_BLANKS): 4 questions × 1 mark = 4 marks
   - Group 2 (TRUE_FALSE): 3 statements × 2 marks = 6 marks (each correctAnswer = "True/False — Supporting Statement: '...'")
   - Group 3 (SAQ): 4 brief questions × 1 mark = 4 marks
   - Group 4 (LAQ): 3 complete-sentence questions × 2 marks = 6 marks

Return JSON:
{
  "sectionTitle": "Reading Comprehension (Seen — Prose): ${ch1.title}",
  "excerpt": "...",
  "groups": [
    {
      "type": "FILL_BLANKS",
      "instruction": "Fill in the blanks with information from the text:",
      "questions": [
        { "text": "...", "marks": 1, "options": [], "correctAnswer": "..." }
      ]
    }
  ]
}`,
      temperature: 0.35,
      maxOutputTokens: 2000,
    });

    // -------------------------------------------------------------------------
    // CALL 2: SEEN PASSAGE 2 (10 Marks)
    // -------------------------------------------------------------------------
    const seen2Res = await generateAiJson<RawSeenOutput>({
      systemInstruction: baseSystem,
      userPrompt: `Create SECTION B (Seen Prose/Poem — EXACTLY ${seen2Marks} MARKS) for Class ${classLevel}.
Chapter: "${ch2.title}"${ch2.author ? ` by ${ch2.author}` : ""}
Chapter Text:
"""
${ch2.fullText}
"""

Requirements:
1. Copy ONE continuous excerpt (100–180 words for prose, or 2–4 stanzas for a poem preserving \\n) verbatim from the chapter text above into "excerpt".
2. Create 3 groups summing to EXACTLY ${seen2Marks} marks (all answerable directly from "excerpt"):
   - Group 1 (FILL_BLANKS): 3 questions × 1 mark = 3 marks
   - Group 2 (SAQ): 3 brief questions × 1 mark = 3 marks
   - Group 3 (LAQ): 2 complete-sentence questions × 2 marks = 4 marks

Return JSON:
{
  "sectionTitle": "Reading Comprehension (Seen — Prose/Poem): ${ch2.title}",
  "excerpt": "...",
  "groups": [
    {
      "type": "FILL_BLANKS",
      "instruction": "Fill in the blanks with information from the text:",
      "questions": [
        { "text": "...", "marks": 1, "options": [], "correctAnswer": "..." }
      ]
    }
  ]
}`,
      temperature: 0.35,
      maxOutputTokens: 1500,
    });

    // -------------------------------------------------------------------------
    // CALL 3: UNSEEN PASSAGE (15 Marks)
    // -------------------------------------------------------------------------
    const unseenTheme =
      body.unseenTopicHint?.trim() ||
      `an engaging Class ${classLevel} educational topic (nature, biography, science discovery, or short moral story)`;

    const unseenRes = await generateAiJson<RawUnseenOutput>({
      systemInstruction: baseSystem,
      userPrompt: `Create SECTION C (Unseen Passage — EXACTLY ${unseenMarks} MARKS) for Class ${classLevel}.
Theme: ${unseenTheme}

Requirements:
1. Write an original, clear Class ${classLevel} passage (180–230 words) in "passage".
2. Create 4 groups summing to EXACTLY ${unseenMarks} marks:
   - Group 1 (TRUE_FALSE): 3 statements × 2 marks = 6 marks (include supporting statement in correctAnswer)
   - Group 2 (FILL_BLANKS): 3 questions × 1 mark = 3 marks
   - Group 3 (SAQ): 4 brief questions × 1 mark = 4 marks
   - Group 4 (LAQ): 1 complete-sentence question × 2 marks = 2 marks

Return JSON:
{
  "sectionTitle": "Reading Comprehension (Unseen)",
  "passageTitle": "Short Title",
  "passage": "...",
  "groups": [
    {
      "type": "TRUE_FALSE",
      "instruction": "State whether the following statements are True or False and write supporting statements:",
      "questions": [
        { "text": "...", "marks": 2, "options": [], "correctAnswer": "True — Supporting Statement: '...'" }
      ]
    }
  ]
}`,
      temperature: 0.45,
      maxOutputTokens: 1800,
    });

    // -------------------------------------------------------------------------
    // CALL 4: GRAMMAR & VOCABULARY (15 Marks)
    // -------------------------------------------------------------------------
    const grammarPlanText = body.grammarTopics
      .map(
        (g, idx) =>
          `${idx + 1}. Topic: "${g.label}" | Instruction: "${g.instructionHint}" | EXACTLY ${g.marks} questions × 1 mark each`
      )
      .join("\n");

    const grammarRes = await generateAiJson<RawGrammarOutput>({
      systemInstruction: baseSystem,
      userPrompt: `Create SECTION D (Grammar & Vocabulary — EXACTLY ${grammarMarks} MARKS) for Class ${classLevel}.

Generate ONE group for each topic below with the EXACT number of 1-mark questions specified:
${grammarPlanText}

Rules:
- For Tense: sentence with "____" and base verb in brackets, e.g. "She ____ (play) football yesterday."
- For Voice / Narration / Gender / Singular-Plural / Transformation: crisp Class ${classLevel} items.
- Include exact "correctAnswer" and a short 1-line "explanation" for every question.

Return JSON:
{
  "sectionTitle": "Grammar & Vocabulary",
  "groups": [
    {
      "type": "GRAMMAR",
      "instruction": "...",
      "questions": [
        { "text": "...", "marks": 1, "options": [], "correctAnswer": "...", "explanation": "..." }
      ]
    }
  ]
}`,
      temperature: 0.35,
      maxOutputTokens: 1800,
    });

    // -------------------------------------------------------------------------
    // CALL 5 (OPTIONAL): WRITING ASSIST for AI-Random or Missing Model Answers
    // -------------------------------------------------------------------------
    const needWritingAssist = body.writings.filter(
      (w) => w.source === "ai-random" || !w.modelAnswer?.trim()
    );

    const polishedMap = new Map<
      string,
      { id: string; question: string; modelAnswer: string }
    >();

    if (needWritingAssist.length > 0) {
      const writingRes = await generateAiJson<RawWritingAssistOutput>({
        systemInstruction: baseSystem,
        userPrompt: `Create Class ${classLevel} Writing Skill items for the entries below.
${needWritingAssist
  .map((w) =>
    w.source === "ai-random"
      ? `- id: "${w.id}" | Invent a fresh Class ${classLevel} ${w.type} question (with 4–5 short hints) worth ${w.marks} marks AND a concise modelAnswer.`
      : `- id: "${w.id}" | Keep the exact question ("${w.question}") and write a clean Class ${classLevel} modelAnswer.`
  )
  .join("\n")}

Return JSON:
{
  "writingPolished": [
    { "id": "...", "question": "...", "modelAnswer": "..." }
  ]
}`,
        temperature: 0.45,
        maxOutputTokens: 1400,
      });

      for (const item of writingRes.data?.writingPolished ?? []) {
        if (item?.id) polishedMap.set(item.id, item);
      }
    }

    const writingInstruction =
      body.writings.length === 1
        ? `Answer the following writing question: (${writingMarks} Marks)`
        : body.writingAttemptMode === "any_one"
          ? `Attempt ANY ONE of the following writing questions: (${writingMarks} Marks)`
          : body.writingAttemptMode === "any_two"
            ? `Attempt ANY TWO of the following writing questions: (${Math.round(writingMarks / 2)} × 2 = ${writingMarks} Marks)`
            : `Answer ALL of the following writing questions: (Total ${writingMarks} Marks)`;

    const writingQuestions = body.writings.map((w) => {
      const polished = polishedMap.get(w.id);
      const baseQ = polished?.question?.trim() || w.question.trim();
      const hintsLine =
        w.hints && w.hints.length > 0
          ? `\nHints: ${w.hints.join(" - ")}`
          : "";
      const limitLine = w.wordLimit ? ` (Word limit: ${w.wordLimit})` : "";
      const typeTag = `[${w.type.replace(/_/g, " ")}] `;

      return {
        text: `${typeTag}${baseQ}${limitLine}${hintsLine}`,
        marks: Math.max(1, Math.round(Number(w.marks) || 5)),
        options: [],
        correctAnswer:
          polished?.modelAnswer?.trim() ||
          w.modelAnswer?.trim() ||
          "Model answer can be reviewed in the chapter notes.",
        explanation: w.chapterTitle
          ? `Source: ${w.chapterTitle}`
          : w.source === "ai-random"
            ? "Gemini AI writing prompt"
            : "Custom writing prompt",
      };
    });

    const sections: SerializedTestSection[] = [
      {
        id: "sec-seen-1",
        type: "SEEN",
        title:
          seen1Res.data?.sectionTitle ||
          `Reading Comprehension (Seen 1): ${ch1.title}`,
        contentId: body.seenChapter1Id,
        customText: seen1Res.data?.excerpt || ch1.fullText.slice(0, 1100),
        groups: normalizeGroups(seen1Res.data?.groups, "seen1"),
      },
      {
        id: "sec-seen-2",
        type: "SEEN",
        title:
          seen2Res.data?.sectionTitle ||
          `Reading Comprehension (Seen 2): ${ch2.title}`,
        contentId: body.seenChapter2Id,
        customText: seen2Res.data?.excerpt || ch2.fullText.slice(0, 750),
        groups: normalizeGroups(seen2Res.data?.groups, "seen2"),
      },
      {
        id: "sec-unseen",
        type: "UNSEEN",
        title: unseenRes.data?.passageTitle
          ? `Reading Comprehension (Unseen) - ${unseenRes.data.passageTitle}`
          : unseenRes.data?.sectionTitle || "Reading Comprehension (Unseen)",
        customText: unseenRes.data?.passage || "",
        groups: normalizeGroups(unseenRes.data?.groups, "unseen"),
      },
      {
        id: "sec-grammar",
        type: "GRAMMAR",
        title: grammarRes.data?.sectionTitle || "Grammar & Vocabulary",
        groups: normalizeGroups(grammarRes.data?.groups, "grammar"),
      },
      {
        id: "sec-writing",
        type: "WRITING",
        title: "Writing Skills",
        groups: [
          {
            id: "writing-grp-1",
            type: "WRITING",
            instruction: writingInstruction,
            questions: writingQuestions,
          },
        ],
      },
    ];

    const questionCount = sections.reduce(
      (sum, s) =>
        sum + s.groups.reduce((gs, g) => gs + g.questions.length, 0),
      0
    );

    const totalMarks =
      seen1Marks + seen2Marks + unseenMarks + grammarMarks + writingMarks;

    const draft: GeneratedPaperDraft = {
      id: `draft-${Date.now()}`,
      title:
        body.paperTitle?.trim() ||
        `Class ${classLevel} English Examination Paper`,
      schoolName: body.schoolName?.trim() || "",
      classLevel: String(classLevel),
      totalMarks,
      time: body.time?.trim() || "2 Hours 30 Minutes",
      sectionCount: sections.length,
      questionCount,
      sections,
      scopeChapterIds: [body.seenChapter1Id, body.seenChapter2Id],
      modelUsed: seen1Res.modelUsed,
    };

    return NextResponse.json({ ok: true, paper: draft });
  } catch (err) {
    console.error("[AI Generate Paper Error]", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error
            ? err.message
            : "Failed to generate question paper with Gemini AI.",
      },
      { status: 500 }
    );
  }
}
