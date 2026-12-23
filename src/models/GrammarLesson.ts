import mongoose, { Schema, type Model, type Document } from "mongoose";
import type { LessonSection, PracticeQuestion, StageSlug } from "@/curriculum/types";

const LocalizedSchema = new Schema(
  {
    en: { type: String, required: true },
    bn: { type: String, required: true },
  },
  { _id: false }
);

const ReadTimesSchema = new Schema(
  {
    en: { type: Number, required: true },
    bn: { type: Number, required: true },
    both: { type: Number, required: true },
  },
  { _id: false }
);

export interface IGrammarLesson extends Document {
  key: string;
  stage: StageSlug;
  slug: string;
  number: string;
  order: number;
  cefr: string;
  title: { en: string; bn: string };
  subtitle: { en: string; bn: string };
  readTime: string;
  readTimes: { en: number; bn: number; both: number };
  sections: LessonSection[];
  drill: PracticeQuestion[];
  sectionCount: number;
  drillCount: number;
  contentHash: string;
  seededFromLocal: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const GrammarLessonSchema = new Schema<IGrammarLesson>(
  {
    key: { type: String, required: true, unique: true, index: true },
    stage: { type: String, required: true, index: true },
    slug: { type: String, required: true },
    number: { type: String, required: true, index: true },
    order: { type: Number, required: true, index: true },
    cefr: { type: String, required: true },
    title: { type: LocalizedSchema, required: true },
    subtitle: { type: LocalizedSchema, required: true },
    readTime: { type: String, required: true },
    readTimes: { type: ReadTimesSchema, required: true },
    // Mixed preserves nested matrices like table.rows: (string | LocalizedText)[][] verbatim
    sections: { type: Schema.Types.Mixed, default: [] },
    drill: { type: Schema.Types.Mixed, default: [] },
    sectionCount: { type: Number, default: 0 },
    drillCount: { type: Number, default: 0 },
    contentHash: { type: String, required: true },
    seededFromLocal: { type: Boolean, default: true },
  },
  { timestamps: true }
);

GrammarLessonSchema.index({ stage: 1, order: 1 });
GrammarLessonSchema.index({ stage: 1, slug: 1 }, { unique: true });

const GrammarLesson: Model<IGrammarLesson> =
  (mongoose.models.GrammarLesson as Model<IGrammarLesson>) ||
  mongoose.model<IGrammarLesson>("GrammarLesson", GrammarLessonSchema);

export default GrammarLesson;
