import mongoose, { Schema, type Model, type Document } from "mongoose";

const LocalizedSchema = new Schema(
  {
    en: { type: String, required: true },
    bn: { type: String, required: true },
  },
  { _id: false }
);

export interface IGrammarStage extends Document {
  slug: string;
  number: string;
  order: number;
  levelLabel: string;
  title: { en: string; bn: string };
  description: { en: string; bn: string };
  lessonCount: number;
  createdAt?: Date;
  updatedAt?: Date;
}

const GrammarStageSchema = new Schema<IGrammarStage>(
  {
    slug: { type: String, required: true, unique: true, index: true },
    number: { type: String, required: true },
    order: { type: Number, required: true, index: true },
    levelLabel: { type: String, required: true },
    title: { type: LocalizedSchema, required: true },
    description: { type: LocalizedSchema, required: true },
    lessonCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const GrammarStage: Model<IGrammarStage> =
  (mongoose.models.GrammarStage as Model<IGrammarStage>) ||
  mongoose.model<IGrammarStage>("GrammarStage", GrammarStageSchema);

export default GrammarStage;
