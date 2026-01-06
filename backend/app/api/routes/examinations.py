# app/api/routes/examinations.py
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.session import get_db
from app.api.deps import get_current_user
from app.schemas.examination import ExaminationCreate, ExaminationResponse
from app.models.examination import Examination
from app.models.user import User

router = APIRouter(prefix="/examinations", tags=["examinations"])

@router.post("", response_model=ExaminationResponse)
async def create_examination(
    payload: ExaminationCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    exam = Examination(
        user_id=current_user.id,
        storage_path=payload.storage_path,
        memo=payload.memo,
        check_date=payload.check_date,
    )

    db.add(exam)
    await db.commit()
    await db.refresh(exam)

    return exam