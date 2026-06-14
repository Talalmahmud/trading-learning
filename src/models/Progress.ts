import mongoose, { Schema, Document } from "mongoose";

export interface IProgress extends Document {
  userId: string;
  completedLessons: string[];
  quizScores: { quizId: string; score: number; total: number; completedAt: Date }[];
  createdAt: Date;
  updatedAt: Date;
}

const ProgressSchema = new Schema<IProgress>(
  {
    userId: { type: String, required: true, unique: true },
    completedLessons: [{ type: String }],
    quizScores: [
      {
        quizId: { type: String, required: true },
        score: { type: Number, required: true },
        total: { type: Number, required: true },
        completedAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.models.Progress ||
  mongoose.model<IProgress>("Progress", ProgressSchema);
