from fastapi import APIRouter, Depends, Header, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional, List

from app.db.session import get_db
from app.db.models.event import Event
from app.api.deps.auth import verify_token

router = APIRouter()


# ---------- Pydantic Schemas ----------
class EventCreate(BaseModel):
    date: str
    type: str  # "checkup" or "treatment"
    memo: Optional[str] = None


class EventUpdate(BaseModel):
    type: Optional[str] = None
    memo: Optional[str] = None


# ---------- GET: 指定日のイベント取得 ----------
@router.get("/events/{date}", response_model=List[EventCreate])
def get_events(
    date: str,
    authorization: str = Header(...),
    db: Session = Depends(get_db)
):
    uid = verify_token(authorization)

    events = db.query(Event).filter(
        Event.user_id == uid,
        Event.date == date
    ).all()

    return events


# ---------- POST: イベント登録 ----------
@router.post("/events")
def create_event(
    payload: EventCreate,
    authorization: str = Header(...),
    db: Session = Depends(get_db)
):
    uid = verify_token(authorization)

    new_event = Event(
        user_id=uid,
        date=payload.date,
        type=payload.type,
        memo=payload.memo
    )

    db.add(new_event)
    db.commit()
    db.refresh(new_event)

    return {"message": "Event created", "event": new_event}


# ---------- PUT: イベント更新 ----------
@router.put("/events/{event_id}")
def update_event(
    event_id: int,
    payload: EventUpdate,
    authorization: str = Header(...),
    db: Session = Depends(get_db)
):
    uid = verify_token(authorization)

    event = db.query(Event).filter(
        Event.id == event_id,
        Event.user_id == uid
    ).first()

    if not event:
        raise HTTPException(status_code=404, detail="Event not found")

    if payload.type is not None:
        event.type = payload.type
    if payload.memo is not None:
        event.memo = payload.memo

    db.commit()
    db.refresh(event)

    return {"message": "Event updated", "event": event}


# ---------- DELETE: イベント削除 ----------
@router.delete("/events/{event_id}")
def delete_event(
    event_id: int,
    authorization: str = Header(...),
    db: Session = Depends(get_db)
):
    uid = verify_token(authorization)

    event = db.query(Event).filter(
        Event.id == event_id,
        Event.user_id == uid
    ).first()

    if not event:
        raise HTTPException(status_code=404, detail="Event not found")

    db.delete(event)
    db.commit()

    return {"message": "Event deleted"}
