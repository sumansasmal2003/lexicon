import type { LessonContent } from "./types";

export type BilingualText = { en: string; bn: string };
export type TextLike = string | BilingualText;
export type BookLanguage = "bilingual" | "en";
export type BookScope = "full" | "stage" | "chapter";

export interface BookStage {
  id: string;
  stageNumber: number;
  title: BilingualText;
  subtitle?: BilingualText;
  lessons: LessonContent[];
}

export function normalizeText(value?: TextLike): BilingualText {
  if (!value) return { en: "", bn: "" };
  if (typeof value === "string") return { en: value, bn: "" };
  return { en: value.en ?? "", bn: value.bn ?? "" };
}
