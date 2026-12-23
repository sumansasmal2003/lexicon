import mongoose, { Schema, type Model, type Document } from "mongoose";

const TestQuestionSchema = new Schema(
  {
    text: { type: String, required: true },
    marks: { type: Number, default: 1 },
    options: [String],
    correctAnswer: String,
    explanation: String,
  },
  { _id: false }
);

const GroupSchema = new Schema(
  {
    id: String,
    type: { type: String, default: "MCQ" },
    instruction: String,
    passage: String,
    questions: [TestQuestionSchema],
  },
  { _id: false }
);

const SectionSchema = new Schema(
  {
    id: String,
    type: {
      type: String,
      enum: ["SEEN", "UNSEEN", "GRAMMAR", "WRITING"],
      default: "SEEN",
    },
    title: String,
    contentId: String,
    customText: String,
    groups: [GroupSchema],
  },
  { _id: false }
);

export interface ITestPaper extends Document {
  title: string;
  classLevel: string;
  totalMarks: number;
  time: string;
  scope?: {
    selectedChapterIds?: string[];
    selectedUnitIndices?: Map<string, number[]> | Record<string, number[]>;
  };
  sections: unknown[];
  createdAt?: Date;
  updatedAt?: Date;
}

const TestPaperSchema = new Schema<ITestPaper>(
  {
    title: { type: String, required: true },
    classLevel: { type: String, required: true },
    totalMarks: { type: Number, required: true },
    time: { type: String, default: "45 mins" },
    scope: {
      selectedChapterIds: [String],
      selectedUnitIndices: { type: Map, of: [Number] },
    },
    sections: [SectionSchema],
  },
  { timestamps: true }
);

const TestPaper: Model<ITestPaper> =
  (mongoose.models.TestPaper as Model<ITestPaper>) ||
  mongoose.model<ITestPaper>("TestPaper", TestPaperSchema);

export default TestPaper;
