import mongoose, { Schema, type Model, type Document } from "mongoose";
import type { WritingCategoryId } from "@/writing/types";

const LocalizedSchema = new Schema(
  {
    en: { type: String, required: true },
    bn: { type: String, required: true },
  },
  { _id: false }
);

export interface IWritingCategory extends Document {
  id: WritingCategoryId;
  number: string;
  order: number;
  title: { en: string; bn: string };
  description: { en: string; bn: string };
  guideCount: number;
  createdAt?: Date;
  updatedAt?: Date;
}

const WritingCategorySchema = new Schema<IWritingCategory>(
  {
    id: { type: String, required: true, unique: true, index: true },
    number: { type: String, required: true },
    order: { type: Number, required: true, index: true },
    title: { type: LocalizedSchema, required: true },
    description: { type: LocalizedSchema, required: true },
    guideCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const WritingCategory: Model<IWritingCategory> =
  (mongoose.models.WritingCategory as Model<IWritingCategory>) ||
  mongoose.model<IWritingCategory>("WritingCategory", WritingCategorySchema);

export default WritingCategory;
