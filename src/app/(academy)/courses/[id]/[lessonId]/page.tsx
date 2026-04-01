"use client";

import { use, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useProgress } from "@/lib/hooks";
import { courses } from "@/data/courses";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/ui/progress-bar";
import { Icon } from "@/components/ui/icon";

type Tab = "theory" | "example" | "practice" | "challenge";

export default function LessonPage({
  params,
}: {
  params: Promise<{ id: string; lessonId: string }>;
}) {
  const { id, lessonId } = use(params);
  const { progress, completeLesson } = useProgress();
  const [activeTab, setActiveTab] = useState<Tab>("theory");

  const course = courses.find((c) => c.id === id);
  const lesson = course?.lessons.find((l) => l.id === lessonId);

  if (!course || !lesson) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold mb-2">Урок не найден</h2>
        <Link href="/courses">
          <Button variant="secondary">Вернуться к курсам</Button>
        </Link>
      </div>
    );
  }

  if (!progress) return null;

  const isCompleted = progress.completedLessons.includes(lesson.id);
  const lessonIndex = course.lessons.findIndex((l) => l.id === lessonId);
  const prevLesson = course.lessons[lessonIndex - 1];
  const nextLesson = course.lessons[lessonIndex + 1];
  const completedCount = course.lessons.filter((l) =>
    progress.completedLessons.includes(l.id)
  ).length;

  const tabs: { id: Tab; label: string; icon: string }[] = [
    { id: "theory", label: "Теория", icon: "BookOpen" },
    { id: "example", label: "Пример", icon: "Code2" },
    { id: "practice", label: "Практика", icon: "Target" },
    { id: "challenge", label: "Челлендж", icon: "Trophy" },
  ];

  function handleComplete() {
    completeLesson(lesson!.id);
  }

  return (
    <div>
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-muted mb-6">
        <Link href="/courses" className="hover:text-foreground transition-colors">Курсы</Link>
        <Icon name="ChevronRight" className="w-4 h-4" />
        <Link href={`/courses/${course.id}`} className="hover:text-foreground transition-colors">{course.title}</Link>
        <Icon name="ChevronRight" className="w-4 h-4" />
        <span className="text-foreground">{lesson.title}</span>
      </div>

      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <Badge variant="accent">Урок {lesson.order}</Badge>
          {isCompleted && <Badge variant="success"><Icon name="Check" className="w-3 h-3" /> Завершён</Badge>}
        </div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">{lesson.title}</h1>
        <p className="text-muted text-lg">{lesson.description}</p>
      </div>

      {/* Course progress mini */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-xs text-muted mb-1.5">
          <span>Прогресс курса</span>
          <span>{completedCount}/{course.lessonsCount}</span>
        </div>
        <ProgressBar value={completedCount} max={course.lessonsCount} size="sm" />
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 p-1 bg-surface-alt rounded-xl w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
              activeTab === tab.id
                ? "bg-surface text-foreground shadow-sm"
                : "text-muted hover:text-foreground"
            }`}
          >
            <Icon name={tab.icon as any} className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        <Card padding="lg" className="mb-8">
          {activeTab === "theory" && (
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Icon name="BookOpen" className="w-5 h-5 text-accent" />
                <h2 className="text-xl font-bold">Теория</h2>
              </div>
              <div className="prose prose-gray max-w-none">
                {lesson.theory.split("\n\n").map((paragraph, i) => (
                  <p key={i} className="text-foreground/80 leading-relaxed mb-4">{paragraph}</p>
                ))}
              </div>
            </div>
          )}

          {activeTab === "example" && (
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Icon name="Code2" className="w-5 h-5 text-blue-500" />
                <h2 className="text-xl font-bold">Пример</h2>
              </div>
              <pre className="bg-gray-900 text-gray-100 rounded-xl p-6 overflow-x-auto text-sm leading-relaxed font-mono">
                <code>{lesson.example}</code>
              </pre>
            </div>
          )}

          {activeTab === "practice" && (
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Icon name="Target" className="w-5 h-5 text-green-500" />
                <h2 className="text-xl font-bold">Практика</h2>
              </div>
              <div className="bg-success-soft rounded-xl p-6 border border-success/20">
                {lesson.practice.split("\n").map((line, i) => (
                  <p key={i} className="text-foreground/80 leading-relaxed mb-2">{line}</p>
                ))}
              </div>
            </div>
          )}

          {activeTab === "challenge" && (
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Icon name="Trophy" className="w-5 h-5 text-warning" />
                <h2 className="text-xl font-bold">Челлендж</h2>
              </div>
              <div className="bg-warning-soft rounded-xl p-6 border border-warning/20">
                <p className="text-foreground/80 leading-relaxed">{lesson.challenge}</p>
              </div>
            </div>
          )}
        </Card>
      </motion.div>

      {/* Related topics */}
      {lesson.relatedTopics.length > 0 && (
        <div className="mb-8">
          <h3 className="text-sm font-medium text-muted mb-2">Связанные темы</h3>
          <div className="flex flex-wrap gap-2">
            {lesson.relatedTopics.map((topic) => (
              <Badge key={topic} variant="outline">{topic}</Badge>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between pt-6 border-t border-border-light">
        <div>
          {prevLesson && (
            <Link href={`/courses/${course.id}/${prevLesson.id}`}>
              <Button variant="ghost" size="sm">
                <Icon name="ArrowLeft" className="w-4 h-4" />
                {prevLesson.title}
              </Button>
            </Link>
          )}
        </div>
        <div className="flex items-center gap-3">
          {!isCompleted && (
            <Button variant="accent" onClick={handleComplete}>
              <Icon name="Check" className="w-4 h-4" />
              Завершить урок
            </Button>
          )}
          {nextLesson && (
            <Link href={`/courses/${course.id}/${nextLesson.id}`}>
              <Button variant={isCompleted ? "accent" : "secondary"} size="sm">
                Следующий урок
                <Icon name="ArrowRight" className="w-4 h-4" />
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
