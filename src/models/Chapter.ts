import mongoose, { Schema, type Model, type Document } from "mongoose";

export const ACTIVITY_TYPES = [
  "MCQ",
  "FILL_BLANKS",
  "TRUE_FALSE",
  "MATCHING",
  "QA",
  "WORD_BOX",
  "REARRANGE",
  "UNDERLINE",
  "UNDERLINE_CIRCLE",
  "CATEGORIZE",
  "CAUSE_EFFECT",
  "CHART_FILL",
] as const;

export const DB_WRITING_TYPES = [
  "PARAGRAPH",
  "STORY",
  "NOTICE",
  "FAMILY_CHART",
  "FORMAL_LETTER",
  "INFORMAL_LETTER",
  "PROCESS",
  "DIARY",
  "DIALOGUE",
  "SUMMARY",
] as const;

const QuestionSchema = new Schema({
  text: { type: String },
  options: [String],
  correctAnswer: { type: String },
  isTrue: { type: Boolean },
  supportingStatement: { type: String },
  leftItem: String,
  rightItem: String,
});

const FamilyMemberSchema = new Schema({
  id: String,
  parentId: String,
  partnerId: String,
  name: String,
  relation: String,
  details: String,
});

const ChapterWritingSchema = new Schema({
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
    familyMembers: [FamilyMemberSchema],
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
});

const ActivitySchema = new Schema({
  type: {
    type: String,
    enum: ACTIVITY_TYPES,
    required: true,
  },
  instruction: { type: String, default: "Answer the following questions:" },
  columnHeaders: [String],
  questions: [QuestionSchema],
});

const ContentBlockSchema = new Schema({
  english: { type: String, required: true },
  bengali: { type: String, required: true },
  image: { type: String },
});

const UnitSchema = new Schema({
  title: { type: String, required: true },
  paragraphs: [ContentBlockSchema],
  activities: [ActivitySchema],
  writings: [ChapterWritingSchema],
});

export interface IChapter extends Document {
  classLevel: number;
  title: string;
  author?: string;
  chapterNumber?: number;
  units: unknown[];
  coverImage?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const ChapterSchema = new Schema<IChapter>(
  {
    classLevel: { type: Number, required: true },
    title: { type: String, required: true },
    author: { type: String },
    chapterNumber: Number,
    units: [UnitSchema],
    coverImage: { type: String },
  },
  { timestamps: true }
);

const Chapter: Model<IChapter> =
  (mongoose.models.Chapter as Model<IChapter>) ||
  mongoose.model<IChapter>("Chapter", ChapterSchema);

export default Chapter;
