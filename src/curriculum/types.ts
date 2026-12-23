export type StageSlug =
  | "stage-1"
  | "stage-2"
  | "stage-3"
  | "stage-4"
  | "stage-5"
  | "stage-6"
  | "stage-7";

export type LessonWidget =
  | "tense-matrix"
  | "irregular-verbs"
  | "voice-transformer"
  | "error-lab";

export interface LocalizedText {
  en: string;
  bn: string;
}

export interface BilingualExample {
  en: string;
  bn?: string;
  highlight?: string;
}

export interface GrammarComparison {
  incorrect: string;
  correct: string;
  explanation: LocalizedText;
}

export interface PracticeQuestion {
  id: string;
  prompt: LocalizedText;
  options: string[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface LessonTable {
  caption?: LocalizedText;
  headers: LocalizedText[];
  rows: (string | LocalizedText)[][];
}

export interface LessonSection {
  id: string;
  heading: LocalizedText;
  body: LocalizedText;
  formula?: string;
  widget?: LessonWidget;
  table?: LessonTable;
  examples?: BilingualExample[];
  comparisons?: GrammarComparison[];
  note?: LocalizedText;
}

export interface LessonContent {
  number: string;
  slug: string;
  stage: StageSlug;
  title: LocalizedText;
  subtitle: LocalizedText;
  /** Optional fallback — dynamically derived from chapter content at runtime */
  readTime?: string;
  cefr: string;
  sections: LessonSection[];
  drill: PracticeQuestion[];
}

export interface LessonMeta {
  number: string;
  slug: string;
  stage: StageSlug;
  title: LocalizedText;
  readTime: string;
  readTimes?: {
    en: number;
    bn: number;
    both: number;
  };
}

export interface StageDefinition {
  slug: StageSlug;
  number: string;
  title: LocalizedText;
  description: LocalizedText;
  levelLabel: string;
  lessons: LessonMeta[];
}
