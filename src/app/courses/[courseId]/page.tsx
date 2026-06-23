"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { BookOpen, TrendingUp, Shield, Crosshair, CandlestickChart, Zap, Clock, ChevronRight, ArrowLeft } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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

export default function CoursePage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = use(params);
  const { t, lang } = useLanguage();
  const isBn = lang === "bn";

  const course = courses.find((c) => c.id === courseId);
  if (!course) notFound();

  const Icon = courseIcons[course.icon] || BookOpen;
  const quiz = quizzes.find((q) => q.courseId === course.id);

  const bnCourse = coursesBn[courseId];
  const title = isBn && bnCourse?.titleBn ? bnCourse.titleBn : course.title;
  const desc  = isBn && bnCourse?.descriptionBn ? bnCourse.descriptionBn : course.description;

  const levelKey = (level: string) =>
    level === "Beginner" ? "level_beginner" : level === "Intermediate" ? "level_intermediate" : "level_advanced";

  const quizTitle = isBn && quiz && quizzesBn[quiz.id]?.titleBn ? quizzesBn[quiz.id].titleBn : quiz?.title;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <Link href="/courses" className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "mb-6 -ml-2")}>
        <ArrowLeft className="mr-1.5 h-4 w-4" /> {t("course_back")}
      </Link>

      <div className="flex items-start gap-5 mb-8">
        <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br ${course.color} text-white`}>
          <Icon className="h-8 w-8" />
        </div>
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant={course.level === "Beginner" ? "secondary" : course.level === "Intermediate" ? "outline" : "destructive"}>
              {t(levelKey(course.level))}
            </Badge>
            <span className="text-sm text-muted-foreground flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> {course.duration}
            </span>
          </div>
          <h1 className="text-3xl font-bold mb-2">{title}</h1>
          <p className="text-muted-foreground">{desc}</p>
        </div>
      </div>

      <Separator className="mb-8" />

      <div className="mb-10">
        <h2 className="text-xl font-semibold mb-5">
          {course.lessons.length} {t("course_lessons_count")}
        </h2>
        <div className="space-y-3">
          {course.lessons.map((lesson, index) => {
            const bnLesson = bnCourse?.lessons?.[lesson.id];
            const lessonTitle = isBn && bnLesson?.titleBn ? bnLesson.titleBn : lesson.title;
            const kpCount = isBn && bnLesson?.keyPointsBn ? bnLesson.keyPointsBn.length : lesson.keyPoints.length;
            return (
              <Link key={lesson.id} href={`/courses/${course.id}/lessons/${lesson.id}`} className="group block">
                <Card className="border-border/50 hover:border-border transition-all hover:shadow-md hover:shadow-black/10">
                  <CardContent className="flex items-center gap-4 py-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold text-muted-foreground group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      {index + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm group-hover:text-primary transition-colors">{lessonTitle}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{kpCount} {t("lesson_key_points_label")}</div>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground shrink-0">
                      <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {lesson.duration}</span>
                      <ChevronRight className="h-4 w-4 group-hover:text-primary transition-colors" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>

      {quiz && (
        <Card className="border-border/50 bg-muted/20">
          <CardHeader>
            <CardTitle className="text-lg">{t("course_quiz_cta_title")}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              {t("course_quiz_cta_sub1")} {quizTitle} {t("course_quiz_cta_sub2")} {quiz.questions.length} {t("course_quiz_questions")}.
            </p>
            <Link href={`/quiz/${quiz.id}`} className={cn(buttonVariants(), "w-full sm:w-auto")}>
              {t("course_quiz_btn")} — {quiz.questions.length} {t("course_quiz_questions")}
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
