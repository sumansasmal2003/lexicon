import mongoose, { Schema, type Model, type Document } from "mongoose";
import type {
  ReaderLayoutState,
  RecentJumpRecord,
  UserFontScale,
  UserLangMode,
  UserThemeMode,
} from "@/lib/user-state-types";
import type { MistakeRecord, MockAttemptSummary } from "@/lib/mistake-store";

export interface IDeviceUser extends Document {
  deviceId: string;
  deviceLabel: string;
  lastSeenAt: Date;
  lang: UserLangMode;
  theme: UserThemeMode;
  readerLayout: ReaderLayoutState;
  textbookFont: UserFontScale;
  grammarCompleted: string[];
  writingCompleted: string[];
  textbookCompleted: string[];
  cheatsheetBookmarks: string[];
  studyActivity: Record<string, number>;
  chapterNotes: Record<string, string>;
  mistakes: Record<string, MistakeRecord>;
  mockHistory: MockAttemptSummary[];
  recentJumps: RecentJumpRecord[];
  writingDrafts: Record<string, string>;
  chapterAiChats: Record<string, unknown[]>;
  createdAt?: Date;
  updatedAt?: Date;
}

const ReaderLayoutSchema = new Schema<ReaderLayoutState>(
  {
    leftOpen: { type: Boolean, default: true },
    rightOpen: { type: Boolean, default: true },
    fontScale: { type: String, enum: ["sm", "base", "lg"], default: "base" },
  },
  { _id: false }
);

const DeviceUserSchema = new Schema<IDeviceUser>(
  {
    deviceId: { type: String, required: true, unique: true, index: true },
    deviceLabel: { type: String, default: "Unknown Device" },
    lastSeenAt: { type: Date, default: Date.now, index: true },
    lang: { type: String, enum: ["en", "both", "bn"], default: "both" },
    theme: { type: String, enum: ["dark", "light"], default: "dark" },
    readerLayout: {
      type: ReaderLayoutSchema,
      default: () => ({ leftOpen: true, rightOpen: true, fontScale: "base" }),
    },
    textbookFont: { type: String, enum: ["sm", "base", "lg"], default: "base" },
    grammarCompleted: { type: [String], default: [] },
    writingCompleted: { type: [String], default: [] },
    textbookCompleted: { type: [String], default: [] },
    cheatsheetBookmarks: { type: [String], default: [] },
    studyActivity: { type: Schema.Types.Mixed, default: () => ({}) },
    chapterNotes: { type: Schema.Types.Mixed, default: () => ({}) },
    mistakes: { type: Schema.Types.Mixed, default: () => ({}) },
    mockHistory: { type: Schema.Types.Mixed, default: () => [] },
    recentJumps: { type: Schema.Types.Mixed, default: () => [] },
    writingDrafts: { type: Schema.Types.Mixed, default: () => ({}) },
    chapterAiChats: { type: Schema.Types.Mixed, default: () => ({}) },
  },
  { timestamps: true }
);

const DeviceUser: Model<IDeviceUser> =
  (mongoose.models.DeviceUser as Model<IDeviceUser>) ||
  mongoose.model<IDeviceUser>("DeviceUser", DeviceUserSchema);

export default DeviceUser;
