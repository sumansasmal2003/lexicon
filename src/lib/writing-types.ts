import type { LocalizedText } from "@/curriculum/types";
import type { WritingCategoryId, WritingGuide } from "@/writing/types";

export type WritingDataSource = "mongodb" | "local-fallback";
export type WritingSyncMode = "missing" | "changed" | "overwrite";

export interface WritingNavItem {
  slug: string;
  number: string;
  title: LocalizedText;
}

export interface WritingGuideSummary {
  slug: string;
  number: string;
  category: WritingCategoryId;
  title: LocalizedText;
  subtitle: LocalizedText;
  cefr: string;
  wordLimitLabel: string;
  examTags: string[];
  modelCount: number;
  procedureCount: number;
  promptCount: number;
}

export interface WritingCategoryBreakdown {
  id: WritingCategoryId;
  number: string;
  title: LocalizedText;
  localCount: number;
  dbCount: number;
  modelCount: number;
  procedureCount: number;
  promptCount: number;
  missingSlugs: string[];
  modifiedSlugs: string[];
  guides: {
    slug: string;
    number: string;
    title: LocalizedText;
    cefr: string;
    wordLimitLabel: string;
    modelCount: number;
    procedureCount: number;
    promptCount: number;
    status: "synced" | "missing" | "modified";
    seededFromLocal: boolean;
    updatedAt?: string;
  }[];
}

export interface WritingDbStatus {
  connected: boolean;
  mongoConfigured: boolean;
  source: WritingDataSource;
  localCategories: number;
  localGuides: number;
  localModels: number;
  dbCategories: number;
  dbGuides: number;
  dbModels: number;
  missingSlugs: string[];
  modifiedSlugs: string[];
  lastUpdatedAt: string | null;
  categoryBreakdown: WritingCategoryBreakdown[];
  error?: string;
}

export interface WritingSyncResult {
  ok: boolean;
  connected: boolean;
  mode: WritingSyncMode;
  categoriesUpserted: number;
  guidesInserted: number;
  guidesUpdated: number;
  guidesUnchanged: number;
  totalCategoriesInDb: number;
  totalGuidesInDb: number;
  totalModelsInDb: number;
  syncedAt: string;
  error?: string;
}

export type WritingGuidePatch = Partial<
  Pick<
    WritingGuide,
    | "title"
    | "subtitle"
    | "overview"
    | "cefr"
    | "wordLimitLabel"
    | "targetMinWords"
    | "targetMaxWords"
    | "tone"
    | "examTags"
    | "blueprint"
    | "procedure"
    | "phraseBank"
    | "dos"
    | "donts"
    | "rubric"
    | "models"
    | "checklist"
    | "practicePrompts"
  >
>;
