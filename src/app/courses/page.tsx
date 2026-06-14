import Link from "next/link";
import { BookOpen, TrendingUp, Shield, Crosshair, Clock, ChevronRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { courses } from "@/data/courses";

const courseIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  BookOpen,
  TrendingUp,
  Shield,
  Crosshair,
};

const levelOrder = { Beginner: 0, Intermediate: 1, Advanced: 2 };

export default function CoursesPage() {
  const sorted = [...courses].sort((a, b) => levelOrder[a.level] - levelOrder[b.level]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-3">Forex Trading Courses</h1>
        <p className="text-muted-foreground text-lg max-w-2xl">
          Structured learning paths designed to take you from complete beginner to confident trader.
          Start with the fundamentals — they apply to every strategy you'll ever use.
        </p>
      </div>

      <Separator className="mb-10" />

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {sorted.map((course, index) => {
          const Icon = courseIcons[course.icon] || BookOpen;
          return (
            <Link key={course.id} href={`/courses/${course.id}`} className="group">
              <Card className="h-full border-border/50 hover:border-border transition-all hover:shadow-xl hover:shadow-black/20">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br ${course.color} text-white group-hover:scale-105 transition-transform`}>
                      <Icon className="h-7 w-7" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge
                          variant={
                            course.level === "Beginner"
                              ? "secondary"
                              : course.level === "Intermediate"
                              ? "outline"
                              : "destructive"
                          }
                          className="text-xs"
                        >
                          {course.level}
                        </Badge>
                        <span className="text-xs text-muted-foreground">Course {index + 1}</span>
                      </div>
                      <CardTitle className="text-xl mb-1">{course.title}</CardTitle>
                      <CardDescription className="text-sm leading-relaxed">
                        {course.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-1.5">
                      <BookOpen className="h-3.5 w-3.5" />
                      {course.lessons.length} lessons
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" />
                      {course.duration}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    {course.lessons.map((lesson, i) => (
                      <div key={lesson.id} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium">
                          {i + 1}
                        </span>
                        <span className="truncate">{lesson.title}</span>
                        <span className="ml-auto shrink-0 text-xs">{lesson.duration}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center text-sm font-medium text-primary group-hover:gap-2 gap-1 transition-all">
                    Start Course <ChevronRight className="h-4 w-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
