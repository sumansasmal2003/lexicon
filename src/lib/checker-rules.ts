import { CURRICULUM_STAGES } from "@/curriculum/meta";

export interface CheckerChapterLink {
  number: string;
  href: string;
  titleEn: string;
  titleBn: string;
}

export interface CheckerIssue {
  original: string;
  corrected: string;
  category: string;
  explanationEn: string;
  explanationBn: string;
  chapter: CheckerChapterLink;
}

export interface CheckerToken {
  word: string;
  pos: string;
  role: string;
}

export interface SentenceAnalysisResult {
  originalText: string;
  correctedText: string;
  naturalUpgrade: string;
  isCorrect: boolean;
  accuracyScore: number;
  cefrEstimate: string;
  structure: {
    tense: string;
    voice: string;
    sentenceType: string;
    clauseSummaryEn: string;
    clauseSummaryBn: string;
  };
  summary: {
    en: string;
    bn: string;
  };
  issues: CheckerIssue[];
  tokens: CheckerToken[];
  mode: "gemini" | "local-heuristic";
  modelUsed?: string;
}

const CHAPTER_BY_NUMBER = new Map<string, CheckerChapterLink>();
for (const stage of CURRICULUM_STAGES) {
  for (const l of stage.lessons) {
    CHAPTER_BY_NUMBER.set(l.number, {
      number: l.number,
      href: `/lessons/${l.stage}/${l.slug}`,
      titleEn: l.title.en,
      titleBn: l.title.bn,
    });
  }
}

const DEFAULT_CHAPTER: CheckerChapterLink =
  CHAPTER_BY_NUMBER.get("53") ?? {
    number: "53",
    href: "/lessons/stage-6/error-spotting-lab",
    titleEn: "Error Spotting & Correction Lab",
    titleBn: "ভুল নির্ণয় ও সংশোধন ল্যাব",
  };

const CATEGORY_TO_CHAPTER: [RegExp, string][] = [
  [/article|a\/an|the/i, "08"],
  [/determiner|quantifier|much|many|few|little/i, "09"],
  [/subject.?verb|agreement|sva/i, "24"],
  [/present.?tense/i, "19"],
  [/past.?tense|did\s*\+|v2/i, "20"],
  [/future.?tense/i, "21"],
  [/tense|sequence|since|for/i, "23"],
  [/appropriate.?preposition|collocation/i, "30"],
  [/phrasal/i, "31"],
  [/preposition/i, "29"],
  [/passive|voice/i, "41"],
  [/narration|reported|indirect|speech/i, "43"],
  [/conditional|if.?clause/i, "44"],
  [/wish|regret|subjunctive/i, "45"],
  [/gerund|infinitive/i, "33"],
  [/participle/i, "34"],
  [/causative/i, "35"],
  [/modal/i, "27"],
  [/degree|comparative|superlative/i, "11"],
  [/adjective/i, "10"],
  [/adverb/i, "25"],
  [/pronoun/i, "07"],
  [/noun|countable|plural|uncountable/i, "05"],
  [/relative.?clause|who|which|that/i, "38"],
  [/clause/i, "37"],
  [/punctuation|capital/i, "47"],
  [/spelling/i, "48"],
  [/modifier|dangling/i, "50"],
  [/parallel/i, "51"],
  [/confus|homophone|redundan/i, "52"],
  [/inversion/i, "55"],
  [/question|tag/i, "40"],
  [/conjunction/i, "32"],
  [/verb|irregular/i, "14"],
  [/word.?order|pattern/i, "15"],
  [/register|tone|style/i, "59"],
];

export function resolveChapterForIssue(
  category: string,
  chapterHint?: string | number
): CheckerChapterLink {
  if (chapterHint !== undefined && chapterHint !== null) {
    const padded = String(chapterHint).replace(/\D/g, "").padStart(2, "0");
    const exact = CHAPTER_BY_NUMBER.get(padded);
    if (exact) return exact;
  }
  for (const [re, num] of CATEGORY_TO_CHAPTER) {
    if (re.test(category)) {
      const hit = CHAPTER_BY_NUMBER.get(num);
      if (hit) return hit;
    }
  }
  return DEFAULT_CHAPTER;
}

interface HeuristicPattern {
  regex: RegExp;
  replace: (match: RegExpExecArray) => string;
  category: string;
  chapterNum: string;
  explanationEn: string;
  explanationBn: string;
}

