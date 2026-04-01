"use client";

import { use } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/ui/progress-bar";
import { Icon } from "@/components/ui/icon";

export default function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold mb-2">Проект не найден</h2>
        <Link href="/projects"><Button variant="secondary">Назад к проектам</Button></Link>
      </div>
    );
  }

  const completedSteps = project.steps.filter((s) => s.completed).length;

  return (
    <div>
      <div className="mb-4">
        <Link href="/projects" className="text-sm text-muted hover:text-foreground transition-colors flex items-center gap-1">
          <Icon name="ArrowLeft" className="w-4 h-4" />
          Все проекты
        </Link>
      </div>

      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <Badge variant="accent">{project.difficulty}</Badge>
          <span className="text-sm text-muted flex items-center gap-1">
            <Icon name="Clock" className="w-4 h-4" />
            {project.estimatedTime}
          </span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">{project.title}</h1>
        <p className="text-muted text-lg max-w-2xl">{project.description}</p>
        <div className="flex flex-wrap gap-2 mt-4">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="outline">{tag}</Badge>
          ))}
        </div>
      </div>

      <Card className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium">Прогресс проекта</span>
          <span className="text-sm text-muted">{completedSteps} / {project.steps.length}</span>
        </div>
        <ProgressBar value={completedSteps} max={project.steps.length} size="md" />
      </Card>

      <h2 className="text-xl font-bold mb-4">Шаги</h2>
      <div className="space-y-3">
        {project.steps.map((step, i) => (
          <motion.div
            key={step.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card padding="sm" className="flex items-start gap-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                step.completed ? "bg-success-soft" : "bg-surface-alt"
              }`}>
                {step.completed ? (
                  <Icon name="Check" className="w-5 h-5 text-success" />
                ) : (
                  <span className="text-sm font-bold text-muted">{i + 1}</span>
                )}
              </div>
              <div>
                <h3 className={`font-medium ${step.completed ? "text-muted line-through" : ""}`}>
                  {step.title}
                </h3>
                <p className="text-sm text-muted mt-0.5">{step.description}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
