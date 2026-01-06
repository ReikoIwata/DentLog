# backend/app/api/routes/examinations.py
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.session import get_db

router = APIRouter(prefix="/examinations", tags=["examinations"])

@router.post("")
def create_examination(
    payload: dict,
    db: Session = Depends(get_db),
):
    return {"message": "ok"}