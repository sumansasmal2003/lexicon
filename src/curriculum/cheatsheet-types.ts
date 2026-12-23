import type { LocalizedText, StageSlug } from "./types";

export type CheatSheetTab = "formulas" | "mistakes" | "traps";

export interface CheatSheetFormula {
  id: string;
  stageSlug: StageSlug;
  stageNumber: string;
  stageTitle: LocalizedText;
  lessonNumber: string;
  lessonSlug: string;
  lessonTitle: LocalizedText;
  cefr: string;
  sectionId: string;
  sectionHeading: LocalizedText;
  formula: string;
  href: string;
}

export interface CheatSheetMistake {
  id: string;
  stageSlug: StageSlug;
  stageNumber: string;
  stageTitle: LocalizedText;
  lessonNumber: string;
  lessonSlug: string;
  lessonTitle: LocalizedText;
  cefr: string;
  sectionId: string;
  sectionHeading: LocalizedText;
  incorrect: string;
  correct: string;
  explanation: LocalizedText;
  href: string;
}

export interface CheatSheetTrap {
  id: string;
  stageSlug: StageSlug;
  stageNumber: string;
  stageTitle: LocalizedText;
  lessonNumber: string;
  lessonSlug: string;
  lessonTitle: LocalizedText;
  cefr: string;
  sectionId: string;
  sectionHeading: LocalizedText;
  label: string;
  wrong: string;
  right: string;
  href: string;
}

export interface CheatSheetChapterSummary {
  number: string;
  slug: string;
  title: LocalizedText;
}

export interface CheatSheetStageSummary {
  slug: StageSlug;
  number: string;
  levelLabel: string;
  title: LocalizedText;
  formulaCount: number;
  mistakeCount: number;
  trapCount: number;
  chapters: CheatSheetChapterSummary[];
}

export interface CheatSheetVaultData {
  formulas: CheatSheetFormula[];
  mistakes: CheatSheetMistake[];
  traps: CheatSheetTrap[];
  stages: CheatSheetStageSummary[];
}
