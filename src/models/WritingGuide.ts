import mongoose, { Schema, type Model, type Document } from "mongoose";
import type {
  BlueprintSlot,
  ModelWriting,
  PhraseGroup,
  PracticePrompt,
  ProcedureStep,
  RubricRow,
  WritingCategoryId,
} from "@/writing/types";
import type { LocalizedText } from "@/curriculum/types";

const LocalizedSchema = new Schema(
  {
    en: { type: String, required: true },
    bn: { type: String, required: true },
  },
  { _id: false }
);

export interface IWritingGuide extends Document {
  slug: string;
  number: string;
  order: number;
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
  modelCount: number;
  procedureCount: number;
  promptCount: number;
  contentHash: string;
  seededFromLocal: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const WritingGuideSchema = new Schema<IWritingGuide>(
  {
    slug: { type: String, required: true, unique: true, index: true },
    number: { type: String, required: true, index: true },
    order: { type: Number, required: true, index: true },
    category: { type: String, required: true, index: true },
    title: { type: LocalizedSchema, required: true },
    subtitle: { type: LocalizedSchema, required: true },
    overview: { type: LocalizedSchema, required: true },
    cefr: { type: String, required: true },
    wordLimitLabel: { type: String, required: true },
    targetMinWords: { type: Number, required: true, default: 120 },
    targetMaxWords: { type: Number, required: true, default: 200 },
    tone: { type: LocalizedSchema, required: true },
    examTags: { type: [String], default: [] },
    // Mixed preserves nested layouts, metaHeaders, annotations & arrays verbatim without _id clutter
    blueprint: { type: Schema.Types.Mixed, default: [] },
    procedure: { type: Schema.Types.Mixed, default: [] },
    phraseBank: { type: Schema.Types.Mixed, default: [] },
    dos: { type: Schema.Types.Mixed, default: [] },
    donts: { type: Schema.Types.Mixed, default: [] },
    rubric: { type: Schema.Types.Mixed, default: [] },
    models: { type: Schema.Types.Mixed, default: [] },
    checklist: { type: Schema.Types.Mixed, default: [] },
    practicePrompts: { type: Schema.Types.Mixed, default: [] },
    modelCount: { type: Number, default: 0 },
    procedureCount: { type: Number, default: 0 },
    promptCount: { type: Number, default: 0 },
    contentHash: { type: String, required: true },
    seededFromLocal: { type: Boolean, default: true },
  },
  { timestamps: true }
);

WritingGuideSchema.index({ category: 1, order: 1 });

const WritingGuideModel: Model<IWritingGuide> =
  (mongoose.models.WritingGuide as Model<IWritingGuide>) ||
  mongoose.model<IWritingGuide>("WritingGuide", WritingGuideSchema);

export default WritingGuideModel;
