import { notFound } from "next/navigation";
import Link from "next/link";
import { BookOpen, TrendingUp, Shield, Crosshair, Clock, ChevronRight, ArrowLeft } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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

export function generateStaticParams() {
  return courses.map((c) => ({ courseId: c.id }));
}

export default async function CoursePage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = await params;
  const course = courses.find((c) => c.id === courseId);
  if (!course) notFound();

  const Icon = courseIcons[course.icon] || BookOpen;
  const quiz = quizzes.find((q) => q.courseId === course.id);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <Link
        href="/courses"
        className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "mb-6 -ml-2")}
      >
        <ArrowLeft className="mr-1.5 h-4 w-4" /> All Courses
      </Link>

      {/* Course Header */}
      <div className="flex items-start gap-5 mb-8">
        <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br ${course.color} text-white`}>
          <Icon className="h-8 w-8" />
        </div>
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge
              variant={
                course.level === "Beginner"
                  ? "secondary"
                  : course.level === "Intermediate"
                  ? "outline"
                  : "destructive"
              }
            >
              {course.level}
            </Badge>
            <span className="text-sm text-muted-foreground flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> {course.duration}
            </span>
          </div>
          <h1 className="text-3xl font-bold mb-2">{course.title}</h1>
          <p className="text-muted-foreground">{course.description}</p>
        </div>
      </div>

      <Separator className="mb-8" />

      {/* Lessons */}
      <div className="mb-10">
        <h2 className="text-xl font-semibold mb-5">
          {course.lessons.length} Lessons in This Course
        </h2>
        <div className="space-y-3">
          {course.lessons.map((lesson, index) => (
            <Link
              key={lesson.id}
              href={`/courses/${course.id}/lessons/${lesson.id}`}
              className="group block"
            >
              <Card className="border-border/50 hover:border-border transition-all hover:shadow-md hover:shadow-black/10">
                <CardContent className="flex items-center gap-4 py-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold text-muted-foreground group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    {index + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm group-hover:text-primary transition-colors">
                      {lesson.title}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {lesson.keyPoints.length} key points
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground shrink-0">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> {lesson.duration}
                    </span>
                    <ChevronRight className="h-4 w-4 group-hover:text-primary transition-colors" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Quiz CTA */}
      {quiz && (
        <Card className="border-border/50 bg-muted/20">
          <CardHeader>
            <CardTitle className="text-lg">Test Your Knowledge</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Completed the lessons? Take the {quiz.title} to check your understanding.
              {quiz.questions.length} questions await.
            </p>
            <Link
              href={`/quiz/${quiz.id}`}
              className={cn(buttonVariants(), "w-full sm:w-auto")}
            >
              Take Quiz — {quiz.questions.length} Questions
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
