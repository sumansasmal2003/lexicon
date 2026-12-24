import { NextResponse, connection } from "next/server";
import { searchGrammarFromDb } from "@/lib/grammar-db";
import { getWritingHubFromDb } from "@/lib/writing-db";
import { connectDB, isMongoConfigured } from "@/lib/mongodb";
import Chapter from "@/models/Chapter";
import type { SearchFilterTab, SearchIndexItem, SearchResult } from "@/curriculum/search-index";

export type UnifiedSearchTab =
  | "all"
  | "lesson"
  | "section"
  | "formula"
  | "term"
  | "writing"
  | "textbook";

const LAB_ITEMS: SearchIndexItem[] = [
  {
    id: "lab:irregular-verbs",
    kind: "term",
    href: "/labs?lab=verbs",
    stageSlug: "stage-2",
    stageNumber: "LAB",
    stageTitle: { en: "Practice Labs", bn: "প্র্যাকটিস ল্যাব" },
    lessonNumber: "14",
    lessonSlug: "verb-forms-and-conjugation",
    lessonTitle: { en: "Irregular Verbs Lab", bn: "Irregular Verbs ল্যাব" },
    cefr: "A1–B2",
    readTime: "Lab",
    title: { en: "Irregular Verbs Lab (108 Verbs)", bn: "Irregular Verbs ল্যাব (১০৮টি)" },
    subtitle: {
      en: "AAA–ABC memory patterns, pronunciation audio & 3D flashcards",
      bn: "প্যাটার্ন ভিত্তিক অনুশীলন, উচ্চারণ ও ফ্ল্যাশকার্ড",
    },
    primarySearch: "irregular verbs lab v1 v2 v3 conjugation flashcards",
    bodySearch: "aaa abb aba abc verbs audio self test",
    snippetPool: ["108 irregular verbs grouped by memory pattern with flashcards."],
  },
  {
    id: "lab:tense-matrix",
    kind: "term",
    href: "/labs?lab=tenses",
    stageSlug: "stage-3",
    stageNumber: "LAB",
    stageTitle: { en: "Practice Labs", bn: "প্র্যাকটিস ল্যাব" },
    lessonNumber: "19",
    lessonSlug: "present-tenses",
    lessonTitle: { en: "12-Tense Visual Matrix", bn: "১২-Tense টাইমলাইন ছক" },
    cefr: "A2–B1",
    readTime: "Lab",
    title: { en: "12-Tense Visual Matrix", bn: "১২-Tense টাইমলাইন ছক" },
    subtitle: {
      en: "Interactive timeline, aspect grid, signal words & formulas",
      bn: "ইন্টারঅ্যাক্টিভ টাইমলাইন, সূত্র ও চেনার উপায়",
    },
    primarySearch: "12 tense matrix timeline present past future continuous perfect",
    bodySearch: "interactive tense formulas signal words",
    snippetPool: ["Interactive visual timeline covering all 12 English tenses."],
  },
  {
    id: "lab:voice-transformer",
    kind: "term",
    href: "/labs?lab=voice",
    stageSlug: "stage-5",
    stageNumber: "LAB",
    stageTitle: { en: "Practice Labs", bn: "প্র্যাকটিস ল্যাব" },
    lessonNumber: "41",
    lessonSlug: "active-and-passive-voice",
    lessonTitle: { en: "Voice Transformer", bn: "Voice Transformer" },
    cefr: "B1–B2",
    readTime: "Lab",
    title: { en: "Active ↔ Passive Voice Transformer", bn: "Active ↔ Passive রূপান্তর ল্যাব" },
    subtitle: {
      en: "Animated subject-verb-object swapper for core & advanced voice",
      bn: "অ্যানিমেটেড Active-Passive রূপান্তর",
    },
    primarySearch: "voice transformer active passive swap lab",
    bodySearch: "subject object verb v3 preposition",
    snippetPool: ["Live animated Active to Passive voice converter."],
  },
  {
    id: "lab:error-spotting",
    kind: "term",
    href: "/labs?lab=errors",
    stageSlug: "stage-6",
    stageNumber: "LAB",
    stageTitle: { en: "Practice Labs", bn: "প্র্যাকটিস ল্যাব" },
    lessonNumber: "53",
    lessonSlug: "error-spotting-lab",
    lessonTitle: { en: "Error-Spotting Workbench", bn: "Error-Spotting ল্যাব" },
    cefr: "B2–C1",
    readTime: "Lab",
    title: { en: "Error-Spotting Workbench", bn: "Error-Spotting ল্যাব" },
    subtitle: {
      en: "14 competitive exam cases & 7-point diagnostic scanner",
      bn: "১৪টি পরীক্ষার কেস ও ৭-দফা ডায়াগনস্টিক স্ক্যানার",
    },
    primarySearch: "error spotting lab sentence correction exam workbench",
    bodySearch: "diagnostic scanner grammar mistakes",
    snippetPool: ["14 competitive exam error-spotting cases with explanations."],
  },
  {
    id: "lab:translation",
    kind: "term",
    href: "/labs?lab=translation",
    stageSlug: "stage-5",
    stageNumber: "LAB",
    stageTitle: { en: "Practice Labs", bn: "প্র্যাকটিস ল্যাব" },
    lessonNumber: "46",
    lessonSlug: "transformation-and-synthesis",
    lessonTitle: { en: "BN → EN Translation Lab", bn: "বাংলা → ইংরেজি অনুবাদ ল্যাব" },
    cefr: "A2–C1",
    readTime: "Lab",
    title: { en: "Bengali → English Translation Lab (24 Drills)", bn: "বাংলা → ইংরেজি অনুবাদ ল্যাব (২৪টি)" },
    subtitle: {
      en: "WBBSE, WBCHSE, WBCS & passage translation with instant & AI grading",
      bn: "বোর্ড, WBCS ও অনুচ্ছেদ অনুবাদ অনুশীলন",
    },
    primarySearch: "translation lab bengali to english bangla translate wbcs wbbse passage",
    bodySearch: "anubad অনুবাদ বাংলা ইংরেজি examiner grading",
    snippetPool: ["24 graded Bengali-to-English translation prompts with instant & AI grading."],
  },
  {
    id: "lab:dictation",
    kind: "term",
    href: "/labs?lab=dictation",
    stageSlug: "stage-6",
    stageNumber: "LAB",
    stageTitle: { en: "Practice Labs", bn: "প্র্যাকটিস ল্যাব" },
    lessonNumber: "48",
    lessonSlug: "spelling-and-uk-us-english",
    lessonTitle: { en: "Listening & Dictation Lab", bn: "শ্রবণ ও বানান অনুশীলন ল্যাব" },
    cefr: "A2–C1",
    readTime: "Lab",
    title: { en: "Listening & Dictation Lab", bn: "শ্রবণ ও বানান অনুশীলন ল্যাব" },
    subtitle: {
      en: "Hear sentences at normal/slow speed & check word-by-word spelling",
      bn: "ইংরেজি বাক্য শুনে টাইপ করুন ও বানান যাচাই করুন",
    },
    primarySearch: "listening dictation spelling homophones punctuation audio lab",
    bodySearch: "slow speed vocab deck dictation practice",
    snippetPool: ["24 curated dictation drills + personal Vocab Deck listening practice."],
  },
  {
    id: "tool:sentence-checker",
    kind: "term",
    href: "/checker",
    stageSlug: "stage-6",
    stageNumber: "AI",
    stageTitle: { en: "AI Tools", bn: "AI টুলস" },
    lessonNumber: "53",
    lessonSlug: "error-spotting-lab",
    lessonTitle: { en: "AI Sentence Checker", bn: "AI বাক্য ও গ্রামার চেকার" },
    cefr: "A1–C2",
    readTime: "Tool",
    title: { en: "AI Sentence Analyzer & Grammar Checker", bn: "AI বাক্য বিশ্লেষক ও গ্রামার চেকার" },
    subtitle: {
      en: "Paste any sentence for word diff, tense/clause anatomy & chapter links",
      bn: "বাক্যের ভুল সংশোধন, বাংলা ব্যাখ্যা ও অধ্যায়ের লিংক",
    },
    primarySearch: "sentence checker grammar analyzer proofread fix mistakes ai diff",
    bodySearch: "part of speech tense voice clause breakdown",
    snippetPool: ["Analyze any English sentence for grammar errors, clause structure & chapter links."],
  },
];

