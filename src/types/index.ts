export type SkillStatus = "locked" | "available" | "completed";
export type Difficulty = "начинающий" | "средний" | "продвинутый";
export type CourseCategory = "code-core" | "react-forge" | "vibe-coding" | "prompt-craft" | "neural-tools" | "course-builder" | "trend-hunter";

export interface SkillNode {
  id: string;
  title: string;
  description: string;
  branch: CourseCategory;
  status: SkillStatus;
  x: number;
  y: number;
  prerequisites: string[];
  lessonIds: string[];
  xp: number;
}

export interface SkillBranch {
  id: CourseCategory;
  title: string;
  description: string;
  icon: string;
  color: string;
  nodes: SkillNode[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: CourseCategory;
  difficulty: Difficulty;
  lessonsCount: number;
  completedLessons: number;
  duration: string;
  icon: string;
  color: string;
  lessons: Lesson[];
  relatedSkills: string[];
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  description: string;
  order: number;
  completed: boolean;
  theory: string;
  example: string;
  practice: string;
  challenge: string;
  relatedTopics: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  category: CourseCategory;
  steps: ProjectStep[];
  tags: string[];
  estimatedTime: string;
  completed: boolean;
}

export interface ProjectStep {
  id: string;
  title: string;
  description: string;
  completed: boolean;
}

export interface PromptTemplate {
  id: string;
  title: string;
  description: string;
  category: string;
  template: string;
  tags: string[];
  useCase: string;
}

export interface AITool {
  id: string;
  title: string;
  description: string;
  purpose: string;
  tags: ("для кода" | "для учёбы" | "для ресёрча" | "для генерации")[];
  url: string;
  icon: string;
}

export interface AITrend {
  id: string;
  title: string;
  description: string;
  importance: string;
  application: string;
  date: string;
  tags: string[];
}

export interface UserProgress {
  completedLessons: string[];
  completedProjects: string[];
  unlockedSkills: string[];
  completedSkills: string[];
  xp: number;
  streak: number;
  currentMission: string;
  level: number;
}
