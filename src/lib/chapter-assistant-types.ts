export type AssistantQuestionType =
  | "MCQ"
  | "TRUE_FALSE"
  | "FILL_BLANKS"
  | "SAQ"
  | "LAQ";

export type AssistantQuestionPresetType = "MIXED" | AssistantQuestionType;

export interface AssistantGeneratedQuestion {
  id: string;
  type: AssistantQuestionType;
  question: string;
  options?: string[];
  answer: string;
  isTrue?: boolean;
  supportingStatement?: string;
  explanation?: string;
  marks?: number;
  unitRef?: string;
}

export interface AssistantChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  bengaliSummary?: string;
  questions?: AssistantGeneratedQuestion[];
  followUps?: string[];
  modelUsed?: string;
}

export interface AssistantQuestionRequest {
  count: number;
  type: AssistantQuestionPresetType;
  unitIndex: number | "all";
  customFocus?: string;
}

export interface ChapterAssistantApiRequest {
  message: string;
  lang: "en" | "both" | "bn";
  history?: { role: "user" | "assistant"; text: string }[];
  questionRequest?: AssistantQuestionRequest;
}

export interface ChapterAssistantApiResponse {
  ok: boolean;
  reply?: string;
  bengaliSummary?: string;
  questions?: AssistantGeneratedQuestion[];
  followUps?: string[];
  modelUsed?: string;
  error?: string;
}
