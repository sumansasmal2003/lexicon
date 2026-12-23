export type TextbookActivityType =
  | "MCQ"
  | "FILL_BLANKS"
  | "TRUE_FALSE"
  | "MATCHING"
  | "QA"
  | "WORD_BOX"
  | "REARRANGE"
  | "UNDERLINE"
  | "UNDERLINE_CIRCLE"
  | "CATEGORIZE"
  | "CAUSE_EFFECT"
  | "CHART_FILL";

export type TextbookWritingType =
  | "PARAGRAPH"
  | "STORY"
  | "NOTICE"
  | "FAMILY_CHART"
  | "FORMAL_LETTER"
  | "INFORMAL_LETTER"
  | "PROCESS"
  | "DIARY"
  | "DIALOGUE"
  | "SUMMARY";

export interface SerializedQuestion {
  id: string;
  text: string;
  options: string[];
  correctAnswer: string;
  isTrue?: boolean;
  supportingStatement?: string;
  leftItem?: string;
  rightItem?: string;
}

export interface SerializedFamilyMember {
  id: string;
  parentId?: string;
  partnerId?: string;
  name: string;
  relation?: string;
  details?: string;
}

export interface SerializedDbWritingData {
  hints?: string[];
  wordLimit?: string;
  passage?: string;
  familyMembers?: SerializedFamilyMember[];
  characters?: string[];
  setting?: string;
  senderName?: string;
  senderAddress?: string;
  date?: string;
  receiverAddress?: string;
  subject?: string;
  salutation?: string;
  closing?: string;
}

export interface SerializedDbWriting {
  id: string;
  title?: string;
  type: TextbookWritingType;
  question: string;
  data?: SerializedDbWritingData;
  modelAnswer?: string;
}

export interface SerializedActivity {
  id: string;
  type: TextbookActivityType;
  instruction: string;
  columnHeaders: string[];
  questions: SerializedQuestion[];
}

export interface SerializedContentBlock {
  id: string;
  english: string;
  bengali: string;
  image?: string;
}

export interface SerializedUnit {
  id: string;
  title: string;
  paragraphs: SerializedContentBlock[];
  activities: SerializedActivity[];
  writings: SerializedDbWriting[];
}

export interface SerializedChapterSummary {
  id: string;
  classLevel: number;
  chapterNumber?: number;
  title: string;
  author?: string;
  coverImage?: string;
  unitCount: number;
  paragraphCount: number;
  activityCount: number;
  writingCount: number;
}

export interface SerializedChapter extends SerializedChapterSummary {
  units: SerializedUnit[];
}

export interface SerializedClassOverview {
  classLevel: number;
  coverImage?: string;
  chapterCount: number;
  unitCount: number;
  activityCount: number;
  writingCount: number;
  testPaperCount: number;
}


export interface SerializedTestQuestion {
  text: string;
  marks: number;
  options: string[];
  correctAnswer?: string;
  explanation?: string;
}

export interface SerializedTestGroup {
  id: string;
  type: string;
  instruction?: string;
  passage?: string;
  questions: SerializedTestQuestion[];
}

export interface SerializedTestSection {
  id: string;
  type: "SEEN" | "UNSEEN" | "GRAMMAR" | "WRITING";
  title: string;
  contentId?: string;
  customText?: string;
  groups: SerializedTestGroup[];
}

export interface SerializedTestPaperSummary {
  id: string;
  title: string;
  classLevel: string;
  totalMarks: number;
  time: string;
  sectionCount: number;
  questionCount: number;
}

export interface SerializedTestPaper extends SerializedTestPaperSummary {
  sections: SerializedTestSection[];
  scopeChapterIds: string[];
}

export interface TextbooksHubPayload {
  connected: boolean;
  error?: string;
  classes: SerializedClassOverview[];
  globalWritings: SerializedDbWriting[];
}
