"use client";

import Link from "next/link";
import { HelpCircle, ChevronRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { quizzes, courses } from "@/data/courses";
import { quizzesBn, coursesBn } from "@/data/courses-bn";
import { useLanguage } from "@/contexts/LanguageContext";

export default function QuizListPage() {
  const { t, lang } = useLanguage();
  const isBn = lang === "bn";

  const levelKey = (level: string) =>
    level === "Beginner" ? "level_beginner" : level === "Intermediate" ? "level_intermediate" : "level_advanced";

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-3">{t("quiz_list_title")}</h1>
        <p className="text-muted-foreground text-lg max-w-2xl">{t("quiz_list_sub")}</p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {quizzes.map((quiz) => {
          const course = courses.find((c) => c.id === quiz.courseId);
          const bnQ = quizzesBn[quiz.id];
          const bnC = course ? coursesBn[course.id] : undefined;
          const quizTitle  = isBn && bnQ?.titleBn  ? bnQ.titleBn  : quiz.title;
          const courseTitle = isBn && bnC?.titleBn ? bnC.titleBn : course?.title;
          return (
            <Link key={quiz.id} href={`/quiz/${quiz.id}`} className="group">
              <Card className="h-full border-border/50 hover:border-border transition-all hover:shadow-lg hover:shadow-black/20">
                <CardHeader>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary mb-3">
                    <HelpCircle className="h-5 w-5" />
                  </div>
                  {course && (
                    <Badge variant="outline" className="w-fit text-xs mb-1">{t(levelKey(course.level))}</Badge>
                  )}
                  <CardTitle className="text-base">{quizTitle}</CardTitle>
                  {courseTitle && (
                    <CardDescription className="text-xs">{t("quiz_based_on")} {courseTitle}</CardDescription>
                  )}
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{quiz.questions.length} {t("quiz_list_questions")}</span>
                    <span className="flex items-center gap-1 text-primary group-hover:gap-2 transition-all font-medium text-xs">
                      {t("quiz_list_start")} <ChevronRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      <div className="mt-12 rounded-lg border border-border/50 bg-muted/20 p-6">
        <h2 className="font-semibold mb-2">{t("quiz_list_tip_title")}</h2>
        <p className="text-sm text-muted-foreground">
          {t("quiz_list_tip_body")}{" "}
          <Link href="/courses" className="text-primary hover:underline">{t("nav_courses")}</Link>{" "}
          {t("quiz_list_tip_body2")}
        </p>
      </div>
    </div>
  );
}
