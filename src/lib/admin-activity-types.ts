import type {
  SerializedActivity,
  SerializedQuestion,
  TextbookActivityType,
} from "./textbook-types";

export interface AdminUnitOption {
  unitIndex: number;
  id: string;
  title: string;
  paragraphCount: number;
  activityCount: number;
  writingCount: number;
}

export interface AdminChapterListItem {
  id: string;
  classLevel: number;
  chapterNumber?: number;
  title: string;
  author?: string;
  units: AdminUnitOption[];
}

export interface AdminUnitWithActivities extends AdminUnitOption {
  activities: SerializedActivity[];
}

export interface AdminChapterActivitiesPayload {
  id: string;
  classLevel: number;
  chapterNumber?: number;
  title: string;
  author?: string;
  units: AdminUnitWithActivities[];
}

export interface AdminDraftActivity {
  draftId: string;
  detectedLabel?: string;
  sourceImageName?: string;
  type: TextbookActivityType;
  instruction: string;
  columnHeaders: string[];
  questions: SerializedQuestion[];
  /** One or more 0-based unit indices in the selected chapter where this activity will appear */
  targetUnitIndices: number[];
}

export const ADMIN_ACTIVITY_TYPE_OPTIONS: {
  value: TextbookActivityType;
  label: string;
  hint: string;
}[] = [
  {
    value: "TRUE_FALSE",
    label: "True / False (with Support)",
    hint: "T/F statements with optional supporting sentence",
  },
  {
    value: "QA",
    label: "Questions & Answers (QA)",
    hint: "Short or long answer comprehension questions",
  },
  {
    value: "MCQ",
    label: "Multiple Choice (MCQ)",
    hint: "Question with 2–4 selectable options",
  },
  {
    value: "FILL_BLANKS",
    label: "Fill in the Blanks",
    hint: "Complete sentences with missing words",
  },
  {
    value: "WORD_BOX",
    label: "Word Box / Help Box",
    hint: "Fill blanks using words from a Help Box",
  },
  {
    value: "MATCHING",
    label: "Match the Columns",
    hint: "Column A ↔ Column B pairs",
  },
  {
    value: "CAUSE_EFFECT",
    label: "Cause & Effect Table",
    hint: "Two-column Cause and Effect rows",
  },
  {
    value: "CHART_FILL",
    label: "Complete the Chart / Table",
    hint: "Information transfer table (Who/What/When)",
  },
  {
    value: "CATEGORIZE",
    label: "Categorize / Classify",
    hint: "Sort words or items into groups",
  },
  {
    value: "REARRANGE",
    label: "Rearrange Sentences",
    hint: "Put jumbled events/sentences in correct order",
  },
  {
    value: "UNDERLINE",
    label: "Underline Exercise",
    hint: "Identify and underline grammar items",
  },
  {
    value: "UNDERLINE_CIRCLE",
    label: "Underline & Circle",
    hint: "Two-part identification (underline X, circle Y)",
  },
];

export const TABULAR_ACTIVITY_TYPES = new Set<TextbookActivityType>([
  "MATCHING",
  "CAUSE_EFFECT",
  "CHART_FILL",
  "CATEGORIZE",
]);
