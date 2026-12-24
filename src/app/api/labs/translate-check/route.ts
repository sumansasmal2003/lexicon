import { NextResponse, connection } from "next/server";
import { checkRateLimitAsync, rateLimitResponse } from "@/lib/rate-limit";
import { generateAiJson, isAiConfigured } from "@/lib/ai";

interface AiTranslationFeedback {
  scoreOutOf10: number;
  verdictEn: string;
  verdictBn: string;
  naturalTranslation: string;
  fixes: {
    issue: string;
    suggestion: string;
    reasonBn: string;
  }[];
}

export async function POST(req: Request) {
  await connection();

  const rl = await checkRateLimitAsync(
    req,
    "translation-check",
    25,
    5 * 60_000
  );
  if (!rl.allowed) return rateLimitResponse(rl);

  let body: {
    bengali?: string;
    userTranslation?: string;
    modelAnswer?: string;
    grammarFocus?: string;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body." },
      { status: 400 }
    );
  }

  const bengali = String(body.bengali ?? "").trim();
  const userTranslation = String(body.userTranslation ?? "").trim();
  const modelAnswer = String(body.modelAnswer ?? "").trim();
  const grammarFocus = String(body.grammarFocus ?? "").trim();

  if (!bengali || userTranslation.length < 3 || userTranslation.length > 1000) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please type your English translation before asking AI to grade it.",
      },
      { status: 400 }
    );
  }

  if (!isAiConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "GEMINI_API_KEY is not configured. Use Instant Check for offline scoring.",
      },
      { status: 503 }
    );
  }

  const systemInstruction = `You are a warm, strict bilingual English Examiner for WBBSE, WBCHSE, WBCS, and PSC Bengali-to-English translation papers.
Evaluate the student's English translation of the Bengali source text accurately. Accept valid alternative phrasings if meaning, tense, voice, and idiomatic tone are faithful.
Return STRICT JSON only.`;

  const userPrompt = `Bengali source: "${bengali}"
Grammar focus: ${grammarFocus || "General accuracy"}
Reference model: "${modelAnswer}"
Student's translation: "${userTranslation}"

Return JSON:
{
  "scoreOutOf10": 8,
  "verdictEn": "1-2 sentence assessment of meaning accuracy, tense, and phrasing",
  "verdictBn": "১-২ বাক্যে বাংলায় মূল্যায়ন",
  "naturalTranslation": "a crisp, natural exam-ready English translation",
  "fixes": [
    {
      "issue": "specific word/tense/preposition mistake in student's attempt",
      "suggestion": "better English wording",
      "reasonBn": "সংক্ষিপ্ত বাংলা ব্যাখ্যা"
    }
  ]
}`;

  try {
    const { data, modelUsed } = await generateAiJson<AiTranslationFeedback>({
      systemInstruction,
      userPrompt,
      temperature: 0.25,
      maxOutputTokens: 1100,
      quality: "fast",
    });

    const feedback: AiTranslationFeedback = {
      scoreOutOf10: Math.max(
        0,
        Math.min(10, Math.round(Number(data?.scoreOutOf10) || 0))
      ),
      verdictEn: String(data?.verdictEn ?? "").trim(),
      verdictBn: String(data?.verdictBn ?? "").trim(),
      naturalTranslation:
        String(data?.naturalTranslation ?? modelAnswer).trim() || modelAnswer,
      fixes: Array.isArray(data?.fixes)
        ? data.fixes
            .slice(0, 6)
            .map((f) => ({
              issue: String(f?.issue ?? "").trim(),
              suggestion: String(f?.suggestion ?? "").trim(),
              reasonBn: String(f?.reasonBn ?? "").trim(),
            }))
            .filter((f) => f.issue || f.suggestion)
        : [],
    };

    return NextResponse.json({ ok: true, feedback, modelUsed });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error
            ? err.message
            : "AI examiner could not grade this translation right now.",
      },
      { status: 502 }
    );
  }
}
