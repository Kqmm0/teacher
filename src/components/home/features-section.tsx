"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Icon, type IconName } from "@/components/ui/icon";

interface Feature {
  icon: IconName;
  title: string;
  description: string;
  color: string;
}

const features: Feature[] = [
  {
    icon: "Code2",
    title: "Основы кода",
    description: "JavaScript с нуля: переменные, функции, массивы, объекты. Понятно и по существу.",
    color: "#6366f1",
  },
  {
    icon: "Layers",
    title: "React & Next.js",
    description: "Создание интерфейсов с компонентами, состоянием и навигацией.",
    color: "#3b82f6",
  },
  {
    icon: "Sparkles",
    title: "Вайбкодинг",
    description: "Создание сайтов через Claude Code — от идеи до работающего проекта.",
    color: "#8b5cf6",
  },
  {
    icon: "MessageSquare",
    title: "Промт-инжиниринг",
    description: "Искусство формулировать запросы к AI для максимального результата.",
    color: "#ec4899",
  },
  {
    icon: "Brain",
    title: "Нейросети",
    description: "Обзор AI-инструментов: что использовать, для чего и как.",
    color: "#14b8a6",
  },
  {
    icon: "GraduationCap",
    title: "Создание курсов",
    description: "Проектирование и генерация собственных обучающих материалов с AI.",
    color: "#f97316",
  },
];

export function FeaturesSection() {
  return (
    <section className="mt-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-10"
      >
        <h2 className="text-3xl font-bold tracking-tight">С чего начать</h2>
        <p className="text-muted mt-2 text-lg">Семь направлений для развития</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {features.map((feature, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
          >
            <Card hover className="h-full group">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: `${feature.color}15` }}
              >
                <Icon name={feature.icon} className="w-5 h-5" style={{ color: feature.color }} />
              </div>
              <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{feature.description}</p>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
