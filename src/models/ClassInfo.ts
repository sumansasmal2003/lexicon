import mongoose, { Schema, type Model, type Document } from "mongoose";

export interface IClassInfo extends Document {
  classLevel: number;
  coverImage?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const ClassInfoSchema = new Schema<IClassInfo>(
  {
    classLevel: { type: Number, required: true, unique: true },
    coverImage: { type: String },
  },
  { timestamps: true }
);

const ClassInfo: Model<IClassInfo> =
  (mongoose.models.ClassInfo as Model<IClassInfo>) ||
  mongoose.model<IClassInfo>("ClassInfo", ClassInfoSchema);

export default ClassInfo;
