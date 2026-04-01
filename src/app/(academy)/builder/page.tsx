"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/ui/page-header";
import { Icon } from "@/components/ui/icon";

interface GeneratedModule {
  title: string;
  lessons: string[];
}

const mockGeneratedCourse: GeneratedModule[] = [
  {
    title: "Введение и основы",
    lessons: ["Что такое и зачем нужно", "Ключевые концепции", "Первые шаги", "Настройка окружения"],
  },
  {
    title: "Базовые навыки",
    lessons: ["Основной инструментарий", "Первый практический пример", "Частые ошибки", "Лучшие практики"],
  },
  {
    title: "Продвинутые техники",
    lessons: ["Углублённое понимание", "Оптимизация", "Интеграция с другими инструментами", "Реальный кейс"],
  },
  {
    title: "Проект",
    lessons: ["Планирование проекта", "Реализация MVP", "Тестирование и рефакторинг", "Презентация результата"],
  },
];

export default function BuilderPage() {
  const [topic, setTopic] = useState("");
  const [level, setLevel] = useState("начинающий");
  const [goal, setGoal] = useState("");
  const [generated, setGenerated] = useState(false);

  function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    if (topic.trim()) {
      setGenerated(true);
    }
  }

  return (
    <div>
      <PageHeader
        title="Конструктор курсов"
        description="Создай структуру собственного курса с помощью AI — укажи тему, уровень и цель"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Form */}
        <div>
          <Card>
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Icon name="Sparkles" className="w-5 h-5 text-accent" />
              Параметры курса
            </h2>
            <form onSubmit={handleGenerate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1.5">Тема курса</label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Например: Основы Python"
                  className="w-full px-4 py-2.5 rounded-xl border border-border bg-surface-alt text-foreground placeholder:text-muted-light focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Уровень</label>
                <div className="flex gap-2">
                  {["начинающий", "средний", "продвинутый"].map((l) => (
                    <Button
                      key={l}
                      type="button"
                      variant={level === l ? "accent" : "secondary"}
                      size="sm"
                      onClick={() => setLevel(l)}
                    >
                      {l}
                    </Button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Цель обучения</label>
                <textarea
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  placeholder="Что студент должен уметь после прохождения курса?"
                  rows={3}
                  className="w-full px-4 py-2.5 rounded-xl border border-border bg-surface-alt text-foreground placeholder:text-muted-light focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all resize-none"
                />
              </div>
              <Button type="submit" variant="accent" className="w-full">
                <Icon name="Sparkles" className="w-4 h-4" />
                Сгенерировать структуру
              </Button>
            </form>
          </Card>
        </div>

        {/* Generated Result */}
        <div>
          {generated ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-lg font-semibold">{topic || "Новый курс"}</h2>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="accent">{level}</Badge>
                      <span className="text-xs text-muted">{mockGeneratedCourse.length} модулей</span>
                    </div>
                  </div>
                  <Icon name="Check" className="w-5 h-5 text-success" />
                </div>

                <div className="space-y-4">
                  {mockGeneratedCourse.map((module, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="border border-border-light rounded-xl p-4"
                    >
                      <h3 className="font-medium mb-2 flex items-center gap-2">
                        <span className="w-6 h-6 rounded-lg bg-accent-soft text-accent text-xs font-bold flex items-center justify-center">
                          {i + 1}
                        </span>
                        {module.title}
                      </h3>
                      <div className="space-y-1.5 ml-8">
                        {module.lessons.map((lesson, j) => (
                          <div key={j} className="flex items-center gap-2 text-sm text-muted">
                            <div className="w-1.5 h-1.5 rounded-full bg-border" />
                            {lesson}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-6 pt-4 border-t border-border-light">
                  <p className="text-xs text-muted-light text-center">
                    Это mock-генерация. В будущем здесь будет реальный AI-генератор структуры курса.
                  </p>
                </div>
              </Card>
            </motion.div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center py-20">
              <div className="w-16 h-16 rounded-2xl bg-accent-soft flex items-center justify-center mb-4">
                <Icon name="GraduationCap" className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Создай свой курс</h3>
              <p className="text-muted text-sm max-w-xs">
                Заполни параметры слева и нажми кнопку генерации, чтобы получить структуру курса.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
