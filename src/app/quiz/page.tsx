import Link from "next/link";
import { BookOpen, TrendingUp, Shield, ChevronRight, HelpCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { quizzes, courses } from "@/data/courses";

export default function QuizListPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-3">Knowledge Quizzes</h1>
        <p className="text-muted-foreground text-lg max-w-2xl">
          Test what you&apos;ve learned. Each quiz targets a specific course with questions on key concepts.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {quizzes.map((quiz) => {
          const course = courses.find((c) => c.id === quiz.courseId);
          return (
            <Link key={quiz.id} href={`/quiz/${quiz.id}`} className="group">
              <Card className="h-full border-border/50 hover:border-border transition-all hover:shadow-lg hover:shadow-black/20">
                <CardHeader>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary mb-3">
                    <HelpCircle className="h-5 w-5" />
                  </div>
                  {course && (
                    <Badge variant="outline" className="w-fit text-xs mb-1">{course.level}</Badge>
                  )}
                  <CardTitle className="text-base">{quiz.title}</CardTitle>
                  {course && (
                    <CardDescription className="text-xs">
                      Based on: {course.title}
                    </CardDescription>
                  )}
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{quiz.questions.length} questions</span>
                    <span className="flex items-center gap-1 text-primary group-hover:gap-2 transition-all font-medium text-xs">
                      Start Quiz <ChevronRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      <div className="mt-12 rounded-lg border border-border/50 bg-muted/20 p-6">
        <h2 className="font-semibold mb-2">Tip: Complete Courses First</h2>
        <p className="text-sm text-muted-foreground">
          For the best results, work through the corresponding course lessons before attempting each quiz.
          Visit the <Link href="/courses" className="text-primary hover:underline">Courses</Link> page to get started.
        </p>
      </div>
    </div>
  );
}
