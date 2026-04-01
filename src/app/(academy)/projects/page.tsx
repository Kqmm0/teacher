"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/ui/page-header";
import { Icon } from "@/components/ui/icon";
import { Difficulty } from "@/types";

const difficultyFilter: { id: Difficulty | "all"; label: string }[] = [
  { id: "all", label: "Все" },
  { id: "начинающий", label: "Начинающий" },
  { id: "средний", label: "Средний" },
  { id: "продвинутый", label: "Продвинутый" },
];

const difficultyBadge: Record<Difficulty, "success" | "warning" | "accent"> = {
  "начинающий": "success",
  "средний": "warning",
  "продвинутый": "accent",
};

export default function ProjectsPage() {
  const [filter, setFilter] = useState<Difficulty | "all">("all");

  const filtered = filter === "all"
    ? projects
    : projects.filter((p) => p.difficulty === filter);

  return (
    <div>
      <PageHeader
        title="Project Lab"
        description="Практические проекты для закрепления навыков — от простых до продвинутых"
      />

      <div className="flex gap-2 mb-8 flex-wrap">
        {difficultyFilter.map((f) => (
          <Button
            key={f.id}
            variant={filter === f.id ? "accent" : "secondary"}
            size="sm"
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Link href={`/projects/${project.id}`}>
              <Card hover className="group h-full">
                <div className="flex items-center justify-between mb-3">
                  <Badge variant={difficultyBadge[project.difficulty]}>{project.difficulty}</Badge>
                  <span className="text-xs text-muted flex items-center gap-1">
                    <Icon name="Clock" className="w-3.5 h-3.5" />
                    {project.estimatedTime}
                  </span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{project.title}</h3>
                <p className="text-sm text-muted mb-4 line-clamp-2">{project.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="outline">{tag}</Badge>
                    ))}
                  </div>
                  <span className="text-xs text-muted">{project.steps.length} шагов</span>
                </div>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
