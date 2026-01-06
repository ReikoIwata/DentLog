from fastapi import APIRouter, Depends, HTTPException
from fastapi import Security
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from typing import List
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from datetime import datetime, timedelta

from app.api.deps import get_current_user
from app.models.user import User
from app.models.calendar_event import CalendarEvent
from app.schemas.calendar import EventCreate, EventUpdate, EventResponse
from app.db.session import get_db

security = HTTPBearer()

router = APIRouter(
    prefix="/calendar",
    tags=["events"],
)


# ---------- GET: 指定日のイベント取得 ----------
from app.schemas.calendar import EventResponse

@router.get("/events/{date}", response_model=List[EventResponse])
async def get_events(
    date: str,
    credentials: HTTPAuthorizationCredentials = Security(security),
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    start = datetime.fromisoformat(date)
    end = start + timedelta(days=1)

    result = await db.execute(
        select(CalendarEvent).where(
            CalendarEvent.user_id == current_user.id,
            CalendarEvent.event_date >= start,
            CalendarEvent.event_date < end,
        )
    )
    events = result.scalars().all()

    return [
        EventResponse(
            id=e.id,
            user_id=str(e.user_id),
            event_date=e.event_date.isoformat(),
            type=e.type,
            title=e.title,
            memo=getattr(e, "memo", None)  # OptionalなのでDBになくてもOK
        )
        for e in events
    ]

# ---------- POST: イベント登録 ----------
@router.post("/events", response_model=EventResponse)
async def create_event(
    payload: EventCreate,
    credentials: HTTPAuthorizationCredentials = Security(security),
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    new_event = CalendarEvent(
        user_id=current_user.id,
        event_date=datetime.fromisoformat(payload.date),
        type=payload.type,
        title=payload.memo,  # DBにmemoがない場合は title に入れている
    )

    db.add(new_event)
    await db.commit()
    await db.refresh(new_event)

    return EventResponse(
        id=new_event.id,
        user_id=str(new_event.user_id),
        event_date=new_event.event_date.isoformat(),
        type=new_event.type,
        title=new_event.title, 
        memo=new_event.title # ← memoとしても返す（仕様上そうしたいなら）
    )

# ---------- PUT: イベント更新 ----------
@router.put("/events/{event_id}", response_model=EventResponse)
async def update_event(
    event_id: int,
    payload: EventUpdate,
    credentials: HTTPAuthorizationCredentials = Security(security),
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(CalendarEvent).where(
            CalendarEvent.id == event_id, CalendarEvent.user_id == current_user.id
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

    return EventResponse(
        id=event.id,
        user_id=str(event.user_id),
        event_date=event.event_date.isoformat(),
        type=event.type,
        title=event.title,
        memo=getattr(event, "title", None)
    )


# ---------- DELETE: イベント削除 ----------
@router.delete(
    "/events/{event_id}",
)
async def delete_event(
    event_id: int,
    credentials: HTTPAuthorizationCredentials = Security(security),
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(CalendarEvent).where(
            CalendarEvent.id == event_id, CalendarEvent.user_id == current_user.id
        )
    )
    event = result.scalars().first()

    if not event:
        raise HTTPException(status_code=404, detail="Event not found")

    await db.delete(event)
    await db.commit()

    return {"message": "Event deleted"}
