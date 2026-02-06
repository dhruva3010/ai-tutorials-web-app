"use client";

import { use, useState, useEffect } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getModule, getLesson, getAdjacentLessons } from "@/content/modules";
import { getLessonContent } from "@/content/lessonContent";
import { getQuizData } from "@/content/quizData";
import { useProgress } from "@/hooks/useProgress";
import MarkdownRenderer from "@/components/lesson/MarkdownRenderer";
import Quiz from "@/components/lesson/Quiz";
import LessonNavigation from "@/components/lesson/LessonNavigation";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { ArrowLeft, CheckCircle2, BookOpen, Loader2 } from "lucide-react";

export default function LessonPage({
  params,
}: {
  params: Promise<{ moduleSlug: string; lessonSlug: string }>;
}) {
  const { moduleSlug, lessonSlug } = use(params);
  const mod = getModule(moduleSlug);
  const lesson = getLesson(moduleSlug, lessonSlug);
  const { prev, next } = getAdjacentLessons(moduleSlug, lessonSlug);

  const {
    isLessonCompleted,
    getLessonQuizScore,
    completeLesson,
    submitQuizResult,
    loading: progressLoading,
  } = useProgress();

  const [marking, setMarking] = useState(false);

  if (!mod || !lesson) {
    notFound();
  }

  const content = getLessonContent(moduleSlug, lessonSlug);
  const quizQuestions = getQuizData(moduleSlug, lessonSlug);
  const completed = isLessonCompleted(moduleSlug, lessonSlug);
  const quizScore = getLessonQuizScore(moduleSlug, lessonSlug);

  const handleQuizSubmit = async (
    answers: Record<string, number>,
    correct: number,
    total: number,
    score: number
  ) => {
    await submitQuizResult(moduleSlug, lessonSlug, answers, total, correct, score);
  };

  const handleMarkComplete = async () => {
    setMarking(true);
    await completeLesson(moduleSlug, lessonSlug);
    setMarking(false);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <Link
          href={`/modules/${moduleSlug}`}
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          {mod.title}
        </Link>

        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">{lesson.title}</h1>
            <p className="text-muted-foreground mt-1">{lesson.description}</p>
          </div>
          {progressLoading ? (
            <div className="h-6 w-20 bg-muted rounded-full animate-pulse" />
          ) : (
            completed && <Badge variant="success">Completed</Badge>
          )}
        </div>
      </div>

      <MarkdownRenderer content={content} />

      {quizQuestions.length > 0 && (
        <Quiz
          questions={quizQuestions}
          onSubmit={handleQuizSubmit}
          previousScore={quizScore}
        />
      )}

      {progressLoading ? (
        <div className="mt-6 flex justify-center">
          <div className="h-9 w-44 bg-muted rounded-lg animate-pulse" />
        </div>
      ) : (
        !completed && (
          <div className="mt-6 flex justify-center">
            <Button onClick={handleMarkComplete} variant="secondary" disabled={marking}>
              {marking ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4 mr-2" />
                  Mark as Complete
                </>
              )}
            </Button>
          </div>
        )
      )}

      <LessonNavigation moduleSlug={moduleSlug} prev={prev} next={next} />
    </div>
  );
}
