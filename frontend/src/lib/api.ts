import { LessonProgress, QuizResult } from "./types";
import { getStoredUserId, setStoredUserId } from "./utils";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

async function fetchWithUser(path: string, options: RequestInit = {}): Promise<Response> {
  const userId = getStoredUserId();
  if (!userId) throw new Error("No user ID found");

  return fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      "X-User-Id": userId,
      ...options.headers,
    },
  });
}

export async function createUser(): Promise<string> {
  const res = await fetch(`${API_URL}/api/user`, { method: "POST" });
  const data = await res.json();
  setStoredUserId(data.id);
  return data.id;
}

export async function ensureUser(): Promise<string> {
  const existing = getStoredUserId();
  if (existing) return existing;
  return createUser();
}

export async function getAllProgress(): Promise<LessonProgress[]> {
  const res = await fetchWithUser("/api/progress");
  if (!res.ok) return [];
  return res.json();
}

export async function getModuleProgress(moduleSlug: string): Promise<LessonProgress[]> {
  const res = await fetchWithUser(`/api/progress/${moduleSlug}`);
  if (!res.ok) return [];
  return res.json();
}

export async function markLessonComplete(
  moduleSlug: string,
  lessonSlug: string
): Promise<LessonProgress> {
  const res = await fetchWithUser(`/api/progress/${moduleSlug}/${lessonSlug}`, {
    method: "PUT",
    body: JSON.stringify({ completed: true }),
  });
  return res.json();
}

export async function submitQuiz(
  moduleSlug: string,
  lessonSlug: string,
  answers: Record<string, number>,
  totalQuestions: number,
  correctAnswers: number,
  score: number
): Promise<QuizResult> {
  const res = await fetchWithUser(`/api/quiz/${moduleSlug}/${lessonSlug}/submit`, {
    method: "POST",
    body: JSON.stringify({
      answers,
      total_questions: totalQuestions,
      correct_answers: correctAnswers,
      score,
    }),
  });
  return res.json();
}

export async function getQuizAttempts(
  moduleSlug: string,
  lessonSlug: string
): Promise<QuizResult[]> {
  const res = await fetchWithUser(`/api/quiz/${moduleSlug}/${lessonSlug}/attempts`);
  if (!res.ok) return [];
  return res.json();
}
