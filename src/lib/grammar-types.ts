import type { LocalizedText, StageSlug } from "@/curriculum/types";

export type GrammarDataSource = "mongodb" | "local-fallback";
export type GrammarSyncMode = "missing" | "changed" | "overwrite";

export interface GrammarStageBreakdown {
  slug: StageSlug;
  number: string;
  levelLabel: string;
  title: LocalizedText;
  localCount: number;
  dbCount: number;
  sectionCount: number;
  drillCount: number;
  missingLessons: string[];
  modifiedLessons: string[];
  lessons: {
    key: string;
    number: string;
    slug: string;
    title: LocalizedText;
    cefr: string;
    sectionCount: number;
    drillCount: number;
    status: "synced" | "missing" | "modified";
    seededFromLocal: boolean;
    updatedAt?: string;
  }[];
}

export interface GrammarDbStatus {
  connected: boolean;
  mongoConfigured: boolean;
  source: GrammarDataSource;
  localStages: number;
  localLessons: number;
  dbStages: number;
  dbLessons: number;
  missingKeys: string[];
  modifiedKeys: string[];
  lastUpdatedAt: string | null;
  stageBreakdown: GrammarStageBreakdown[];
  error?: string;
}

export interface GrammarSyncResult {
  ok: boolean;
  connected: boolean;
  mode: GrammarSyncMode;
  stagesUpserted: number;
  lessonsInserted: number;
  lessonsUpdated: number;
  lessonsUnchanged: number;
  totalStagesInDb: number;
  totalLessonsInDb: number;
  syncedAt: string;
  error?: string;
}
