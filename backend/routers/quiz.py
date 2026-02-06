from fastapi import APIRouter, Depends, Header, HTTPException
import aiosqlite
from database import get_db
from models import QuizSubmission, QuizResult

router = APIRouter(prefix="/api/quiz", tags=["quiz"])

PASS_THRESHOLD = 0.7

def get_user_id(x_user_id: str = Header(...)):
    if not x_user_id:
        raise HTTPException(status_code=401, detail="X-User-Id header required")
    return x_user_id

@router.post("/{module_slug}/{lesson_slug}/submit", response_model=QuizResult)
async def submit_quiz(
    module_slug: str,
    lesson_slug: str,
    submission: QuizSubmission,
    user_id: str = Depends(get_user_id),
    db: aiosqlite.Connection = Depends(get_db),
):
    passed = submission.score >= PASS_THRESHOLD

    await db.execute(
        """INSERT INTO quiz_attempts (user_id, module_slug, lesson_slug, score, total_questions, correct_answers, passed)
           VALUES (?, ?, ?, ?, ?, ?, ?)""",
        (user_id, module_slug, lesson_slug, submission.score,
         submission.total_questions, submission.correct_answers, int(passed)),
    )

    if passed:
        await db.execute(
            """INSERT INTO lesson_progress (user_id, module_slug, lesson_slug, completed, quiz_score, quiz_passed)
               VALUES (?, ?, ?, 1, ?, 1)
               ON CONFLICT(user_id, module_slug, lesson_slug)
               DO UPDATE SET quiz_score = MAX(quiz_score, ?), quiz_passed = 1, completed = 1, updated_at = datetime('now')""",
            (user_id, module_slug, lesson_slug, submission.score, submission.score),
        )
    else:
        await db.execute(
            """INSERT INTO lesson_progress (user_id, module_slug, lesson_slug, quiz_score)
               VALUES (?, ?, ?, ?)
               ON CONFLICT(user_id, module_slug, lesson_slug)
               DO UPDATE SET quiz_score = CASE WHEN ? > COALESCE(quiz_score, 0) THEN ? ELSE quiz_score END, updated_at = datetime('now')""",
            (user_id, module_slug, lesson_slug, submission.score, submission.score, submission.score),
        )

    await db.commit()

    cursor = await db.execute(
        "SELECT attempted_at FROM quiz_attempts WHERE user_id = ? AND module_slug = ? AND lesson_slug = ? ORDER BY id DESC LIMIT 1",
        (user_id, module_slug, lesson_slug),
    )
    row = await cursor.fetchone()

    return QuizResult(
        score=submission.score,
        total_questions=submission.total_questions,
        correct_answers=submission.correct_answers,
        passed=passed,
        attempted_at=row[0],
    )

@router.get("/{module_slug}/{lesson_slug}/attempts", response_model=list[QuizResult])
async def get_quiz_attempts(
    module_slug: str,
    lesson_slug: str,
    user_id: str = Depends(get_user_id),
    db: aiosqlite.Connection = Depends(get_db),
):
    cursor = await db.execute(
        """SELECT score, total_questions, correct_answers, passed, attempted_at
           FROM quiz_attempts WHERE user_id = ? AND module_slug = ? AND lesson_slug = ?
           ORDER BY attempted_at DESC""",
        (user_id, module_slug, lesson_slug),
    )
    rows = await cursor.fetchall()
    return [
        QuizResult(
            score=r[0], total_questions=r[1], correct_answers=r[2],
            passed=bool(r[3]), attempted_at=r[4],
        )
        for r in rows
    ]
