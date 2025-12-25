from fastapi import APIRouter, Depends, Header, HTTPException
from typing import List
from app.schemas.calendar import EventCreate, EventUpdate, EventResponse
from sqlalchemy import select 
from app.models.calendar_event import CalendarEvent
from app.db.session import get_db
from sqlalchemy.ext.asyncio import AsyncSession

# =========================
# 仮の verify_token
# =========================
def verify_token(token: str):
    return "dummy_user"

router = APIRouter()

# メモリ上の仮データ
FAKE_EVENTS = []

# ---------- GET: 指定日のイベント取得 ----------
@router.get("/events/{date}", response_model=List[EventResponse])
async def get_events(
    date: str,
    authorization: str = Header(...),
    db: AsyncSession = Depends(get_db)
):
    uid = verify_token(authorization)

    result = await db.execute(
        select(CalendarEvent).where(
            CalendarEvent.user_id == uid,
            CalendarEvent.event_date.like(f"{date}%")
        )
    )

    events = result.scalars().all()
    return events

# ---------- POST: イベント登録 ----------
@router.post("/events", response_model=EventResponse)
async def create_event(
    payload: EventCreate,
    authorization: str = Header(...),
    db: AsyncSession = Depends(get_db)
):
    uid = verify_token(authorization)

    new_event = CalendarEvent(
        user_id=uid,
        event_date=payload.date,
        type=payload.type,
        title=payload.memo  # ←あなたの schema に合わせて調整
    )

    db.add(new_event)
    await db.commit()
    await db.refresh(new_event)

    return new_event

# ---------- PUT: イベント更新 ----------
@router.put("/events/{event_id}", response_model=EventResponse)
async def update_event(
    event_id: int,
    payload: EventUpdate,
    authorization: str = Header(...),
    db: AsyncSession = Depends(get_db)
):
    uid = verify_token(authorization)

    # 1. 該当イベントを取得
    result = await db.execute(
        select(CalendarEvent).where(
            CalendarEvent.id == event_id,
            CalendarEvent.user_id == uid
        )
    )
    event = result.scalars().first()

    if not event:
        raise HTTPException(status_code=404, detail="Event not found")

    # 2. 更新
    if payload.type is not None:
        event.type = payload.type
    if payload.memo is not None:
        event.title = payload.memo

    await db.commit()
    await db.refresh(event)

    return event


# ---------- DELETE: イベント削除 ----------
@router.delete("/events/{event_id}")
async def delete_event(
    event_id: int,
    authorization: str = Header(...),
    db: AsyncSession = Depends(get_db)
):
    uid = verify_token(authorization)

    # 1. 該当イベントを取得
    result = await db.execute(
        select(CalendarEvent).where(
            CalendarEvent.id == event_id,
            CalendarEvent.user_id == uid
        )
    )
    event = result.scalars().first()

    if not event:
        raise HTTPException(status_code=404, detail="Event not found")

    # 2. 削除
    await db.delete(event)
    await db.commit()

    return {"message": "Event deleted"}
