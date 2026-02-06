from pydantic import BaseModel

class UserResponse(BaseModel):
    id: str
    created_at: str

class LessonProgressResponse(BaseModel):
    module_slug: str
    lesson_slug: str
    completed: bool
    quiz_score: float | None
    quiz_passed: bool

class LessonCompleteRequest(BaseModel):
    completed: bool = True

class QuizSubmission(BaseModel):
    answers: dict[str, int]  # question_id -> selected_option_index
    total_questions: int
    correct_answers: int
    score: float

class QuizResult(BaseModel):
    score: float
    total_questions: int
    correct_answers: int
    passed: bool
    attempted_at: str

class HealthResponse(BaseModel):
    status: str
    version: str
