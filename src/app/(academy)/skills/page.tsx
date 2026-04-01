"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useProgress } from "@/lib/hooks";
import { skillBranches } from "@/data/skills";
import { courses } from "@/data/courses";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/ui/page-header";
import { Icon } from "@/components/ui/icon";
import { SkillNode, CourseCategory } from "@/types";
import Link from "next/link";

export default function SkillsPage() {
  const { progress } = useProgress();
  const [activeBranch, setActiveBranch] = useState<CourseCategory | "all">("all");
  const [selectedNode, setSelectedNode] = useState<SkillNode | null>(null);

  if (!progress) return null;

  const filteredBranches = activeBranch === "all"
    ? skillBranches
    : skillBranches.filter((b) => b.id === activeBranch);

  function getNodeStatus(node: SkillNode) {
    if (progress!.completedSkills.includes(node.id)) return "completed";
    if (progress!.unlockedSkills.includes(node.id)) return "available";
    return "locked";
  }

  return (
    <div>
      <PageHeader
        title="Дерево навыков"
        description="Визуальная карта твоего развития. Открывай новые навыки, завершая уроки."
      />

      {/* Branch filters */}
      <div className="flex gap-2 mb-8 flex-wrap">
        <Button
          variant={activeBranch === "all" ? "accent" : "secondary"}
          size="sm"
          onClick={() => setActiveBranch("all")}
        >
          Все ветки
        </Button>
        {skillBranches.map((branch) => (
          <Button
            key={branch.id}
            variant={activeBranch === branch.id ? "accent" : "secondary"}
            size="sm"
            onClick={() => setActiveBranch(branch.id)}
          >
            <Icon name={branch.icon as any} className="w-3.5 h-3.5" />
            {branch.title}
          </Button>
        ))}
      </div>

      {/* Skill Tree */}
      <div className="space-y-10">
        {filteredBranches.map((branch) => (
          <motion.div
            key={branch.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: `${branch.color}15` }}
              >
                <Icon name={branch.icon as any} className="w-4 h-4" style={{ color: branch.color }} />
              </div>
              <div>
                <h3 className="font-bold text-lg">{branch.title}</h3>
                <p className="text-sm text-muted">{branch.description}</p>
              </div>
            </div>

            {/* Nodes grid */}
            <div className="relative">
              {/* Connection lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
                {branch.nodes.map((node) =>
                  node.prerequisites
                    .filter((pId) => branch.nodes.some((n) => n.id === pId))
                    .map((prereqId) => {
                      const prereq = branch.nodes.find((n) => n.id === prereqId)!;
                      const fromX = prereq.x * 160 + 70;
                      const fromY = (prereq.y + 1) * 80 + 30;
                      const toX = node.x * 160 + 70;
                      const toY = (node.y + 1) * 80 + 30;
                      const isActive = progress!.completedSkills.includes(prereqId);
                      return (
                        <line
                          key={`${prereqId}-${node.id}`}
                          x1={fromX}
                          y1={fromY}
                          x2={toX}
                          y2={toY}
                          className={isActive ? "skill-line-active" : "skill-line"}
                          strokeDasharray={isActive ? "none" : "4 4"}
                        />
                      );
                    })
                )}
              </svg>

              {/* Nodes */}
              <div className="relative flex flex-wrap gap-3" style={{ minHeight: 180, zIndex: 1 }}>
                {branch.nodes.map((node, i) => {
                  const status = getNodeStatus(node);
                  return (
                    <motion.button
                      key={node.id}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.05 }}
                      onClick={() => setSelectedNode(node)}
                      className={`
                        relative px-5 py-3 rounded-xl border-2 transition-all duration-200 text-left cursor-pointer
                        ${status === "completed"
                          ? "border-success bg-success-soft hover:shadow-md"
                          : status === "available"
                            ? "border-accent bg-accent-soft hover:shadow-md hover:border-accent-light"
                            : "border-border-light bg-surface-alt opacity-60 cursor-default"
                        }
                      `}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        {status === "completed" && <Icon name="Check" className="w-4 h-4 text-success" />}
                        {status === "available" && <Icon name="Unlock" className="w-4 h-4 text-accent" />}
                        {status === "locked" && <Icon name="Lock" className="w-4 h-4 text-locked" />}
                        <span className="font-medium text-sm">{node.title}</span>
                      </div>
                      <p className="text-xs text-muted">{node.description}</p>
                      <div className="mt-2 flex items-center gap-2">
                        <Badge variant={status === "completed" ? "success" : status === "available" ? "accent" : "locked"}>
                          {node.xp} XP
                        </Badge>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Node Details Drawer */}
      <AnimatePresence>
        {selectedNode && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/20 z-40"
              onClick={() => setSelectedNode(null)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 bottom-0 w-96 bg-surface border-l border-border-light z-50 p-6 overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">{selectedNode.title}</h2>
                <Button variant="ghost" size="sm" onClick={() => setSelectedNode(null)}>
                  <Icon name="X" className="w-4 h-4" />
                </Button>
              </div>

              <p className="text-muted mb-4">{selectedNode.description}</p>

              <div className="flex items-center gap-3 mb-6">
                <Badge variant={getNodeStatus(selectedNode) === "completed" ? "success" : getNodeStatus(selectedNode) === "available" ? "accent" : "locked"}>
                  {getNodeStatus(selectedNode) === "completed" ? "Завершён" : getNodeStatus(selectedNode) === "available" ? "Доступен" : "Заблокирован"}
                </Badge>
                <Badge variant="outline">{selectedNode.xp} XP</Badge>
              </div>

              {selectedNode.prerequisites.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-sm font-medium mb-2">Требования:</h4>
                  <div className="space-y-1">
                    {selectedNode.prerequisites.map((pId) => {
                      const prereqNode = skillBranches.flatMap((b) => b.nodes).find((n) => n.id === pId);
                      return (
                        <div key={pId} className="flex items-center gap-2 text-sm">
                          {progress!.completedSkills.includes(pId) ? (
                            <Icon name="Check" className="w-4 h-4 text-success" />
                          ) : (
                            <Icon name="Lock" className="w-4 h-4 text-muted" />
                          )}
                          <span className={progress!.completedSkills.includes(pId) ? "text-muted line-through" : ""}>
                            {prereqNode?.title || pId}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Related lessons */}
              <div>
                <h4 className="text-sm font-medium mb-2">Уроки:</h4>
                <div className="space-y-2">
                  {selectedNode.lessonIds.map((lessonId) => {
                    const course = courses.find((c) => c.lessons.some((l) => l.id === lessonId));
                    const lesson = course?.lessons.find((l) => l.id === lessonId);
                    if (!lesson || !course) return null;
                    const isCompleted = progress!.completedLessons.includes(lessonId);
                    return (
                      <Link
                        key={lessonId}
                        href={`/courses/${course.id}/${lessonId}`}
                        className="flex items-center gap-3 p-3 rounded-xl bg-surface-alt hover:bg-accent-soft/50 transition-colors"
                      >
                        {isCompleted ? (
                          <Icon name="Check" className="w-4 h-4 text-success" />
                        ) : (
                          <Icon name="Play" className="w-4 h-4 text-accent" />
                        )}
                        <div>
                          <p className="text-sm font-medium">{lesson.title}</p>
                          <p className="text-xs text-muted">{course.title}</p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
