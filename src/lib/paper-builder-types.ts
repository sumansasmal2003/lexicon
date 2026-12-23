import type {
  SerializedDbWriting,
  SerializedTestPaper,
  TextbookWritingType,
} from "./textbook-types";

export interface ChapterOptionForBuilder {
  id: string;
  classLevel: number;
  chapterNumber?: number;
  title: string;
  author?: string;
  unitCount: number;
  paragraphCount: number;
  wordCount: number;
  writingCount: number;
}

export interface ClassWritingCandidate extends SerializedDbWriting {
  source: "chapter" | "global";
  chapterId?: string;
  chapterNumber?: number;
  chapterTitle?: string;
  unitTitle?: string;
}

export interface ClassBuilderBundle {
  classLevel: number;
  chapters: ChapterOptionForBuilder[];
  chapterWritings: ClassWritingCandidate[];
  globalWritings: ClassWritingCandidate[];
}

export interface GrammarTopicPreset {
  id: string;
  label: string;
  bnLabel: string;
  category: "core" | "foundational" | "transformation";
  defaultFormat: string;
  defaultMarks: number;
}

export interface SelectedGrammarItem {
  id: string;
  label: string;
  instructionHint: string;
  marks: number;
}

export interface SelectedWritingInput {
  id: string;
  source: "chapter" | "global" | "custom" | "ai-random";
  type: TextbookWritingType | "LETTER" | "BIOGRAPHY" | "REPORT";
  title?: string;
  chapterTitle?: string;
  question: string;
  hints?: string[];
  wordLimit?: string;
  modelAnswer?: string;
  marks: number;
}

export type WritingAttemptMode = "all" | "any_one" | "any_two";

export interface GeneratePaperRequest {
  classLevel: number;
  paperTitle: string;
  schoolName?: string;
  time: string;
  seenChapter1Id: string;
  seenChapter1Marks: number; // default 20
  seenChapter2Id: string;
  seenChapter2Marks: number; // default 10
  unseenMarks: number; // default 15
  unseenTopicHint?: string;
  grammarMarks: number; // default 15
  grammarTopics: SelectedGrammarItem[];
  writingMarks: number; // default 10
  writingAttemptMode: WritingAttemptMode;
  writings: SelectedWritingInput[];
}

export interface GeneratedPaperDraft extends SerializedTestPaper {
  schoolName?: string;
  modelUsed?: string;
}

export const GRAMMAR_TOPIC_PRESETS: GrammarTopicPreset[] = [
  // Core Exam Grammar
  {
    id: "tense",
    label: "Tense (Suitable Verb Forms)",
    bnLabel: "Tense (সঠিক Verb Form বসানো)",
    category: "core",
    defaultFormat: "Fill in the blanks with the correct form of verbs given in brackets",
    defaultMarks: 4,
  },
  {
    id: "voice",
    label: "Voice Change (Active ↔ Passive)",
    bnLabel: "Voice Change (বাচ্য পরিবর্তন)",
    category: "transformation",
    defaultFormat: "Change the voice of the following sentences",
    defaultMarks: 3,
  },
  {
    id: "narration",
    label: "Narration Change (Direct ↔ Indirect)",
    bnLabel: "Narration (উক্তি পরিবর্তন)",
    category: "transformation",
    defaultFormat: "Change the mode of narration",
    defaultMarks: 3,
  },
  {
    id: "articles-prepositions",
    label: "Articles & Prepositions",
    bnLabel: "Articles ও Prepositions",
    category: "core",
    defaultFormat: "Fill in the blanks with appropriate articles and prepositions",
    defaultMarks: 4,
  },
  {
    id: "degrees",
    label: "Degrees of Comparison",
    bnLabel: "Degrees of Comparison",
    category: "transformation",
    defaultFormat: "Rewrite the sentences using the indicated degree of comparison",
    defaultMarks: 3,
  },
  {
    id: "joining-splitting",
    label: "Joining & Splitting Sentences",
    bnLabel: "বাক্য সংযোজন ও বিয়োজন",
    category: "transformation",
    defaultFormat: "Join or split the sentences as directed",
    defaultMarks: 3,
  },
  {
    id: "sentence-transformation",
    label: "Sentence Transformation (Do as Directed)",
    bnLabel: "বাক্য রূপান্তর (Affirmative/Negative/Complex)",
    category: "transformation",
    defaultFormat: "Transform the sentences as directed (Affirmative/Negative, Interrogative, Simple/Complex/Compound)",
    defaultMarks: 3,
  },
  {
    id: "phrasal-verbs",
    label: "Phrasal / Group Verbs",
    bnLabel: "Phrasal Verbs (গ্রুপ ভার্ব)",
    category: "core",
    defaultFormat: "Replace the underlined words with suitable phrasal verbs from the list",
    defaultMarks: 3,
  },
  {
    id: "modals-sva",
    label: "Modals & Subject–Verb Agreement",
    bnLabel: "Modals ও Subject–Verb Agreement",
    category: "core",
    defaultFormat: "Fill in the blanks using suitable modals or correct agreeing verbs",
    defaultMarks: 3,
  },

  // Foundational / Small Grammar (Ideal for Classes 5–8)
  {
    id: "gender",
    label: "Gender Change (Masculine ↔ Feminine)",
    bnLabel: "লিঙ্গ পরিবর্তন (Gender Change)",
    category: "foundational",
    defaultFormat: "Change the gender of the underlined nouns/words",
    defaultMarks: 3,
  },
  {
    id: "singular-plural",
    label: "Singular & Plural (Number Change)",
    bnLabel: "বচন পরিবর্তন (Singular / Plural)",
    category: "foundational",
    defaultFormat: "Change the number (Singular to Plural or Plural to Singular)",
    defaultMarks: 3,
  },
  {
    id: "parts-of-speech",
    label: "Identify Parts of Speech (Noun / Pron / Adj / Adv)",
    bnLabel: "পদ নির্ণয় (Parts of Speech)",
    category: "foundational",
    defaultFormat: "Underline and name the part of speech / kind of noun, pronoun, adjective, or adverb",
    defaultMarks: 3,
  },
  {
    id: "opposites-synonyms",
    label: "Opposite Words (Antonyms) & Synonyms",
    bnLabel: "বিপরীত ও সমার্থক শব্দ",
    category: "foundational",
    defaultFormat: "Write the antonyms / synonyms of the given words",
    defaultMarks: 3,
  },
  {
    id: "prefix-suffix",
    label: "Prefix & Suffix (Word Formation)",
    bnLabel: "Prefix ও Suffix যোগে শব্দগঠন",
    category: "foundational",
    defaultFormat: "Form new words by adding suitable prefixes or suffixes",
    defaultMarks: 3,
  },
  {
    id: "question-tags",
    label: "Question Tags & Wh-Questions",
    bnLabel: "Question Tags ও প্রশ্ন গঠন",
    category: "core",
    defaultFormat: "Add appropriate question tags or frame Wh-questions",
    defaultMarks: 2,
  },
];
