"use client";

import { use, useState } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle, XCircle, Trophy, RotateCcw, ArrowLeft } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { quizzes, courses } from "@/data/courses";
import { quizzesBn, coursesBn } from "@/data/courses-bn";
import { useLanguage } from "@/contexts/LanguageContext";

type AnswerState = "correct" | "wrong" | null;

export default function QuizPage({ params }: { params: Promise<{ quizId: string }> }) {
  const { quizId } = use(params);
  const { t, lang } = useLanguage();
  const isBn = lang === "bn";

  const quiz = quizzes.find((q) => q.id === quizId);
  if (!quiz) notFound();

  const course = courses.find((c) => c.id === quiz.courseId);
  const bnQ = quizzesBn[quizId];
  const bnC = course ? coursesBn[course.id] : undefined;

  const quizTitle = isBn && bnQ?.titleBn ? bnQ.titleBn : quiz.title;

  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected]   = useState<number | null>(null);
  const [answerState, setAnswerState] = useState<AnswerState>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(quiz.questions.length).fill(null));

  const question = quiz.questions[currentQ];
  const bnQData  = bnQ?.questions?.[question.id];

  const displayQuestion = isBn && bnQData?.questionBn    ? bnQData.questionBn    : question.question;
  const displayOptions  = isBn && bnQData?.optionsBn     ? bnQData.optionsBn     : question.options;
  const displayExplan   = isBn && bnQData?.explanationBn ? bnQData.explanationBn : question.explanation;

  const progress = (currentQ / quiz.questions.length) * 100;

  const handleSelect = (optionIndex: number) => {
    if (answerState !== null) return;
    setSelected(optionIndex);
    const correct = optionIndex === question.correct;
    setAnswerState(correct ? "correct" : "wrong");
    if (correct) setScore((s) => s + 1);
    const next = [...answers];
    next[currentQ] = optionIndex;
    setAnswers(next);
  };

  const handleNext = async () => {
    if (currentQ + 1 >= quiz.questions.length) {
      setFinished(true);
      const finalScore = score + (answerState === "correct" ? 1 : 0);
      try {
        await fetch("/api/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ quizScore: { quizId: quiz.id, score: finalScore, total: quiz.questions.length } }),
        });
      } catch { /* silent */ }
    } else {
      setCurrentQ((q) => q + 1);
      setSelected(null);
      setAnswerState(null);
    }
  };

  const handleRestart = () => {
    setCurrentQ(0); setSelected(null); setAnswerState(null);
    setScore(0); setFinished(false);
    setAnswers(Array(quiz.questions.length).fill(null));
  };

  const finalScore = score;
  const pct = Math.round((finalScore / quiz.questions.length) * 100);

  if (finished) {
    const resultMsg = pct >= 80 ? t("quiz_result_excellent") : pct >= 50 ? t("quiz_result_good") : t("quiz_result_keep");
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <div className="flex justify-center mb-6">
          <div className={cn("flex h-24 w-24 items-center justify-center rounded-full text-4xl",
            pct >= 80 ? "bg-green-500/20 text-green-400" : pct >= 50 ? "bg-yellow-500/20 text-yellow-400" : "bg-red-500/20 text-red-400")}>
            {pct >= 80 ? "🏆" : pct >= 50 ? "📚" : "💪"}
          </div>
        </div>
        <h1 className="text-3xl font-bold mb-2">{quizTitle} — {t("quiz_result_title")}</h1>
        <p className="text-muted-foreground mb-8">{resultMsg}</p>

        <div className="flex items-center justify-center gap-6 mb-8">
          <div>
            <div className="text-5xl font-extrabold">{finalScore}/{quiz.questions.length}</div>
            <div className="text-sm text-muted-foreground mt-1">{t("quiz_result_score")}</div>
          </div>
          <div className="h-16 w-px bg-border" />
          <div>
            <div className={cn("text-5xl font-extrabold", pct >= 80 ? "text-green-400" : pct >= 50 ? "text-yellow-400" : "text-red-400")}>{pct}%</div>
            <div className="text-sm text-muted-foreground mt-1">{t("quiz_result_accuracy")}</div>
          </div>
        </div>

        <div className="text-left space-y-3 mb-10">
          {quiz.questions.map((q, i) => {
            const userAnswer = answers[i];
            const isCorrect  = userAnswer === q.correct;
            const bnQItem    = bnQ?.questions?.[q.id];
            const qText      = isBn && bnQItem?.questionBn    ? bnQItem.questionBn    : q.question;
            const opts       = isBn && bnQItem?.optionsBn     ? bnQItem.optionsBn     : q.options;
            const expl       = isBn && bnQItem?.explanationBn ? bnQItem.explanationBn : q.explanation;
            return (
              <div key={q.id} className={cn("rounded-lg p-4 border", isCorrect ? "border-green-500/30 bg-green-500/5" : "border-red-500/30 bg-red-500/5")}>
                <div className="flex items-start gap-2 mb-2">
                  {isCorrect ? <CheckCircle className="h-4 w-4 text-green-500 shrink-0 mt-0.5" /> : <XCircle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />}
                  <span className="text-sm font-medium">{qText}</span>
                </div>
                {!isCorrect && (
                  <p className="text-xs text-muted-foreground ml-6">
                    {t("quiz_correct_answer")} <span className="text-green-400">{opts[q.correct]}</span>
                  </p>
                )}
                <p className="text-xs text-muted-foreground ml-6 mt-1">{expl}</p>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button onClick={handleRestart} className={cn(buttonVariants({ variant: "outline" }), "gap-2")}>
            <RotateCcw className="h-4 w-4" /> {t("quiz_retry")}
          </button>
          {course && (
            <Link href={`/courses/${course.id}`} className={cn(buttonVariants())}>
              {t("quiz_back_course")}
            </Link>
          )}
          <Link href="/dashboard" className={cn(buttonVariants({ variant: "outline" }))}>
            <Trophy className="mr-2 h-4 w-4" /> {t("quiz_view_dashboard")}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <Link href="/quiz" className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "mb-6 -ml-2")}>
        <ArrowLeft className="mr-1.5 h-4 w-4" /> {t("quiz_all")}
      </Link>

      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-2xl font-bold">{quizTitle}</h1>
          <Badge variant="outline">{currentQ + 1} {t("quiz_question_of")} {quiz.questions.length}</Badge>
        </div>
        <Progress value={progress} className="h-1.5" />
      </div>

      <Card className="border-border/50 mb-6">
        <CardContent className="pt-6">
          <p className="text-lg font-semibold mb-6 leading-snug">{displayQuestion}</p>
          <div className="space-y-3">
            {displayOptions.map((option, i) => {
              let style = "border-border/50 bg-muted/10 hover:bg-muted/30 hover:border-border text-foreground";
              if (selected !== null) {
                if (i === question.correct) style = "border-green-500/60 bg-green-500/10 text-green-400";
                else if (i === selected)    style = "border-red-500/60 bg-red-500/10 text-red-400";
                else                        style = "border-border/30 bg-muted/5 text-muted-foreground opacity-60";
              }
              return (
                <button key={i} onClick={() => handleSelect(i)} disabled={answerState !== null}
                  className={cn("w-full rounded-lg border px-4 py-3 text-left text-sm transition-all flex items-center gap-3", style)}>
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current text-xs font-semibold">
                    {String.fromCharCode(65 + i)}
                  </span>
                  {option}
                  {selected !== null && i === question.correct && <CheckCircle className="ml-auto h-4 w-4 text-green-500" />}
                  {selected === i && i !== question.correct && <XCircle className="ml-auto h-4 w-4 text-red-500" />}
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {answerState && (
        <div className={cn("rounded-lg border p-4 mb-6 text-sm",
          answerState === "correct" ? "border-green-500/30 bg-green-500/10 text-green-400" : "border-red-500/30 bg-red-500/10 text-red-400")}>
          <div className="flex items-center gap-2 font-semibold mb-1">
            {answerState === "correct"
              ? <><CheckCircle className="h-4 w-4" /> {t("quiz_correct")}</>
              : <><XCircle className="h-4 w-4" /> {t("quiz_incorrect")}</>}
          </div>
          <p className="text-muted-foreground text-xs leading-relaxed">{displayExplan}</p>
        </div>
      )}

      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">
          {t("quiz_score_label")} <span className="text-foreground font-semibold">{score}</span> {t("quiz_correct_label")}
        </span>
        {answerState && (
          <button onClick={handleNext} className={cn(buttonVariants())}>
            {currentQ + 1 >= quiz.questions.length ? t("quiz_see_results") : t("quiz_next")}
          </button>
        )}
      </div>
    </div>
  );
}
