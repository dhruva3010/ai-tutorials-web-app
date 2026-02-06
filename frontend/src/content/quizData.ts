import { QuizQuestion } from "@/lib/types";
import { quizzes as aiQuizzes } from "./ai-fundamentals/quizzes";
import { quizzes as ragQuizzes } from "./rag/quizzes";
import { quizzes as llmQuizzes } from "./local-llm/quizzes";
import { quizzes as promptQuizzes } from "./prompt-engineering/quizzes";

const allQuizzes: Record<string, Record<string, QuizQuestion[]>> = {
  "ai-fundamentals": aiQuizzes,
  rag: ragQuizzes,
  "local-llm": llmQuizzes,
  "prompt-engineering": promptQuizzes,
};

export function getQuizData(moduleSlug: string, lessonSlug: string): QuizQuestion[] {
  return allQuizzes[moduleSlug]?.[lessonSlug] ?? [];
}
