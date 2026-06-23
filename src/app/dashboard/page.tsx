"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BookOpen, TrendingUp, Shield, Crosshair, CandlestickChart, Zap, Trophy, Target, CheckCircle, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { courses, quizzes } from "@/data/courses";
import { coursesBn, quizzesBn } from "@/data/courses-bn";
import { useLanguage } from "@/contexts/LanguageContext";

const courseIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  BookOpen, TrendingUp, Shield, Crosshair, CandlestickChart, Zap,
};

type ProgressData = {
  completedLessons: string[];
  quizScores: { quizId: string; score: number; total: number; completedAt: string }[];
};

export default function DashboardPage() {
  const { t, lang } = useLanguage();
  const isBn = lang === "bn";
  const [data, setData] = useState<ProgressData>({ completedLessons: [], quizScores: [] });
  const [, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/progress").then(r => r.json()).then(d => setData(d)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const totalLessons   = courses.reduce((s, c) => s + c.lessons.length, 0);
  const completedCount = data.completedLessons.length;
  const overallProgress = Math.round((completedCount / totalLessons) * 100);
  const quizzesTaken   = data.quizScores.length;
  const avgScore = quizzesTaken > 0
    ? Math.round((data.quizScores.reduce((s, q) => s + q.score / q.total, 0) / quizzesTaken) * 100)
    : 0;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-2">{t("dash_title")}</h1>
        <p className="text-muted-foreground">{t("dash_sub")}</p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 mb-8">
        {[
          { icon: BookOpen,    color: "text-blue-400",   label: t("dash_lessons_done"),  value: completedCount,  sub: `${t("dash_of")} ${totalLessons}` },
          { icon: Target,      color: "text-purple-400", label: t("dash_overall"),        value: `${overallProgress}%`, progress: overallProgress },
          { icon: Trophy,      color: "text-yellow-400", label: t("dash_quizzes_taken"),  value: quizzesTaken,    sub: `${t("dash_of")} ${quizzes.length}` },
          { icon: CheckCircle, color: "text-green-400",  label: t("dash_avg_score"),      value: `${avgScore}%`,  sub: quizzesTaken > 0 ? t("dash_all_quizzes") : t("dash_no_quizzes_yet") },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <Card key={i} className="border-border/50 bg-muted/10">
              <CardContent className="pt-5">
                <div className="flex items-center gap-2 mb-2">
                  <Icon className={cn("h-4 w-4", stat.color)} />
                  <span className="text-xs text-muted-foreground">{stat.label}</span>
                </div>
                <div className="text-3xl font-bold">{stat.value}</div>
                {"progress" in stat
                  ? <Progress value={stat.progress as number} className="h-1 mt-2" />
                  : <div className="text-xs text-muted-foreground">{stat.sub}</div>}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Separator className="mb-8" />

      <div className="mb-10">
        <h2 className="text-xl font-semibold mb-5">{t("dash_course_progress")}</h2>
        <div className="space-y-4">
          {courses.map((course) => {
            const Icon = courseIcons[course.icon] || BookOpen;
            const bnC  = coursesBn[course.id];
            const title = isBn && bnC?.titleBn ? bnC.titleBn : course.title;
            const done  = course.lessons.filter(l => data.completedLessons.includes(`${course.id}:${l.id}`)).length;
            const pct   = Math.round((done / course.lessons.length) * 100);
            const btnLabel = pct === 0 ? t("dash_start") : pct === 100 ? t("dash_review") : t("dash_continue");
            return (
              <Card key={course.id} className="border-border/50">
                <CardContent className="py-4">
                  <div className="flex items-center gap-4">
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-br ${course.color} text-white`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium truncate">{title}</span>
                        <span className="text-xs text-muted-foreground ml-2 shrink-0">
                          {done}/{course.lessons.length}
                          {done === course.lessons.length && <span className="ml-1 text-green-400">✓</span>}
                        </span>
                      </div>
                      <Progress value={pct} className="h-1.5" />
                    </div>
                    <Link href={`/courses/${course.id}`} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "shrink-0 text-xs")}>
                      {btnLabel}
                    </Link>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      <Separator className="mb-8" />

      <div>
        <h2 className="text-xl font-semibold mb-5">{t("dash_quiz_results")}</h2>
        {data.quizScores.length === 0 ? (
          <div className="rounded-lg border border-border/50 bg-muted/10 p-8 text-center">
            <Trophy className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground text-sm mb-4">{t("dash_no_quiz")}</p>
            <Link href="/quiz" className={cn(buttonVariants({ size: "sm" }))}>{t("dash_take_quiz")}</Link>
          </div>
        ) : (
          <div className="space-y-3">
            {quizzes.map((quiz) => {
              const result = data.quizScores.find((s) => s.quizId === quiz.id);
              const bnQ    = quizzesBn[quiz.id];
              const quizTitle = isBn && bnQ?.titleBn ? bnQ.titleBn : quiz.title;

              if (!result) return (
                <div key={quiz.id} className="flex items-center justify-between rounded-lg border border-border/30 bg-muted/5 px-4 py-3">
                  <div className="text-sm font-medium text-muted-foreground">{quizTitle}</div>
                  <Link href={`/quiz/${quiz.id}`} className={cn(buttonVariants({ size: "sm", variant: "outline" }), "text-xs")}>
                    {t("dash_take_quiz")}
                  </Link>
                </div>
              );

              const pct = Math.round((result.score / result.total) * 100);
              return (
                <div key={quiz.id} className="flex items-center justify-between rounded-lg border border-border/50 bg-muted/10 px-4 py-3">
                  <div className="flex items-center gap-4">
                    <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold",
                      pct >= 80 ? "bg-green-500/20 text-green-400" : pct >= 50 ? "bg-yellow-500/20 text-yellow-400" : "bg-red-500/20 text-red-400")}>
                      {pct}%
                    </div>
                    <div>
                      <div className="text-sm font-medium">{quizTitle}</div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{result.score}/{result.total} {t("dash_correct")}</span>
                        {result.completedAt && (
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {new Date(result.completedAt).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={pct >= 80 ? "secondary" : "outline"} className="text-xs">
                      {pct >= 80 ? t("dash_passed") : t("dash_retry")}
                    </Badge>
                    <Link href={`/quiz/${quiz.id}`} className={cn(buttonVariants({ size: "sm", variant: "ghost" }), "text-xs")}>
                      {t("dash_retake")}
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
