import type { LocalizedText, StageSlug } from "./types";

export interface ExamQuestion {
  id: string;
  lessonKey: string;
  stageSlug: StageSlug;
  stageNumber: string;
  stageTitle: LocalizedText;
  lessonNumber: string;
  lessonSlug: string;
  lessonTitle: LocalizedText;
  cefr: string;
  prompt: LocalizedText;
  options: string[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface ExamStageMeta {
  slug: StageSlug;
  number: string;
  levelLabel: string;
  title: LocalizedText;
  questionCount: number;
}

export interface ExamBankData {
  questions: ExamQuestion[];
  stages: ExamStageMeta[];
  totalQuestions: number;
}
