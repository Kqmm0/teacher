"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useProgress } from "@/lib/hooks";
import { getLevelTitle, getXpForNextLevel } from "@/lib/progress";
import { courses } from "@/data/courses";
import { skillBranches } from "@/data/skills";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/ui/progress-bar";
import { PageHeader } from "@/components/ui/page-header";
import { Icon } from "@/components/ui/icon";

export default function DashboardPage() {
  const { progress } = useProgress();

  if (!progress) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const xpInfo = getXpForNextLevel(progress.xp);
  const totalLessons = courses.reduce((sum, c) => sum + c.lessonsCount, 0);
  const totalSkills = skillBranches.reduce((sum, b) => sum + b.nodes.length, 0);

  const nextCourse = courses.find((c) =>
    c.lessons.some((l) => !progress.completedLessons.includes(l.id))
  );

  const recentLessons = progress.completedLessons.slice(-3).reverse();

  return (
    <div>
      <PageHeader
        title="Академия"
        description="Твой центр обучения — прогресс, миссии, курсы"
      />

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {[
          {
            icon: "Trophy" as const,
            label: "Уровень",
            value: `${progress.level} — ${getLevelTitle(progress.level)}`,
            color: "#f97316",
          },
          {
            icon: "Zap" as const,
            label: "Опыт",
            value: `${progress.xp} XP`,
            color: "#6366f1",
          },
          {
            icon: "BookOpen" as const,
            label: "Уроки",
            value: `${progress.completedLessons.length} / ${totalLessons}`,
            color: "#3b82f6",
          },
          {
            icon: "Star" as const,
            label: "Навыки",
            value: `${progress.completedSkills.length} / ${totalSkills}`,
            color: "#10b981",
          },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="flex items-center gap-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: `${stat.color}15` }}
              >
                <Icon name={stat.icon} className="w-5 h-5" style={{ color: stat.color }} />
              </div>
              <div>
                <p className="text-xs text-muted">{stat.label}</p>
                <p className="font-semibold text-sm">{stat.value}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Current Mission */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-accent/5 blur-[40px]" />
              <div className="relative">
                <div className="flex items-center gap-2 mb-3">
                  <Icon name="Target" className="w-5 h-5 text-accent" />
                  <span className="text-sm font-medium text-accent">Текущая миссия</span>
                </div>
                <h3 className="text-xl font-bold mb-2">{progress.currentMission}</h3>
                <div className="mt-4">
                  <ProgressBar value={xpInfo.current} max={xpInfo.needed} showLabel size="sm" />
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Continue Learning */}
          {nextCourse && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold flex items-center gap-2">
                    <Icon name="Play" className="w-4 h-4 text-accent" />
                    Продолжить обучение
                  </h3>
                  <Badge variant="accent">{nextCourse.difficulty}</Badge>
                </div>
                <Link href={`/courses/${nextCourse.id}`} className="group">
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-surface-alt hover:bg-accent-soft/50 transition-colors">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${nextCourse.color}15` }}
                    >
                      <Icon name={nextCourse.icon as any} className="w-6 h-6" style={{ color: nextCourse.color }} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">{nextCourse.title}</h4>
                      <p className="text-sm text-muted mt-0.5">
                        {progress.completedLessons.filter((id) =>
                          nextCourse.lessons.some((l) => l.id === id)
                        ).length} / {nextCourse.lessonsCount} уроков
                      </p>
                    </div>
                    <Icon name="ArrowRight" className="w-5 h-5 text-muted group-hover:text-accent transition-colors" />
                  </div>
                </Link>
              </Card>
            </motion.div>
          )}

          {/* Active Tracks */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Icon name="GitBranch" className="w-4 h-4 text-accent" />
                Ветки развития
              </h3>
              <div className="space-y-3">
                {skillBranches.slice(0, 4).map((branch) => {
                  const completed = branch.nodes.filter((n) =>
                    progress.completedSkills.includes(n.id)
                  ).length;
                  return (
                    <Link key={branch.id} href="/skills" className="block group">
                      <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-surface-alt transition-colors">
                        <div
                          className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                          style={{ backgroundColor: `${branch.color}15` }}
                        >
                          <Icon name={branch.icon as any} className="w-4.5 h-4.5" style={{ color: branch.color }} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-medium">{branch.title}</span>
                            <span className="text-xs text-muted">{completed}/{branch.nodes.length}</span>
                          </div>
                          <ProgressBar value={completed} max={branch.nodes.length} size="sm" />
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Sidebar Column */}
        <div className="space-y-6">
          {/* Streak & Level */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-warning/20 to-warning/5 flex items-center justify-center mx-auto mb-3">
                <Icon name="Flame" className="w-8 h-8 text-warning" />
              </div>
              <h3 className="text-3xl font-bold">{progress.streak}</h3>
              <p className="text-sm text-muted">дней подряд</p>
            </Card>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <h3 className="font-semibold mb-3 text-sm">Быстрый доступ</h3>
              <div className="space-y-1.5">
                {[
                  { label: "Промты", href: "/prompts", icon: "MessageSquare" as const },
                  { label: "Проекты", href: "/projects", icon: "FolderOpen" as const },
                  { label: "AI-инструменты", href: "/tools", icon: "Brain" as const },
                  { label: "Тренды", href: "/trends", icon: "TrendingUp" as const },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-muted hover:text-foreground hover:bg-surface-alt transition-colors"
                  >
                    <Icon name={link.icon} className="w-4 h-4" />
                    {link.label}
                  </Link>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Recent Completed */}
          {recentLessons.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card>
                <h3 className="font-semibold mb-3 text-sm">Последние уроки</h3>
                <div className="space-y-2">
                  {recentLessons.map((lessonId) => {
                    const course = courses.find((c) =>
                      c.lessons.some((l) => l.id === lessonId)
                    );
                    const lesson = course?.lessons.find((l) => l.id === lessonId);
                    if (!lesson) return null;
                    return (
                      <div key={lessonId} className="flex items-center gap-2 text-sm">
                        <Icon name="Check" className="w-4 h-4 text-success shrink-0" />
                        <span className="text-muted truncate">{lesson.title}</span>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
