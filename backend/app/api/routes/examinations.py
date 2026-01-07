# app/api/routes/examinations.py
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.db.session import get_db
from app.api.deps import get_current_user
from app.schemas.examination import ExaminationCreate, ExaminationResponse
from app.models.examination import Examination
from app.models.user import User

from pydantic import BaseModel

class ExaminationUpdate(BaseModel):
    memo: str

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


# 一覧取得（Frame12）
@router.get("", response_model=list[ExaminationResponse])
async def list_examinations(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Examination)
        .where(Examination.user_id == current_user.id)
        .order_by(Examination.check_date.desc())
    )
    return result.scalars().all()

# 詳細取得（Frame14）
@router.get("/{exam_id}", response_model=ExaminationResponse)
async def get_examination(
    exam_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Examination).where(
            Examination.id == exam_id,
            Examination.user_id == current_user.id,
        )
    )
    exam = result.scalar_one_or_none()

    if not exam:
        raise HTTPException(status_code=404, detail="Not found")

    return exam

@router.patch("/{exam_id}", response_model=ExaminationResponse)
async def update_examination(
    exam_id: int,
    payload: ExaminationUpdate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Examination).where(
            Examination.id == exam_id,
            Examination.user_id == current_user.id,
        )
    )
    exam = result.scalar_one_or_none()

    if not exam:
        raise HTTPException(status_code=404, detail="Not found")

    exam.memo = payload.memo
    await db.commit()
    await db.refresh(exam)

    return exam