import type { LocalizedText } from "@/curriculum/types";

export type WritingCategoryId =
  | "academic"
  | "correspondence"
  | "journalistic"
  | "creative";

export type ModelDisplayLayout =
  | "prose"
  | "letter-formal"
  | "letter-informal"
  | "email"
  | "notice"
  | "report"
  | "dialogue"
  | "diary"
  | "resume"
  | "precis";

export interface WritingCategoryMeta {
  id: WritingCategoryId;
  number: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface BlueprintSlot {
  slot: string;
  bnSlot: string;
  detail: LocalizedText;
  exampleLine?: string;
}

export interface ProcedureStep {
  step: number;
  title: LocalizedText;
  instruction: LocalizedText;
  proTip?: LocalizedText;
}

export interface PhraseGroup {
  purpose: LocalizedText;
  phrases: { en: string; bn: string }[];
}

export interface RubricRow {
  criterion: LocalizedText;
  weight: string;
  whatExaminersCheck: LocalizedText;
}

export interface ModelWriting {
  id: string;
  title: LocalizedText;
  level: string;
  prompt: LocalizedText;
  sourceInput?: {
    label: LocalizedText;
    content: string;
  };
  layout: ModelDisplayLayout;
  metaHeader?: {
    orgName?: string;
    docBadge?: string;
    senderAddress?: string[];
    date?: string;
    time?: string;
    day?: string;
    receiverAddress?: string[];
    to?: string;
    cc?: string;
    subject?: string;
    salutation?: string;
    headline?: string;
    byline?: string;
    dateline?: string;
    signOff?: string;
    signatureName?: string;
    designation?: string;
    moral?: string;
  };
  bodyParagraphs: string[];
  annotations: LocalizedText[];
}

export interface PracticePrompt {
  id: string;
  title: LocalizedText;
  prompt: LocalizedText;
  hints?: string[];
}

export interface WritingGuide {
  number: string;
  slug: string;
  category: WritingCategoryId;
  title: LocalizedText;
  subtitle: LocalizedText;
  overview: LocalizedText;
  cefr: string;
  wordLimitLabel: string;
  targetMinWords: number;
  targetMaxWords: number;
  tone: LocalizedText;
  examTags: string[];
  blueprint: BlueprintSlot[];
  procedure: ProcedureStep[];
  phraseBank: PhraseGroup[];
  dos: LocalizedText[];
  donts: LocalizedText[];
  rubric: RubricRow[];
  models: ModelWriting[];
  checklist: LocalizedText[];
  practicePrompts: PracticePrompt[];
}
