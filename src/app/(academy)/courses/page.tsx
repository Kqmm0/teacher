"use client";

import { useState } from "react";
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
import { CourseCategory, Difficulty } from "@/types";

const categories: { id: CourseCategory | "all"; label: string }[] = [
  { id: "all", label: "Все" },
  { id: "code-core", label: "Код" },
  { id: "react-forge", label: "React" },
  { id: "vibe-coding", label: "Вайбкодинг" },
  { id: "prompt-craft", label: "Промты" },
  { id: "neural-tools", label: "Нейросети" },
  { id: "course-builder", label: "Курсы" },
  { id: "trend-hunter", label: "Тренды" },
];

const difficultyColors: Record<Difficulty, string> = {
  "начинающий": "success",
  "средний": "warning",
  "продвинутый": "accent",
};

export default function CoursesPage() {
  const { progress } = useProgress();
  const [activeCategory, setActiveCategory] = useState<CourseCategory | "all">("all");

  if (!progress) return null;

  const filtered = activeCategory === "all"
    ? courses
    : courses.filter((c) => c.category === activeCategory);

  return (
    <div>
      <PageHeader
        title="Курсы"
        description="Структурированные учебные треки от основ до продвинутых тем"
      />

      {/* Filters */}
      <div className="flex gap-2 mb-8 flex-wrap">
        {categories.map((cat) => (
          <Button
            key={cat.id}
            variant={activeCategory === cat.id ? "accent" : "secondary"}
            size="sm"
            onClick={() => setActiveCategory(cat.id)}
          >
            {cat.label}
          </Button>
        ))}
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((course, i) => {
          const completedCount = course.lessons.filter((l) =>
            progress.completedLessons.includes(l.id)
          ).length;

          return (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link href={`/courses/${course.id}`}>
                <Card hover className="group h-full">
                  <div className="flex items-start gap-4 mb-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                      style={{ backgroundColor: `${course.color}15` }}
                    >
                      <Icon name={course.icon as any} className="w-6 h-6" style={{ color: course.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-lg mb-1">{course.title}</h3>
                      <p className="text-sm text-muted line-clamp-2">{course.description}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 mb-4">
                    <Badge variant={difficultyColors[course.difficulty] as any}>
                      {course.difficulty}
                    </Badge>
                    <span className="text-xs text-muted flex items-center gap-1">
                      <Icon name="BookOpen" className="w-3.5 h-3.5" />
                      {course.lessonsCount} уроков
                    </span>
                    <span className="text-xs text-muted flex items-center gap-1">
                      <Icon name="Clock" className="w-3.5 h-3.5" />
                      {course.duration}
                    </span>
                  </div>

                  <ProgressBar value={completedCount} max={course.lessonsCount} size="sm" />
                  <p className="text-xs text-muted mt-2">
                    {completedCount} / {course.lessonsCount} завершено
                  </p>
                </Card>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