export async function GET(req: Request) {
  await connection();
  const url = new URL(req.url);
  const q = (url.searchParams.get("q") ?? "").trim().slice(0, 120);
  const qLower = q.toLowerCase();
  const rawTab = (url.searchParams.get("tab") ?? "all") as UnifiedSearchTab;
  const limitParam = Number(url.searchParams.get("limit") ?? 30);
  const limit = Number.isFinite(limitParam)
    ? Math.max(1, Math.min(60, Math.floor(limitParam)))
    : 30;

  try {

    const grammarTab: SearchFilterTab =
      rawTab === "writing" || rawTab === "textbook" ? "all" : rawTab;

    const [grammarData, writingHub, textbookMatches] = await Promise.all([
      searchGrammarFromDb(q, grammarTab, limit),
      getWritingHubFromDb(),
      (async () => {
        if (!isMongoConfigured()) return [];
        try {
          await connectDB();
          const filter = q
            ? {
                $or: [
                  { title: { $regex: q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" } },
                  { author: { $regex: q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" } },
                ],
              }
            : {};
          interface TextbookSearchDoc {
            _id: unknown;
            title?: string;
            author?: string;
            classLevel?: number;
            chapterNumber?: number;
          }
          const docs = (await Chapter.find(filter, { title: 1, author: 1, classLevel: 1, chapterNumber: 1 })
            .sort({ classLevel: 1, chapterNumber: 1 })
            .limit(12)
            .lean()) as unknown as TextbookSearchDoc[];
          return docs;
        } catch {
          return [];
        }
      })(),
    ]);

    // Filter writing guides
    const writingResults: SearchResult[] = [];
    for (const g of writingHub.guides) {
      const hay = `${g.number} ${g.title.en} ${g.title.bn} ${g.subtitle.en} ${g.examTags.join(" ")}`.toLowerCase();
      if (q && !hay.includes(qLower)) continue;
      writingResults.push({
        score: q ? (g.title.en.toLowerCase().includes(qLower) ? 185 : 110) : 60,
        snippet: g.subtitle.en,
        item: {
          id: `writing:${g.slug}`,
          kind: "lesson",
          href: `/writing/${g.slug}`,
          stageSlug: "stage-1",
          stageNumber: `W${g.number}`,
          stageTitle: { en: "Writing Studio", bn: "রাইটিং স্টুডিও" },
          lessonNumber: `W${g.number}`,
          lessonSlug: g.slug,
          lessonTitle: g.title,
          cefr: g.cefr,
          readTime: `${g.modelCount} models`,
          title: g.title,
          subtitle: g.subtitle,
          primarySearch: hay,
          bodySearch: hay,
          snippetPool: [g.subtitle.en],
        },
      });
    }

    // Filter lab quick-launches
    const labResults: SearchResult[] = [];
    if (q) {
      for (const lab of LAB_ITEMS) {
        if (lab.primarySearch.includes(qLower) || lab.bodySearch.includes(qLower)) {
          labResults.push({ item: lab, score: 175, snippet: lab.subtitle?.en });
        }
      }
    }

    // Map textbook chapters
    const textbookResults: SearchResult[] = textbookMatches.map((ch) => ({
      score: 140,
      snippet: ch.author
        ? `Class ${ch.classLevel} Textbook · by ${ch.author}`
        : `Class ${ch.classLevel} English Textbook Chapter`,
      item: {
        id: `textbook:${String(ch._id)}`,
        kind: "lesson",
        href: `/textbooks/chapter/${String(ch._id)}`,
        stageSlug: "stage-1",
        stageNumber: `C${ch.classLevel}`,
        stageTitle: { en: `Class ${ch.classLevel} Textbook`, bn: `শ্রেণি ${ch.classLevel} পাঠ্যবই` },
        lessonNumber: ch.chapterNumber ? String(ch.chapterNumber) : `C${ch.classLevel}`,
        lessonSlug: String(ch._id),
        lessonTitle: { en: String(ch.title), bn: String(ch.title) },
        cefr: `Class ${ch.classLevel}`,
        readTime: "Textbook",
        title: { en: String(ch.title), bn: String(ch.title) },
        subtitle: {
          en: ch.author ? `by ${String(ch.author)}` : "Bilingual textbook units & solved activities",
          bn: ch.author ? `লেখক: ${String(ch.author)}` : "পাঠ্যবই অধ্যায় ও সমাধান",
        },
        primarySearch: String(ch.title).toLowerCase(),
        bodySearch: String(ch.author ?? "").toLowerCase(),
        snippetPool: [],
      },
    }));

    let merged: SearchResult[];
    if (rawTab === "writing") {
      merged = writingResults.slice(0, limit);
    } else if (rawTab === "textbook") {
      merged = textbookResults.slice(0, limit);
    } else if (rawTab === "all") {
      merged = q
        ? [...labResults, ...grammarData.results, ...writingResults, ...textbookResults]
            .sort((a, b) => b.score - a.score)
            .slice(0, limit)
        : [...grammarData.results.slice(0, 6), ...labResults, ...writingResults.slice(0, 3), ...textbookResults.slice(0, 2)];
    } else {
      merged = grammarData.results.slice(0, limit);
    }

    const totalWriting = writingResults.length;
    const totalTextbooks = textbookResults.length;

    return NextResponse.json({
      ok: true,
      source: grammarData.source,
      stats: {
        ...grammarData.stats,
        writing: writingHub.guides.length,
        textbooks: textbookMatches.length,
        total: grammarData.stats.total + writingHub.guides.length + textbookMatches.length,
      },
      results: merged,
      counts: {
        ...grammarData.counts,
        writing: totalWriting,
        textbook: totalTextbooks,
        all: grammarData.counts.all + (q ? totalWriting + totalTextbooks + labResults.length : 0),
      },
    });
  } catch (err) {
    console.error("[GET /api/search]", err);
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Search failed." },
      { status: 500 }
    );
  }
}
