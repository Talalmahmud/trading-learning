"use client";

import Link from "next/link";
import { BookOpen, TrendingUp, Shield, Crosshair, CandlestickChart, Zap, ArrowRight, ChevronRight, BarChart2, Target, Award } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { courses } from "@/data/courses";
import { useLanguage } from "@/contexts/LanguageContext";

const courseIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  BookOpen, TrendingUp, Shield, Crosshair, CandlestickChart, Zap,
};

const stats = [
  { keyLabel: "home_stat_lessons", value: "34+" },
  { keyLabel: "home_stat_courses", value: "6" },
  { keyLabel: "home_stat_quizzes", value: "25+" },
  { keyLabel: "home_stat_glossary", value: "50+" },
];

export default function HomePage() {
  const { t, lang } = useLanguage();

  const features = [
    { icon: BookOpen, titleKey: "home_feat1_title", descKey: "home_feat1_desc" },
    { icon: BarChart2, titleKey: "home_feat2_title", descKey: "home_feat2_desc" },
    { icon: Target,   titleKey: "home_feat3_title", descKey: "home_feat3_desc" },
    { icon: Award,    titleKey: "home_feat4_title", descKey: "home_feat4_desc" },
  ];

  const levelKey = (level: string) =>
    level === "Beginner" ? "level_beginner" : level === "Intermediate" ? "level_intermediate" : "level_advanced";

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
            {t("home_badge")}
          </Badge>
          <h1 className="mb-6 text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
            {t("home_hero_title1")}{" "}
            <span className="bg-linear-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
              {t("home_hero_title2")}
            </span>
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            {t("home_hero_sub")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/courses" className={cn(buttonVariants({ size: "lg" }), "text-base px-8")}>
              {t("home_cta_start")} <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link href="/glossary" className={cn(buttonVariants({ size: "lg", variant: "outline" }), "text-base px-8")}>
              {t("home_cta_glossary")}
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border/50 bg-muted/20 px-4 py-10">
        <div className="mx-auto max-w-4xl grid grid-cols-2 gap-6 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.keyLabel} className="text-center">
              <div className="text-3xl font-bold text-foreground">{s.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{t(s.keyLabel)}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">{t("home_features_title")}</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">{t("home_features_sub")}</p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <Card key={f.titleKey} className="border-border/50 bg-muted/20 hover:bg-muted/40 transition-colors">
                  <CardHeader className="pb-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary mb-3">
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle className="text-base">{t(f.titleKey)}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{t(f.descKey)}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="px-4 py-20 bg-muted/10">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl font-bold mb-2">{t("home_courses_title")}</h2>
              <p className="text-muted-foreground">{t("home_courses_sub")}</p>
            </div>
            <Link href="/courses" className={cn(buttonVariants({ variant: "outline" }))}>
              {t("home_courses_view_all")} <ChevronRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {courses.map((course) => {
              const Icon = courseIcons[course.icon] || BookOpen;
              const title = lang === "bn" && course.titleBn ? course.titleBn : course.title;
              const desc = lang === "bn" && course.descriptionBn ? course.descriptionBn : course.description;
              return (
                <Link key={course.id} href={`/courses/${course.id}`}>
                  <Card className="h-full border-border/50 hover:border-border transition-all hover:shadow-lg hover:shadow-black/20 cursor-pointer group">
                    <CardHeader className="pb-3">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br ${course.color} text-white mb-3 group-hover:scale-105 transition-transform`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <Badge variant={course.level === "Beginner" ? "secondary" : course.level === "Intermediate" ? "outline" : "destructive"} className="w-fit text-xs mb-1">
                        {t(levelKey(course.level))}
                      </Badge>
                      <CardTitle className="text-base leading-snug">{title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-xs leading-relaxed mb-3">{desc}</CardDescription>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{course.lessons.length} {t("home_lessons_label")}</span>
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
          <h2 className="text-3xl font-bold mb-4">{t("home_cta_section_title")}</h2>
          <p className="text-muted-foreground mb-8">{t("home_cta_section_sub")}</p>
          <Link href="/courses/forex-fundamentals" className={cn(buttonVariants({ size: "lg" }), "text-base px-10")}>
            {t("home_cta_begin")} <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
