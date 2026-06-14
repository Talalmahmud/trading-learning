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

type AnswerState = "correct" | "wrong" | null;

export default function QuizPage({ params }: { params: Promise<{ quizId: string }> }) {
  const { quizId } = use(params);
  const quiz = quizzes.find((q) => q.id === quizId);
  if (!quiz) notFound();

  const course = courses.find((c) => c.id === quiz.courseId);

  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answerState, setAnswerState] = useState<AnswerState>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(quiz.questions.length).fill(null));

  const question = quiz.questions[currentQ];
  const progress = ((currentQ) / quiz.questions.length) * 100;

  const handleSelect = (optionIndex: number) => {
    if (answerState !== null) return;
    setSelected(optionIndex);
    const correct = optionIndex === question.correct;
    setAnswerState(correct ? "correct" : "wrong");
    if (correct) setScore((s) => s + 1);
    const newAnswers = [...answers];
    newAnswers[currentQ] = optionIndex;
    setAnswers(newAnswers);
  };

  const handleNext = async () => {
    if (currentQ + 1 >= quiz.questions.length) {
      setFinished(true);
      try {
        await fetch("/api/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            quizScore: {
              quizId: quiz.id,
              score: score + (answerState === "correct" ? 1 : 0),
              total: quiz.questions.length,
            },
          }),
        });
      } catch {
        // silent fail
      }
    } else {
      setCurrentQ((q) => q + 1);
      setSelected(null);
      setAnswerState(null);
    }
  };

  const handleRestart = () => {
    setCurrentQ(0);
    setSelected(null);
    setAnswerState(null);
    setScore(0);
    setFinished(false);
    setAnswers(Array(quiz.questions.length).fill(null));
  };

  const finalScore = score;
  const pct = Math.round((finalScore / quiz.questions.length) * 100);

  if (finished) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <div className="flex justify-center mb-6">
          <div className={cn(
            "flex h-24 w-24 items-center justify-center rounded-full text-4xl",
            pct >= 80 ? "bg-green-500/20 text-green-400" : pct >= 50 ? "bg-yellow-500/20 text-yellow-400" : "bg-red-500/20 text-red-400"
          )}>
            {pct >= 80 ? "🏆" : pct >= 50 ? "📚" : "💪"}
          </div>
        </div>

        <h1 className="text-3xl font-bold mb-2">{quiz.title} — Done!</h1>
        <p className="text-muted-foreground mb-8">
          {pct >= 80
            ? "Excellent work! You have a strong grasp of this material."
            : pct >= 50
            ? "Good effort! Review the lessons to strengthen your understanding."
            : "Keep studying — revisit the course material and try again."}
        </p>

        <div className="flex items-center justify-center gap-6 mb-8">
          <div>
            <div className="text-5xl font-extrabold text-foreground">{finalScore}/{quiz.questions.length}</div>
            <div className="text-sm text-muted-foreground mt-1">Score</div>
          </div>
          <div className="h-16 w-px bg-border" />
          <div>
            <div className={cn("text-5xl font-extrabold", pct >= 80 ? "text-green-400" : pct >= 50 ? "text-yellow-400" : "text-red-400")}>
              {pct}%
            </div>
            <div className="text-sm text-muted-foreground mt-1">Accuracy</div>
          </div>
        </div>

        {/* Question Review */}
        <div className="text-left space-y-3 mb-10">
          {quiz.questions.map((q, i) => {
            const userAnswer = answers[i];
            const isCorrect = userAnswer === q.correct;
            return (
              <div key={q.id} className={cn("rounded-lg p-4 border", isCorrect ? "border-green-500/30 bg-green-500/5" : "border-red-500/30 bg-red-500/5")}>
                <div className="flex items-start gap-2 mb-2">
                  {isCorrect
                    ? <CheckCircle className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
                    : <XCircle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />}
                  <span className="text-sm font-medium">{q.question}</span>
                </div>
                {!isCorrect && (
                  <p className="text-xs text-muted-foreground ml-6">
                    Correct: <span className="text-green-400">{q.options[q.correct]}</span>
                  </p>
                )}
                <p className="text-xs text-muted-foreground ml-6 mt-1">{q.explanation}</p>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button onClick={handleRestart} className={cn(buttonVariants({ variant: "outline" }), "gap-2")}>
            <RotateCcw className="h-4 w-4" /> Retry Quiz
          </button>
          {course && (
            <Link href={`/courses/${course.id}`} className={cn(buttonVariants())}>
              Back to Course
            </Link>
          )}
          <Link href="/dashboard" className={cn(buttonVariants({ variant: "outline" }))}>
            <Trophy className="mr-2 h-4 w-4" /> View Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <Link href="/quiz" className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "mb-6 -ml-2")}>
        <ArrowLeft className="mr-1.5 h-4 w-4" /> All Quizzes
      </Link>

      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-2xl font-bold">{quiz.title}</h1>
          <Badge variant="outline">
            {currentQ + 1} / {quiz.questions.length}
          </Badge>
        </div>
        <Progress value={progress} className="h-1.5" />
      </div>

      <Card className="border-border/50 mb-6">
        <CardContent className="pt-6">
          <p className="text-lg font-semibold mb-6 leading-snug">{question.question}</p>
          <div className="space-y-3">
            {question.options.map((option, i) => {
              let style = "border-border/50 bg-muted/10 hover:bg-muted/30 hover:border-border text-foreground";
              if (selected !== null) {
                if (i === question.correct) {
                  style = "border-green-500/60 bg-green-500/10 text-green-400";
                } else if (i === selected && selected !== question.correct) {
                  style = "border-red-500/60 bg-red-500/10 text-red-400";
                } else {
                  style = "border-border/30 bg-muted/5 text-muted-foreground opacity-60";
                }
              }
              return (
                <button
                  key={i}
                  onClick={() => handleSelect(i)}
                  disabled={answerState !== null}
                  className={cn(
                    "w-full rounded-lg border px-4 py-3 text-left text-sm transition-all flex items-center gap-3",
                    style
                  )}
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current text-xs font-semibold">
                    {String.fromCharCode(65 + i)}
                  </span>
                  {option}
                  {selected !== null && i === question.correct && (
                    <CheckCircle className="ml-auto h-4 w-4 text-green-500" />
                  )}
                  {selected === i && i !== question.correct && (
                    <XCircle className="ml-auto h-4 w-4 text-red-500" />
                  )}
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {answerState && (
        <div className={cn(
          "rounded-lg border p-4 mb-6 text-sm",
          answerState === "correct"
            ? "border-green-500/30 bg-green-500/10 text-green-400"
            : "border-red-500/30 bg-red-500/10 text-red-400"
        )}>
          <div className="flex items-center gap-2 font-semibold mb-1">
            {answerState === "correct"
              ? <><CheckCircle className="h-4 w-4" /> Correct!</>
              : <><XCircle className="h-4 w-4" /> Incorrect</>}
          </div>
          <p className="text-muted-foreground text-xs leading-relaxed">{question.explanation}</p>
        </div>
      )}

      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">
          Score: <span className="text-foreground font-semibold">{score}</span> correct
        </span>
        {answerState && (
          <button onClick={handleNext} className={cn(buttonVariants())}>
            {currentQ + 1 >= quiz.questions.length ? "See Results" : "Next Question"}
          </button>
        )}
      </div>
    </div>
  );
}
