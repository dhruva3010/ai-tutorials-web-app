"use client";

import { useEffect, useState, useCallback } from "react";
import { LessonProgress, UserProgress } from "@/lib/types";
import { ensureUser, getAllProgress, markLessonComplete, submitQuiz } from "@/lib/api";

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>({});
  const [loading, setLoading] = useState(true);
  const [ready, setReady] = useState(false);

  const loadProgress = useCallback(async () => {
    try {
      const data = await getAllProgress();
      const mapped: UserProgress = {};
      data.forEach((p: LessonProgress) => {
        if (!mapped[p.module_slug]) mapped[p.module_slug] = {};
        mapped[p.module_slug][p.lesson_slug] = p;
      });
      setProgress(mapped);
    } catch {
      // API might not be running - that's fine, progress will be empty
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const init = async () => {
      try {
        await ensureUser();
        setReady(true);
        await loadProgress();
      } catch {
        setLoading(false);
      }
    };
    init();
  }, [loadProgress]);

  const completeLesson = useCallback(
    async (moduleSlug: string, lessonSlug: string) => {
      if (!ready) return;
      try {
        const updated = await markLessonComplete(moduleSlug, lessonSlug);
        setProgress((prev) => ({
          ...prev,
          [moduleSlug]: {
            ...prev[moduleSlug],
            [lessonSlug]: updated,
          },
        }));
      } catch {
        // silent fail
      }
    },
    [ready]
  );

  const submitQuizResult = useCallback(
    async (
      moduleSlug: string,
      lessonSlug: string,
      answers: Record<string, number>,
      totalQuestions: number,
      correctAnswers: number,
      score: number
    ) => {
      if (!ready) return null;
      try {
        const result = await submitQuiz(
          moduleSlug,
          lessonSlug,
          answers,
          totalQuestions,
          correctAnswers,
          score
        );
        if (result.passed) {
          await loadProgress();
        }
        return result;
      } catch {
        return null;
      }
    },
    [ready, loadProgress]
  );

  const getModuleCompletion = useCallback(
    (moduleSlug: string, totalLessons: number) => {
      const modProgress = progress[moduleSlug] || {};
      const completed = Object.values(modProgress).filter((p) => p.completed).length;
      return { completed, total: totalLessons, percent: totalLessons > 0 ? (completed / totalLessons) * 100 : 0 };
    },
    [progress]
  );

  const isLessonCompleted = useCallback(
    (moduleSlug: string, lessonSlug: string) => {
      return progress[moduleSlug]?.[lessonSlug]?.completed ?? false;
    },
    [progress]
  );

  const getLessonQuizScore = useCallback(
    (moduleSlug: string, lessonSlug: string) => {
      return progress[moduleSlug]?.[lessonSlug]?.quiz_score ?? null;
    },
    [progress]
  );

  return {
    progress,
    loading,
    ready,
    completeLesson,
    submitQuizResult,
    getModuleCompletion,
    isLessonCompleted,
    getLessonQuizScore,
    refresh: loadProgress,
  };
}
