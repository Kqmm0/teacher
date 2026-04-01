import { UserProgress } from "@/types";
import { skillBranches } from "@/data/skills";

const STORAGE_KEY = "academy-progress";

const defaultProgress: UserProgress = {
  completedLessons: [],
  completedProjects: [],
  unlockedSkills: ["cc-what-is-code"],
  completedSkills: [],
  xp: 0,
  streak: 1,
  currentMission: "Пройди первый урок «Что такое код»",
  level: 1,
};

export function getProgress(): UserProgress {
  if (typeof window === "undefined") return defaultProgress;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return defaultProgress;
    return { ...defaultProgress, ...JSON.parse(stored) };
  } catch {
    return defaultProgress;
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function completeLesson(lessonId: string): UserProgress {
  const progress = getProgress();
  if (progress.completedLessons.includes(lessonId)) return progress;

  progress.completedLessons.push(lessonId);

  // Find skill nodes that depend on this lesson and check if they should be completed
  const allNodes = skillBranches.flatMap((b) => b.nodes);
  for (const node of allNodes) {
    if (node.lessonIds.includes(lessonId)) {
      const allLessonsComplete = node.lessonIds.every((lid) =>
        progress.completedLessons.includes(lid)
      );
      if (allLessonsComplete && !progress.completedSkills.includes(node.id)) {
        progress.completedSkills.push(node.id);
        progress.xp += node.xp;

        // Unlock dependent nodes
        for (const otherNode of allNodes) {
          if (
            otherNode.prerequisites.includes(node.id) &&
            !progress.unlockedSkills.includes(otherNode.id) &&
            otherNode.prerequisites.every((p) =>
              progress.completedSkills.includes(p)
            )
          ) {
            progress.unlockedSkills.push(otherNode.id);
          }
        }
      }
    }
  }

  // Update level (every 500 XP)
  progress.level = Math.floor(progress.xp / 500) + 1;

  // Update mission
  const nextAvailable = allNodes.find(
    (n) =>
      progress.unlockedSkills.includes(n.id) &&
      !progress.completedSkills.includes(n.id)
  );
  if (nextAvailable) {
    progress.currentMission = `Изучи навык «${nextAvailable.title}»`;
  } else {
    progress.currentMission = "Все доступные навыки изучены!";
  }

  saveProgress(progress);
  return progress;
}

export function resetProgress(): UserProgress {
  saveProgress(defaultProgress);
  return defaultProgress;
}

export function getLevelTitle(level: number): string {
  const titles = [
    "Новичок",
    "Ученик",
    "Практик",
    "Знаток",
    "Мастер",
    "Эксперт",
    "Гуру",
    "Легенда",
  ];
  return titles[Math.min(level - 1, titles.length - 1)];
}

export function getXpForNextLevel(xp: number): { current: number; needed: number } {
  const currentLevel = Math.floor(xp / 500);
  return {
    current: xp - currentLevel * 500,
    needed: 500,
  };
}
