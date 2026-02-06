from fastapi import APIRouter, Depends, Header, HTTPException
import aiosqlite
from database import get_db
from models import LessonProgressResponse, LessonCompleteRequest

router = APIRouter(prefix="/api/progress", tags=["progress"])

def get_user_id(x_user_id: str = Header(...)):
    if not x_user_id:
        raise HTTPException(status_code=401, detail="X-User-Id header required")
    return x_user_id

@router.get("", response_model=list[LessonProgressResponse])
async def get_all_progress(
    user_id: str = Depends(get_user_id),
    db: aiosqlite.Connection = Depends(get_db),
):
    cursor = await db.execute(
        "SELECT module_slug, lesson_slug, completed, quiz_score, quiz_passed FROM lesson_progress WHERE user_id = ?",
        (user_id,),
    )
    rows = await cursor.fetchall()
    return [
        LessonProgressResponse(
            module_slug=r[0], lesson_slug=r[1], completed=bool(r[2]),
            quiz_score=r[3], quiz_passed=bool(r[4]),
        )
        for r in rows
    ]

@router.get("/{module_slug}", response_model=list[LessonProgressResponse])
async def get_module_progress(
    module_slug: str,
    user_id: str = Depends(get_user_id),
    db: aiosqlite.Connection = Depends(get_db),
):
    cursor = await db.execute(
        "SELECT module_slug, lesson_slug, completed, quiz_score, quiz_passed FROM lesson_progress WHERE user_id = ? AND module_slug = ?",
        (user_id, module_slug),
    )
    rows = await cursor.fetchall()
    return [
        LessonProgressResponse(
            module_slug=r[0], lesson_slug=r[1], completed=bool(r[2]),
            quiz_score=r[3], quiz_passed=bool(r[4]),
        )
        for r in rows
    ]

@router.put("/{module_slug}/{lesson_slug}", response_model=LessonProgressResponse)
async def update_lesson_progress(
    module_slug: str,
    lesson_slug: str,
    body: LessonCompleteRequest,
    user_id: str = Depends(get_user_id),
    db: aiosqlite.Connection = Depends(get_db),
):
    await db.execute(
        """INSERT INTO lesson_progress (user_id, module_slug, lesson_slug, completed)
           VALUES (?, ?, ?, ?)
           ON CONFLICT(user_id, module_slug, lesson_slug)
           DO UPDATE SET completed = ?, updated_at = datetime('now')""",
        (user_id, module_slug, lesson_slug, int(body.completed), int(body.completed)),
    )
    await db.commit()
    cursor = await db.execute(
        "SELECT module_slug, lesson_slug, completed, quiz_score, quiz_passed FROM lesson_progress WHERE user_id = ? AND module_slug = ? AND lesson_slug = ?",
        (user_id, module_slug, lesson_slug),
    )
    row = await cursor.fetchone()
    return LessonProgressResponse(
        module_slug=row[0], lesson_slug=row[1], completed=bool(row[2]),
        quiz_score=row[3], quiz_passed=bool(row[4]),
    )
