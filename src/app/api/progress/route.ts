import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Progress from "@/models/Progress";

const DEFAULT_USER_ID = "guest-user";

export async function GET() {
  try {
    await connectDB();
    const progress = await Progress.findOne({ userId: DEFAULT_USER_ID });
    return NextResponse.json(progress || { completedLessons: [], quizScores: [] });
  } catch {
    return NextResponse.json({ completedLessons: [], quizScores: [] });
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    const { lessonId, quizScore } = body;

    let progress = await Progress.findOne({ userId: DEFAULT_USER_ID });
    if (!progress) {
      progress = new Progress({ userId: DEFAULT_USER_ID, completedLessons: [], quizScores: [] });
    }

    if (lessonId && !progress.completedLessons.includes(lessonId)) {
      progress.completedLessons.push(lessonId);
    }

    if (quizScore) {
      const existingIndex = progress.quizScores.findIndex(
        (q: { quizId: string }) => q.quizId === quizScore.quizId
      );
      if (existingIndex >= 0) {
        progress.quizScores[existingIndex] = { ...quizScore, completedAt: new Date() };
      } else {
        progress.quizScores.push({ ...quizScore, completedAt: new Date() });
      }
    }

    await progress.save();
    return NextResponse.json(progress);
  } catch {
    return NextResponse.json({ error: "Failed to save progress" }, { status: 500 });
  }
}
