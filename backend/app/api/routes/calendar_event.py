from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import HTTPBearer
from typing import List
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user
from app.models.user import User
from app.models.calendar_event import CalendarEvent
from app.schemas.calendar import EventCreate, EventUpdate, EventResponse
from app.db.session import get_db

security = HTTPBearer()

router = APIRouter(
    prefix="/calendar", 
    tags=["events"], 
    dependencies=[Depends(security)] # 🔐 これを追加
)

# ---------- GET: 指定日のイベント取得 ----------
@router.get("/events/{date}",
             response_model=List[EventResponse],
              dependencies=[Depends(security)]
             )
async def get_events(
    date: str,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(CalendarEvent).where(
            CalendarEvent.user_id == current_user.id,
            CalendarEvent.event_date.like(f"{date}%")
        )
    )
    return result.scalars().all()


# ---------- POST: イベント登録 ----------
@router.post("/events", 
             response_model=EventResponse,
              dependencies=[Depends(security)]
             )
async def create_event(
    payload: EventCreate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    new_event = CalendarEvent(
        user_id=current_user.id,
        event_date=payload.date,
        type=payload.type,
        title=payload.memo,
    )

    db.add(new_event)
    await db.commit()
    await db.refresh(new_event)

    return new_event


# ---------- PUT: イベント更新 ----------
@router.put("/events/{event_id}", 
            response_model=EventResponse,
            dependencies=[Depends(security)]
            )
async def update_event(
    event_id: int,
    payload: EventUpdate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(CalendarEvent).where(
            CalendarEvent.id == event_id,
            CalendarEvent.user_id == current_user.id
        )
    )
    event = result.scalars().first()

    if not event:
        raise HTTPException(status_code=404, detail="Event not found")

    if payload.type is not None:
        event.type = payload.type
    if payload.memo is not None:
        event.title = payload.memo

    await db.commit()
    await db.refresh(event)

    return event


# ---------- DELETE: イベント削除 ----------
@router.delete("/events/{event_id}",
               dependencies=[Depends(security)]
               )
async def delete_event(
    event_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(CalendarEvent).where(
            CalendarEvent.id == event_id,
            CalendarEvent.user_id == current_user.id
        )
    )
    event = result.scalars().first()

    if not event:
        raise HTTPException(status_code=404, detail="Event not found")

    await db.delete(event)
    await db.commit()

    return {"message": "Event deleted"}
