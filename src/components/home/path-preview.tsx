"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { courses } from "@/data/courses";

export function PathPreview() {
  const previewCourses = courses.slice(0, 4);

  return (
    <section className="mt-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex items-end justify-between mb-8"
      >
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Учебные треки</h2>
          <p className="text-muted mt-2 text-lg">Структурированное обучение от основ к проектам</p>
        </div>
        <Link href="/courses">
          <Button variant="ghost" size="sm">
            Все курсы
            <Icon name="ArrowRight" className="w-4 h-4" />
          </Button>
        </Link>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {previewCourses.map((course, i) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <Link href={`/courses/${course.id}`}>
              <Card hover className="group flex gap-5 items-start">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${course.color}15` }}
                >
                  <Icon name={course.icon as any} className="w-6 h-6" style={{ color: course.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold truncate">{course.title}</h3>
                  </div>
                  <p className="text-sm text-muted line-clamp-2 mb-3">{course.description}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-light">
                    <span className="flex items-center gap-1">
                      <Icon name="BookOpen" className="w-3.5 h-3.5" />
                      {course.lessonsCount} уроков
                    </span>
                    <span className="flex items-center gap-1">
                      <Icon name="Clock" className="w-3.5 h-3.5" />
                      {course.duration}
                    </span>
                  </div>
                </div>
                <Icon name="ChevronRight" className="w-5 h-5 text-muted-light group-hover:text-accent transition-colors shrink-0" />
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
