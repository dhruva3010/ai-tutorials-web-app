export interface Module {
  slug: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  lessons: Lesson[];
}

export interface Lesson {
  slug: string;
  title: string;
  description: string;
  order: number;
}

export interface LessonProgress {
  module_slug: string;
  lesson_slug: string;
  completed: boolean;
  quiz_score: number | null;
  quiz_passed: boolean;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizData {
  questions: QuizQuestion[];
}

export interface QuizResult {
  score: number;
  total_questions: number;
  correct_answers: number;
  passed: boolean;
  attempted_at: string;
}

export interface UserProgress {
  [moduleSlug: string]: {
    [lessonSlug: string]: LessonProgress;
  };
}