const HEURISTIC_RULES: HeuristicPattern[] = [
  {
    regex: /\b(did\s+not|didn't)\s+(went|came|ate|saw|wrote|took|gave|made|spoke|knew|told|bought|brought|left|felt)\b/gi,
    replace: (m) => {
      const v1Map: Record<string, string> = {
        went: "go", came: "come", ate: "eat", saw: "see", wrote: "write",
        took: "take", gave: "give", made: "make", spoke: "speak", knew: "know",
        told: "tell", bought: "buy", brought: "bring", left: "leave", felt: "feel",
      };
      return `${m[1]} ${v1Map[m[2].toLowerCase()] ?? m[2]}`;
    },
    category: "Past Tense Auxiliary (did + V1)",
    chapterNum: "20",
    explanationEn: "After 'did' or 'didn't', always use the base verb (V1), never the past form (V2).",
    explanationBn: "'Did' বা 'didn't'-এর পর সর্বদা verb-এর মূল রূপ (V1) বসে, V2 নয়।",
  },
  {
    regex: /\b(discuss|discussing|discussed)\s+about\b/gi,
    replace: (m) => m[1],
    category: "Appropriate Preposition",
    chapterNum: "30",
    explanationEn: "'Discuss' is transitive and already means 'talk about'—never follow it with 'about'.",
    explanationBn: "'Discuss' একটি transitive verb; এর পর কখনো 'about' বসে না।",
  },
  {
    regex: /\b(return|returned|returning)\s+back\b/gi,
    replace: (m) => m[1],
    category: "Redundancy / Collocations",
    chapterNum: "52",
    explanationEn: "'Return' already means 'come/go back', so 'return back' is redundant.",
    explanationBn: "'Return' মানেই ফিরে আসা/যাওয়া, তাই এর সঙ্গে 'back' ব্যবহার বাহুল্য।",
  },
  {
    regex: /\bdespite\s+of\b/gi,
    replace: () => "despite",
    category: "Preposition Usage",
    chapterNum: "29",
    explanationEn: "Use 'despite' without 'of', or use 'in spite of'. Never combine them as 'despite of'.",
    explanationBn: "'Despite'-এর পর 'of' বসে না; 'despite' অথবা 'in spite of' ব্যবহার করুন।",
  },
  {
    regex: /\bcope\s+up\s+with\b/gi,
    replace: () => "cope with",
    category: "Appropriate Preposition",
    chapterNum: "30",
    explanationEn: "The standard idiom is 'cope with' (without 'up').",
    explanationBn: "সঠিক প্রয়োগ হলো 'cope with' ('up' ছাড়া)।",
  },
  {
    regex: /\b(he|she|it)\s+don't\b/gi,
    replace: (m) => `${m[1]} doesn't`,
    category: "Subject-Verb Agreement",
    chapterNum: "24",
    explanationEn: "Third-person singular subjects (he, she, it) take 'doesn't', not 'don't'.",
    explanationBn: "Third person singular (he, she, it)-এর সাথে 'don't' নয়, 'doesn't' বসে।",
  },
  {
    regex: /\bmore\s+(better|faster|taller|easier|harder|cheaper|stronger|smarter)\b/gi,
    replace: (m) => m[1],
    category: "Double Comparative",
    chapterNum: "11",
    explanationEn: "Avoid double comparatives like 'more better'—use the single comparative form.",
    explanationBn: "'More better'-এর মতো দ্বৈত comparative ভুল; শুধু 'better' ব্যবহার করুন।",
  },
  {
    regex: /\ban\s+(university|unique|uniform|useful|european|one-way|unanimous)\b/gi,
    replace: (m) => `a ${m[1]}`,
    category: "Articles (Sound Rule)",
    chapterNum: "08",
    explanationEn: "Words starting with a consonant /j/ ('yoo') or /w/ sound take 'a', not 'an'.",
    explanationBn: "শব্দের উচ্চারণ 'ইউ' (/j/) বা 'ওয়া' (/w/) ধ্বনি দিয়ে শুরু হলে 'an' নয়, 'a' বসে।",
  },
  {
    regex: /\bsince\s+(\d+|two|three|four|five|six|seven|eight|nine|ten|many|several)\s+(minutes?|hours?|days?|weeks?|months?|years?)\b/gi,
    replace: (m) => `for ${m[1]} ${m[2]}`,
    category: "Tense Signal (Since vs For)",
    chapterNum: "19",
    explanationEn: "Use 'for' with a duration of time (e.g. 'for three years') and 'since' with a starting point.",
    explanationBn: "সময়ের ব্যাপ্তি বোঝাতে 'since' নয়, 'for' বসে; নির্দিষ্ট শুরুর সময়ের আগে 'since' বসে।",
  },
  {
    regex: /\bmarried\s+with\b/gi,
    replace: () => "married to",
    category: "Appropriate Preposition",
    chapterNum: "30",
    explanationEn: "Use 'married to' someone, not 'married with'.",
    explanationBn: "কারো সাথে বিবাহিত বোঝাতে 'married with' নয়, 'married to' বসে।",
  },
  {
    regex: /\bgood\s+in\s+(english|math|maths|mathematics|cricket|music|grammar|science|drawing|swimming)\b/gi,
    replace: (m) => `good at ${m[1]}`,
    category: "Appropriate Preposition",
    chapterNum: "30",
    explanationEn: "Use 'good at' for skills and subjects, not 'good in'.",
    explanationBn: "কোনো বিষয় বা দক্ষতায় ভালো বোঝাতে 'good in' নয়, 'good at' বসে।",
  },
  {
    regex: /\b(have|has|had)\s+(went|saw|wrote|ate|spoke|took|gave|broke|drove|chose|fell|ran)\b/gi,
    replace: (m) => {
      const v3Map: Record<string, string> = {
        went: "gone", saw: "seen", wrote: "written", ate: "eaten",
        spoke: "spoken", took: "taken", gave: "given", broke: "broken",
        drove: "driven", chose: "chosen", fell: "fallen", ran: "run",
      };
      return `${m[1]} ${v3Map[m[2].toLowerCase()] ?? m[2]}`;
    },
    category: "Verb Forms (have/has/had + V3)",
    chapterNum: "14",
    explanationEn: "Perfect tenses ('have/has/had') always require the Past Participle (V3), not V2.",
    explanationBn: "Perfect tense-এ 'have/has/had'-এর পর সর্বদা Past Participle (V3) বসে।",
  },
];

export function runLocalGrammarHeuristic(text: string): SentenceAnalysisResult {
  const originalText = text.trim();
  let correctedText = originalText;
  const issues: CheckerIssue[] = [];

  for (const rule of HEURISTIC_RULES) {
    rule.regex.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = rule.regex.exec(originalText)) !== null) {
      const orig = m[0];
      const fix = rule.replace(m);
      if (orig.toLowerCase() !== fix.toLowerCase()) {
        issues.push({
          original: orig,
          corrected: fix,
          category: rule.category,
          explanationEn: rule.explanationEn,
          explanationBn: rule.explanationBn,
          chapter: resolveChapterForIssue(rule.category, rule.chapterNum),
        });
        correctedText = correctedText.replace(orig, fix);
      }
    }
  }

  if (correctedText.length > 0 && /^[a-z]/.test(correctedText)) {
    const cap = correctedText[0].toUpperCase() + correctedText.slice(1);
    issues.push({
      original: correctedText.slice(0, 12),
      corrected: cap.slice(0, 12),
      category: "Capitalization",
      explanationEn: "Start every sentence with a capital letter.",
      explanationBn: "প্রতিটি বাক্যের প্রথম অক্ষর বড় হাতের (Capital letter) হওয়া উচিত।",
      chapter: resolveChapterForIssue("punctuation", "47"),
    });
    correctedText = cap;
  }

  const isCorrect = issues.length === 0;
  const accuracyScore = Math.max(35, 100 - issues.length * 16);

  return {
    originalText,
    correctedText,
    naturalUpgrade: correctedText,
    isCorrect,
    accuracyScore,
    cefrEstimate: isCorrect ? "B1–B2" : "A2–B1",
    structure: {
      tense: "Detected via Local Scanner",
      voice: /\b(is|are|was|were|been|be)\s+\w+(ed|en|wn|nt)\s+by\b/i.test(
        correctedText
      )
        ? "Passive Voice"
        : "Active Voice",
      sentenceType: correctedText.endsWith("?")
        ? "Interrogative"
        : correctedText.endsWith("!")
          ? "Exclamatory"
          : "Declarative",
      clauseSummaryEn:
        "Local offline rule scanner active. Configure GEMINI_API_KEY in .env.local for deep AI clause & token parsing.",
      clauseSummaryBn:
        "লোকাল অফলাইন স্ক্যানার চালু আছে। গভীর AI বিশ্লেষণের জন্য .env.local-এ GEMINI_API_KEY যোগ করুন।",
    },
    summary: isCorrect
      ? {
          en: "No common exam-trap errors detected by the local scanner.",
          bn: "লোকাল স্ক্যানারে কোনো সাধারণ পরীক্ষার ভুল ধরা পড়েনি।",
        }
      : {
          en: `Detected ${issues.length} grammar issue${issues.length === 1 ? "" : "s"} with direct Lexicon chapter links.`,
          bn: `${issues.length}টি ব্যাকরণগত ভুল ধরা পড়েছে এবং সংশ্লিষ্ট অধ্যায়ের লিংক যুক্ত করা হয়েছে।`,
        },
    issues,
    tokens: [],
    mode: "local-heuristic",
  };
}
