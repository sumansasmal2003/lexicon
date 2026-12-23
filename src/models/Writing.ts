import mongoose, { Schema, type Model, type Document } from "mongoose";
import { DB_WRITING_TYPES } from "./Chapter";

export interface IDbWriting extends Document {
  title: string;
  type: (typeof DB_WRITING_TYPES)[number];
  question: string;
  data?: Record<string, unknown>;
  modelAnswer?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const WritingSchema = new Schema<IDbWriting>(
  {
    title: { type: String, required: true },
    type: {
      type: String,
      enum: DB_WRITING_TYPES,
      required: true,
    },
    question: { type: String, required: true },
    data: {
      hints: [String],
      wordLimit: String,
      passage: String,
      familyMembers: [
        {
          id: String,
          parentId: String,
          partnerId: String,
          name: String,
          relation: String,
          details: String,
        },
      ],
      characters: [String],
      setting: String,
      senderName: String,
      senderAddress: String,
      date: String,
      receiverAddress: String,
      subject: String,
      salutation: String,
      closing: String,
    },
    modelAnswer: { type: String },
  },
  { timestamps: true }
);

const Writing: Model<IDbWriting> =
  (mongoose.models.Writing as Model<IDbWriting>) ||
  mongoose.model<IDbWriting>("Writing", WritingSchema);

export default Writing;
