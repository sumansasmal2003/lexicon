import { NextResponse, connection } from "next/server";
import { checkRateLimitAsync, rateLimitResponse } from "@/lib/rate-limit";
import { generateAiJson, isAiConfigured } from "@/lib/ai";
import {
  resolveChapterForIssue,
  runLocalGrammarHeuristic,
  type CheckerIssue,
  type CheckerToken,
  type SentenceAnalysisResult,
} from "@/lib/checker-rules";

interface AiAnalysisPayload {
  correctedText: string;
  naturalUpgrade: string;
  isCorrect: boolean;
  accuracyScore: number;
  cefrEstimate: string;
  structure?: {
    tense?: string;
    voice?: string;
    sentenceType?: string;
    clauseSummaryEn?: string;
    clauseSummaryBn?: string;
  };
  summary?: {
    en?: string;
    bn?: string;
  };
  issues?: {
    original?: string;
    corrected?: string;
    category?: string;
    explanationEn?: string;
    explanationBn?: string;
    chapterNumber?: string | number;
  }[];
  tokens?: {
    word?: string;
    pos?: string;
    role?: string;
  }[];
}

export async function POST(req: Request) {
  await connection();

  const rl = await checkRateLimitAsync(req, "sentence-checker", 30, 5 * 60_000);
  if (!rl.allowed) return rateLimitResponse(rl);

  let body: { text?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body." },
      { status: 400 }
    );
  }

  const text = String(body.text ?? "").trim();
  if (text.length < 3 || text.length > 1200) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please enter between 3 and 1,200 characters of English text.",
      },
      { status: 400 }
    );
  }

  if (!isAiConfigured()) {
    const local = runLocalGrammarHeuristic(text);
    return NextResponse.json({ ok: true, analysis: local });
  }

  const systemInstruction = `You are the Lexicon Bilingual English Grammar Analyzer (English + বাংলা) for students preparing for WBBSE, WBCHSE, WBCS, SSC, and IELTS.
Analyze the user's English sentence or short paragraph with surgical grammatical accuracy.
Return STRICT JSON only.
Chapter number mapping (use these exact 2-digit Lexicon chapter numbers for issues[].chapterNumber):
03=Parts of Speech, 05=Number/Countability, 07=Pronouns, 08=Articles, 09=Determiners, 10=Adjectives, 11=Degrees of Comparison, 14=Verb Forms/Irregular Verbs, 15=Word Order, 19=Present Tenses, 20=Past Tenses, 21=Future Tenses, 23=Tense Sequence, 24=Subject-Verb Agreement, 25=Adverbs, 27=Modals, 29=Prepositions, 30=Appropriate Prepositions, 31=Phrasal Verbs, 32=Conjunctions, 33=Infinitives & Gerunds, 34=Participles, 35=Causatives, 37=Noun/Adverb Clauses, 38=Relative Clauses, 39=Sentence Structure, 40=Question Tags, 41=Active/Passive Voice, 43=Reported Speech, 44=Conditionals, 45=Wishes/Preferences, 47=Punctuation, 48=Spelling, 50=Modifiers, 51=Parallelism, 52=Confusable Words & Redundancy, 53=Error Spotting, 55=Inversion, 59=Register & Style.
Provide clear, concise explanations in both English and authentic Bengali script (বাংলা).
For tokens[], break down up to the first 18 words of the corrected sentence with part of speech (Noun, Verb, Aux, Adj, Adv, Prep, Det, Pron, Conj) and syntactic role (Subject, Main Verb, Object, Modifier, Complement, Prepositional Phrase, etc.).`;

  const userPrompt = `Analyze this English text:
---
${text}
---

Return JSON matching:
{
  "correctedText": "grammatically corrected version preserving meaning",
  "naturalUpgrade": "a slightly more natural, fluent exam-grade phrasing",
  "isCorrect": false,
  "accuracyScore": 78,
  "cefrEstimate": "B1",
  "structure": {
    "tense": "e.g. Past Simple / Present Perfect Continuous",
    "voice": "Active Voice | Passive Voice | Mixed",
    "sentenceType": "Simple | Compound | Complex (Declarative/Interrogative)",
    "clauseSummaryEn": "1-sentence breakdown of main & subordinate clauses",
    "clauseSummaryBn": "বাক্যের প্রধান ও অপ্রধান খণ্ডবাক্যের সহজ বাংলা ব্যাখ্যা"
  },
  "summary": {
    "en": "1-2 sentence encouraging diagnostic summary",
    "bn": "১-২ বাক্যে বাংলায় সারসংক্ষেপ"
  },
  "issues": [
    {
      "original": "exact wrong phrase",
      "corrected": "exact fixed phrase",
      "category": "e.g. Subject-Verb Agreement",
      "explanationEn": "concise rule explanation",
      "explanationBn": "সহজ বাংলায় নিয়ম ব্যাখ্যা",
      "chapterNumber": "24"
    }
  ],
  "tokens": [
    { "word": "She", "pos": "Pronoun", "role": "Subject" }
  ]
}`;

  try {
    const { data, modelUsed } = await generateAiJson<AiAnalysisPayload>({
      systemInstruction,
      userPrompt,
      temperature: 0.2,
      maxOutputTokens: 2000,
      quality: "balanced",
    });

    const issues: CheckerIssue[] = Array.isArray(data?.issues)
      ? data.issues
          .slice(0, 12)
          .map((item) => {
            const cat = String(item?.category ?? "Grammar").trim() || "Grammar";
            return {
              original: String(item?.original ?? "").trim(),
              corrected: String(item?.corrected ?? "").trim(),
              category: cat,
              explanationEn: String(item?.explanationEn ?? "").trim(),
              explanationBn: String(item?.explanationBn ?? "").trim(),
              chapter: resolveChapterForIssue(cat, item?.chapterNumber),
            };
          })
          .filter((x) => x.original || x.corrected || x.explanationEn)
      : [];

    const tokens: CheckerToken[] = Array.isArray(data?.tokens)
      ? data.tokens
          .slice(0, 20)
          .map((t) => ({
            word: String(t?.word ?? "").trim(),
            pos: String(t?.pos ?? "").trim(),
            role: String(t?.role ?? "").trim(),
          }))
          .filter((t) => t.word.length > 0)
      : [];

    const correctedText = String(data?.correctedText ?? text).trim() || text;
    const isCorrect =
      typeof data?.isCorrect === "boolean" ? data.isCorrect : issues.length === 0;

    const analysis: SentenceAnalysisResult = {
      originalText: text,
      correctedText,
      naturalUpgrade:
        String(data?.naturalUpgrade ?? correctedText).trim() || correctedText,
      isCorrect,
      accuracyScore: Math.max(
        0,
        Math.min(100, Math.round(Number(data?.accuracyScore) || (isCorrect ? 98 : 70)))
      ),
      cefrEstimate: String(data?.cefrEstimate ?? "B1").slice(0, 12),
      structure: {
        tense: String(data?.structure?.tense ?? "Standard").slice(0, 80),
        voice: String(data?.structure?.voice ?? "Active Voice").slice(0, 40),
        sentenceType: String(data?.structure?.sentenceType ?? "Declarative").slice(0, 60),
        clauseSummaryEn: String(data?.structure?.clauseSummaryEn ?? "").slice(0, 320),
        clauseSummaryBn: String(data?.structure?.clauseSummaryBn ?? "").slice(0, 320),
      },
      summary: {
        en:
          String(data?.summary?.en ?? "").trim() ||
          (isCorrect
            ? "Grammatically sound sentence."
            : `Found ${issues.length} grammar improvement(s).`),
        bn: String(data?.summary?.bn ?? "").trim(),
      },
      issues,
      tokens,
      mode: "gemini",
      modelUsed,
    };

    return NextResponse.json({ ok: true, analysis });
  } catch (err) {
    console.warn("[POST /api/checker/analyze] AI error, falling back to local scanner:", err);
    const fallback = runLocalGrammarHeuristic(text);
    return NextResponse.json({
      ok: true,
      analysis: fallback,
      warning: "AI temporarily unavailable; showing local grammar scan.",
    });
  }
}
