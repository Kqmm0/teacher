"use client";

import { use } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useProgress } from "@/lib/hooks";
import { courses } from "@/data/courses";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/ui/progress-bar";
import { PageHeader } from "@/components/ui/page-header";
import { Icon } from "@/components/ui/icon";

export default function CoursePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { progress } = useProgress();

  const course = courses.find((c) => c.id === id);

  if (!course) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold mb-2">Курс не найден</h2>
        <Link href="/courses">
          <Button variant="secondary">Вернуться к курсам</Button>
        </Link>
      </div>
    );
  }

  if (!progress) return null;

  const completedCount = course.lessons.filter((l) =>
    progress.completedLessons.includes(l.id)
  ).length;

  const nextLesson = course.lessons.find(
    (l) => !progress.completedLessons.includes(l.id)
  );

  return (
    <div>
      <div className="mb-4">
        <Link href="/courses" className="text-sm text-muted hover:text-foreground transition-colors flex items-center gap-1">
          <Icon name="ArrowLeft" className="w-4 h-4" />
          Все курсы
        </Link>
      </div>

      <div className="flex items-start gap-6 mb-8">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0"
          style={{ backgroundColor: `${course.color}15` }}
        >
          <Icon name={course.icon as any} className="w-8 h-8" style={{ color: course.color }} />
        </div>
        <div className="flex-1">
          <h1 className="text-3xl font-bold tracking-tight mb-2">{course.title}</h1>
          <p className="text-muted text-lg max-w-2xl">{course.description}</p>
          <div className="flex items-center gap-4 mt-4">
            <Badge variant="accent">{course.difficulty}</Badge>
            <span className="text-sm text-muted flex items-center gap-1">
              <Icon name="BookOpen" className="w-4 h-4" />
              {course.lessonsCount} уроков
            </span>
            <span className="text-sm text-muted flex items-center gap-1">
              <Icon name="Clock" className="w-4 h-4" />
              {course.duration}
            </span>
          </div>
        </div>
      </div>

      {/* Progress */}
      <Card className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium">Прогресс курса</span>
          <span className="text-sm text-muted">{completedCount} / {course.lessonsCount}</span>
        </div>
        <ProgressBar value={completedCount} max={course.lessonsCount} size="md" />
        {nextLesson && (
          <div className="mt-4">
            <Link href={`/courses/${course.id}/${nextLesson.id}`}>
              <Button variant="accent" size="sm">
                <Icon name="Play" className="w-4 h-4" />
                {completedCount > 0 ? "Продолжить" : "Начать курс"}
              </Button>
            </Link>
          </div>
        )}
      </Card>

      {/* Lessons List */}
      <h2 className="text-xl font-bold mb-4">Уроки</h2>
      <div className="space-y-3">
        {course.lessons.map((lesson, i) => {
          const isCompleted = progress.completedLessons.includes(lesson.id);
          const isNext = nextLesson?.id === lesson.id;

          return (
            <motion.div
              key={lesson.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <Link href={`/courses/${course.id}/${lesson.id}`}>
                <Card
                  hover
                  padding="sm"
                  className={`flex items-center gap-4 group ${isNext ? "border-accent/50 bg-accent-soft/30" : ""}`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    isCompleted
                      ? "bg-success-soft"
                      : isNext
                        ? "bg-accent-soft"
                        : "bg-surface-alt"
                  }`}>
                    {isCompleted ? (
                      <Icon name="Check" className="w-5 h-5 text-success" />
                    ) : (
                      <span className="text-sm font-bold text-muted">{lesson.order}</span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className={`font-medium ${isCompleted ? "text-muted line-through" : ""}`}>
                      {lesson.title}
                    </h3>
                    <p className="text-sm text-muted truncate">{lesson.description}</p>
                  </div>
                  {isNext && (
                    <Badge variant="accent">Следующий</Badge>
                  )}
                  <Icon name="ChevronRight" className="w-5 h-5 text-muted-light group-hover:text-accent transition-colors shrink-0" />
                </Card>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* Related Skills */}
      {course.relatedSkills.length > 0 && (
        <div className="mt-8">
          <h2 className="text-xl font-bold mb-4">Связанные навыки</h2>
          <div className="flex flex-wrap gap-2">
            {course.relatedSkills.map((skillId) => (
              <Link key={skillId} href="/skills">
                <Badge variant={progress.completedSkills.includes(skillId) ? "success" : "outline"} className="cursor-pointer">
                  {progress.completedSkills.includes(skillId) && <Icon name="Check" className="w-3 h-3" />}
                  {skillId}
                </Badge>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
