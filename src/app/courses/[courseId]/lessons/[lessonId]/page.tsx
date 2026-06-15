"use client";

import { notFound } from "next/navigation";
import Link from "next/link";
import { use, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle, Clock, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { courses } from "@/data/courses";
import { coursesBn } from "@/data/courses-bn";
import { useLanguage } from "@/contexts/LanguageContext";

function renderMarkdown(content: string) {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;
  let tableBuffer: string[] = [];

  const flushTable = (key: string) => {
    if (tableBuffer.length < 2) { tableBuffer = []; return; }
    const headers = tableBuffer[0].split("|").map(h => h.trim()).filter(Boolean);
    const rows = tableBuffer.slice(2).map(r => r.split("|").map(c => c.trim()).filter(Boolean));
    elements.push(
      <div key={key} className="overflow-x-auto my-4">
        <table className="min-w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-border">
              {headers.map((h, j) => <th key={j} className="px-3 py-2 text-left font-semibold text-foreground bg-muted/40">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, j) => (
              <tr key={j} className="border-b border-border/50 hover:bg-muted/20">
                {row.map((cell, k) => <td key={k} className="px-3 py-2 text-muted-foreground">{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
    tableBuffer = [];
  };

  while (i < lines.length) {
    const line = lines[i];
    if (line.startsWith("|")) { tableBuffer.push(line); i++; continue; }
    else if (tableBuffer.length > 0) flushTable(`table-${i}`);

    if (line.startsWith("## ")) {
      elements.push(<h2 key={i} className="text-xl font-bold mt-8 mb-3 text-foreground">{line.slice(3)}</h2>);
    } else if (line.startsWith("### ")) {
      elements.push(<h3 key={i} className="text-base font-semibold mt-5 mb-2 text-foreground">{line.slice(4)}</h3>);
    } else if (line.startsWith("#### ")) {
      elements.push(<h4 key={i} className="text-sm font-semibold mt-4 mb-1.5 text-muted-foreground uppercase tracking-wide">{line.slice(5)}</h4>);
    } else if (line.startsWith("```")) {
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) { codeLines.push(lines[i]); i++; }
      elements.push(
        <pre key={i} className="my-4 overflow-x-auto rounded-lg bg-muted/60 p-4 text-sm font-mono text-foreground border border-border/50">
          <code>{codeLines.join("\n")}</code>
        </pre>
      );
    } else if (line.startsWith("- ") || line.startsWith("* ")) {
      const items: string[] = [line.slice(2)];
      while (i + 1 < lines.length && (lines[i + 1].startsWith("- ") || lines[i + 1].startsWith("* "))) { i++; items.push(lines[i].slice(2)); }
      elements.push(
        <ul key={i} className="my-3 space-y-1.5 pl-4">
          {items.map((item, j) => (
            <li key={j} className="flex gap-2 text-sm text-muted-foreground">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              <span dangerouslySetInnerHTML={{ __html: inlineFormat(item) }} />
            </li>
          ))}
        </ul>
      );
    } else if (line.trim() !== "") {
      elements.push(<p key={i} className="my-3 text-sm leading-7 text-muted-foreground" dangerouslySetInnerHTML={{ __html: inlineFormat(line) }} />);
    }
    i++;
  }
  if (tableBuffer.length > 0) flushTable("table-end");
  return elements;
}

function inlineFormat(text: string) {
  return text
    .replace(/\*\*(.+?)\*\*/g, "<strong class='text-foreground font-semibold'>$1</strong>")
    .replace(/`(.+?)`/g, "<code class='rounded bg-muted px-1 py-0.5 font-mono text-xs text-foreground'>$1</code>");
}

export default function LessonPage({ params }: { params: Promise<{ courseId: string; lessonId: string }> }) {
  const { courseId, lessonId } = use(params);
  const { t, lang } = useLanguage();
  const isBn = lang === "bn";

  const course = courses.find((c) => c.id === courseId);
  if (!course) notFound();
  const lessonIndex = course.lessons.findIndex((l) => l.id === lessonId);
  if (lessonIndex === -1) notFound();

  const lesson = course.lessons[lessonIndex];
  const prevLesson = course.lessons[lessonIndex - 1];
  const nextLesson = course.lessons[lessonIndex + 1];
  const [completed, setCompleted] = useState(false);

  const bnCourse = coursesBn[courseId];
  const bnLesson = bnCourse?.lessons?.[lessonId];

  const courseTitle  = isBn && bnCourse?.titleBn ? bnCourse.titleBn : course.title;
  const lessonTitle  = isBn && bnLesson?.titleBn  ? bnLesson.titleBn  : lesson.title;
  const keyPoints    = isBn && bnLesson?.keyPointsBn ? bnLesson.keyPointsBn : lesson.keyPoints;
  const content      = isBn && bnLesson?.contentBn   ? bnLesson.contentBn   : lesson.content;

  const markComplete = async () => {
    setCompleted(true);
    try {
      await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessonId: `${courseId}:${lessonId}` }),
      });
    } catch { /* silent */ }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="flex items-center gap-1.5 text-sm text-muted-foreground mb-8">
        <Link href="/courses" className="hover:text-foreground transition-colors">{t("lesson_breadcrumb_courses")}</Link>
        <span>/</span>
        <Link href={`/courses/${courseId}`} className="hover:text-foreground transition-colors">{courseTitle}</Link>
        <span>/</span>
        <span className="text-foreground truncate">{lessonTitle}</span>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_280px]">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <Badge variant="outline" className="text-xs">
              {t("lesson_badge_lesson")} {lessonIndex + 1} {t("lesson_badge_of")} {course.lessons.length}
            </Badge>
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" /> {lesson.duration}
            </span>
          </div>
          <h1 className="text-3xl font-bold mb-6">{lessonTitle}</h1>
          <div>{renderMarkdown(content)}</div>

          <Separator className="my-8" />

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <button
              onClick={markComplete}
              disabled={completed}
              className={cn(
                "flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all",
                completed ? "bg-green-500/20 text-green-400 cursor-default" : "bg-primary text-primary-foreground hover:bg-primary/80"
              )}
            >
              <CheckCircle className="h-4 w-4" />
              {completed ? t("lesson_completed") : t("lesson_mark_complete")}
            </button>
            <div className="flex gap-3">
              {prevLesson && (
                <Link href={`/courses/${courseId}/lessons/${prevLesson.id}`} className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
                  <ArrowLeft className="mr-1.5 h-4 w-4" /> {t("lesson_prev")}
                </Link>
              )}
              {nextLesson ? (
                <Link href={`/courses/${courseId}/lessons/${nextLesson.id}`} className={cn(buttonVariants({ size: "sm" }))}>
                  {t("lesson_next")} <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
              ) : (
                <Link href={`/courses/${courseId}`} className={cn(buttonVariants({ size: "sm" }))}>
                  {t("lesson_finish")} <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <Card className="border-border/50">
            <CardContent className="pt-5">
              <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-primary" /> {t("lesson_key_takeaways")}
              </h3>
              <ul className="space-y-2">
                {keyPoints.map((point, i) => (
                  <li key={i} className="flex gap-2 text-xs text-muted-foreground leading-relaxed">
                    <CheckCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-green-500" />
                    {point}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardContent className="pt-5">
              <h3 className="text-sm font-semibold mb-3">{courseTitle}</h3>
              <div className="space-y-1.5">
                {course.lessons.map((l, i) => {
                  const bnL = bnCourse?.lessons?.[l.id];
                  const lTitle = isBn && bnL?.titleBn ? bnL.titleBn : l.title;
                  return (
                    <Link key={l.id} href={`/courses/${courseId}/lessons/${l.id}`}
                      className={cn(
                        "flex items-center gap-2 rounded-md px-2 py-1.5 text-xs transition-colors",
                        l.id === lessonId ? "bg-primary/10 text-primary font-medium" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      )}
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-muted text-[10px] font-semibold">{i + 1}</span>
                      <span className="truncate">{lTitle}</span>
                    </Link>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
