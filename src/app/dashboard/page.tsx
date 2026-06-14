"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BookOpen, TrendingUp, Shield, Crosshair, Trophy, Target, CheckCircle, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { courses, quizzes } from "@/data/courses";

const courseIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  BookOpen,
  TrendingUp,
  Shield,
  Crosshair,
};

type ProgressData = {
  completedLessons: string[];
  quizScores: { quizId: string; score: number; total: number; completedAt: string }[];
};

export default function DashboardPage() {
  const [data, setData] = useState<ProgressData>({ completedLessons: [], quizScores: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/progress")
      .then((r) => r.json())
      .then((d) => setData(d))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const totalLessons = courses.reduce((sum, c) => sum + c.lessons.length, 0);
  const completedCount = data.completedLessons.length;
  const overallProgress = Math.round((completedCount / totalLessons) * 100);

  const quizzesTaken = data.quizScores.length;
  const avgScore =
    quizzesTaken > 0
      ? Math.round(
          (data.quizScores.reduce((sum, q) => sum + q.score / q.total, 0) / quizzesTaken) * 100
        )
      : 0;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-2">My Dashboard</h1>
        <p className="text-muted-foreground">Track your forex learning progress.</p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 mb-8">
        <Card className="border-border/50 bg-muted/10">
          <CardContent className="pt-5">
            <div className="flex items-center gap-2 mb-2">
              <BookOpen className="h-4 w-4 text-blue-400" />
              <span className="text-xs text-muted-foreground">Lessons Done</span>
            </div>
            <div className="text-3xl font-bold">{completedCount}</div>
            <div className="text-xs text-muted-foreground">of {totalLessons}</div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-muted/10">
          <CardContent className="pt-5">
            <div className="flex items-center gap-2 mb-2">
              <Target className="h-4 w-4 text-purple-400" />
              <span className="text-xs text-muted-foreground">Overall Progress</span>
            </div>
            <div className="text-3xl font-bold">{overallProgress}%</div>
            <Progress value={overallProgress} className="h-1 mt-2" />
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-muted/10">
          <CardContent className="pt-5">
            <div className="flex items-center gap-2 mb-2">
              <Trophy className="h-4 w-4 text-yellow-400" />
              <span className="text-xs text-muted-foreground">Quizzes Taken</span>
            </div>
            <div className="text-3xl font-bold">{quizzesTaken}</div>
            <div className="text-xs text-muted-foreground">of {quizzes.length}</div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-muted/10">
          <CardContent className="pt-5">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="h-4 w-4 text-green-400" />
              <span className="text-xs text-muted-foreground">Avg Quiz Score</span>
            </div>
            <div className="text-3xl font-bold">{avgScore}%</div>
            <div className="text-xs text-muted-foreground">{quizzesTaken > 0 ? "across all quizzes" : "no quizzes yet"}</div>
          </CardContent>
        </Card>
      </div>

      <Separator className="mb-8" />

      {/* Course Progress */}
      <div className="mb-10">
        <h2 className="text-xl font-semibold mb-5">Course Progress</h2>
        <div className="space-y-4">
          {courses.map((course) => {
            const Icon = courseIcons[course.icon] || BookOpen;
            const courseLessons = course.lessons.map((l) => `${course.id}:${l.id}`);
            const done = courseLessons.filter((id) => data.completedLessons.includes(id)).length;
            const pct = Math.round((done / course.lessons.length) * 100);
            const isComplete = done === course.lessons.length;

            return (
              <Card key={course.id} className="border-border/50">
                <CardContent className="py-4">
                  <div className="flex items-center gap-4">
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-br ${course.color} text-white`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium truncate">{course.title}</span>
                        <span className="text-xs text-muted-foreground ml-2 shrink-0">
                          {done}/{course.lessons.length}
                          {isComplete && <span className="ml-1 text-green-400">✓</span>}
                        </span>
                      </div>
                      <Progress value={pct} className="h-1.5" />
                    </div>
                    <Link
                      href={`/courses/${course.id}`}
                      className={cn(buttonVariants({ variant: "outline", size: "sm" }), "shrink-0 text-xs")}
                    >
                      {pct === 0 ? "Start" : pct === 100 ? "Review" : "Continue"}
                    </Link>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      <Separator className="mb-8" />

      {/* Quiz Results */}
      <div>
        <h2 className="text-xl font-semibold mb-5">Quiz Results</h2>
        {data.quizScores.length === 0 ? (
          <div className="rounded-lg border border-border/50 bg-muted/10 p-8 text-center">
            <Trophy className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground text-sm mb-4">No quizzes completed yet.</p>
            <Link href="/quiz" className={cn(buttonVariants({ size: "sm" }))}>
              Take a Quiz
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {quizzes.map((quiz) => {
              const result = data.quizScores.find((s) => s.quizId === quiz.id);
              const course = courses.find((c) => c.id === quiz.courseId);
              if (!result) return (
                <div key={quiz.id} className="flex items-center justify-between rounded-lg border border-border/30 bg-muted/5 px-4 py-3">
                  <div>
                    <div className="text-sm font-medium text-muted-foreground">{quiz.title}</div>
                    {course && <div className="text-xs text-muted-foreground/60">{course.title}</div>}
                  </div>
                  <Link href={`/quiz/${quiz.id}`} className={cn(buttonVariants({ size: "sm", variant: "outline" }), "text-xs")}>
                    Take Quiz
                  </Link>
                </div>
              );

              const pct = Math.round((result.score / result.total) * 100);
              return (
                <div key={quiz.id} className="flex items-center justify-between rounded-lg border border-border/50 bg-muted/10 px-4 py-3">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold",
                      pct >= 80 ? "bg-green-500/20 text-green-400" : pct >= 50 ? "bg-yellow-500/20 text-yellow-400" : "bg-red-500/20 text-red-400"
                    )}>
                      {pct}%
                    </div>
                    <div>
                      <div className="text-sm font-medium">{quiz.title}</div>
                      <div className="text-xs text-muted-foreground">
                        {result.score}/{result.total} correct
                        {result.completedAt && (
                          <span className="ml-2 flex items-center gap-1 inline-flex">
                            <Clock className="h-3 w-3" />
                            {new Date(result.completedAt).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={pct >= 80 ? "secondary" : "outline"} className="text-xs">
                      {pct >= 80 ? "Passed" : "Retry"}
                    </Badge>
                    <Link href={`/quiz/${quiz.id}`} className={cn(buttonVariants({ size: "sm", variant: "ghost" }), "text-xs")}>
                      Retake
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
