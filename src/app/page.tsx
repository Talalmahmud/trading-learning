import Link from "next/link";
import { BookOpen, TrendingUp, Shield, Crosshair, ArrowRight, ChevronRight, BarChart2, Target, Award } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { courses } from "@/data/courses";

const courseIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  BookOpen,
  TrendingUp,
  Shield,
  Crosshair,
};

const features = [
  {
    icon: BookOpen,
    title: "Structured Courses",
    description: "Follow curated learning paths from absolute beginner to advanced trader.",
  },
  {
    icon: BarChart2,
    title: "Technical Analysis",
    description: "Learn to read charts, identify patterns, and use professional indicators.",
  },
  {
    icon: Target,
    title: "Interactive Quizzes",
    description: "Test your knowledge after each course with targeted quiz questions.",
  },
  {
    icon: Award,
    title: "Progress Tracking",
    description: "Track completed lessons and quiz scores on your personal dashboard.",
  },
];

const stats = [
  { label: "Lessons", value: "20+" },
  { label: "Courses", value: "4" },
  { label: "Quiz Questions", value: "15+" },
  { label: "Glossary Terms", value: "50+" },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden px-4 py-24 sm:py-32">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 -translate-x-1/2 h-150 w-150 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="absolute right-0 top-1/2 h-100 w-100 rounded-full bg-purple-500/10 blur-3xl" />
        </div>

        <div className="mx-auto max-w-4xl text-center">
          <Badge variant="outline" className="mb-6 px-3 py-1 text-xs font-medium tracking-wide uppercase">
            Free Forex Education
          </Badge>
          <h1 className="mb-6 text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
            Master Forex Trading{" "}
            <span className="bg-linear-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Step by Step
            </span>
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            From currency pairs to advanced strategies — build real trading knowledge through structured lessons,
            interactive quizzes, and a comprehensive glossary.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/courses" className={cn(buttonVariants({ size: "lg" }), "text-base px-8")}>
              Start Learning <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link href="/glossary" className={cn(buttonVariants({ size: "lg", variant: "outline" }), "text-base px-8")}>
              Browse Glossary
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border/50 bg-muted/20 px-4 py-10">
        <div className="mx-auto max-w-4xl grid grid-cols-2 gap-6 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold text-foreground">{stat.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Everything You Need to Learn Forex</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              A complete learning ecosystem built for aspiring forex traders.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} className="border-border/50 bg-muted/20 hover:bg-muted/40 transition-colors">
                  <CardHeader className="pb-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary mb-3">
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle className="text-base">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Courses Preview */}
      <section className="px-4 py-20 bg-muted/10">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl font-bold mb-2">Our Courses</h2>
              <p className="text-muted-foreground">Start with fundamentals and work your way up.</p>
            </div>
            <Link href="/courses" className={cn(buttonVariants({ variant: "outline" }))}>
              View All Courses <ChevronRight className="ml-1 h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {courses.map((course) => {
              const Icon = courseIcons[course.icon] || BookOpen;
              return (
                <Link key={course.id} href={`/courses/${course.id}`}>
                  <Card className="h-full border-border/50 hover:border-border transition-all hover:shadow-lg hover:shadow-black/20 cursor-pointer group">
                    <CardHeader className="pb-3">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br ${course.color} text-white mb-3 group-hover:scale-105 transition-transform`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <Badge
                        variant={
                          course.level === "Beginner"
                            ? "secondary"
                            : course.level === "Intermediate"
                            ? "outline"
                            : "destructive"
                        }
                        className="w-fit text-xs mb-1"
                      >
                        {course.level}
                      </Badge>
                      <CardTitle className="text-base leading-snug">{course.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-xs leading-relaxed mb-3">
                        {course.description}
                      </CardDescription>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{course.lessons.length} lessons</span>
                        <span>{course.duration}</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Trading Journey?</h2>
          <p className="text-muted-foreground mb-8">
            Join thousands of learners mastering forex trading. Start with our free beginner course today.
          </p>
          <Link href="/courses/forex-fundamentals" className={cn(buttonVariants({ size: "lg" }), "text-base px-10")}>
            Begin Forex Fundamentals <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
