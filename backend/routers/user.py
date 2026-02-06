import uuid
from fastapi import APIRouter, Depends
import aiosqlite
from database import get_db
from models import UserResponse

router = APIRouter(prefix="/api/user", tags=["user"])

@router.post("", response_model=UserResponse)
async def create_user(db: aiosqlite.Connection = Depends(get_db)):
    user_id = str(uuid.uuid4())
    await db.execute("INSERT INTO users (id) VALUES (?)", (user_id,))
    await db.commit()
    cursor = await db.execute("SELECT id, created_at FROM users WHERE id = ?", (user_id,))
    row = await cursor.fetchone()
    return UserResponse(id=row[0], created_at=row[1])
