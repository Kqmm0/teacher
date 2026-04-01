"use client";

import { useState, useEffect, useCallback } from "react";
import { UserProgress } from "@/types";
import { getProgress, saveProgress, completeLesson as completeLessonAction } from "./progress";

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress | null>(null);

  useEffect(() => {
    setProgress(getProgress());
  }, []);

  const completeLesson = useCallback((lessonId: string) => {
    const updated = completeLessonAction(lessonId);
    setProgress({ ...updated });
    return updated;
  }, []);

  const updateProgress = useCallback((partial: Partial<UserProgress>) => {
    const current = getProgress();
    const updated = { ...current, ...partial };
    saveProgress(updated);
    setProgress(updated);
    return updated;
  }, []);

  return { progress, completeLesson, updateProgress };
}

export function useCopyToClipboard() {
  const [copied, setCopied] = useState(false);

  const copy = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
      const textarea = document.createElement("textarea");
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, []);

  return { copied, copy };
}
