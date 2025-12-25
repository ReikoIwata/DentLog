# backend/app/crud/calendar.py
from sqlalchemy.orm import Session
from app.db.models.event import Event
from app.schemas.calendar import EventCreate, EventUpdate

def get_events_by_date(db: Session, user_id: int, date: str):
    return db.query(Event).filter(
        Event.user_id == user_id,
        Event.date == date
    ).all()

def create_event(db: Session, user_id: int, payload: EventCreate):
    new_event = Event(
        user_id=user_id,
        date=payload.date,
        type=payload.type,
        memo=payload.memo
    )
    db.add(new_event)
    db.commit()
    db.refresh(new_event)
    return new_event

def get_event_by_id(db: Session, event_id: int, user_id: int):
    return db.query(Event).filter(
        Event.id == event_id,
        Event.user_id == user_id
    ).first()

def update_event(db: Session, event, payload: EventUpdate):
    if payload.type is not None:
        event.type = payload.type
    if payload.memo is not None:
        event.memo = payload.memo

    db.commit()
    db.refresh(event)
    return event

def delete_event(db: Session, event):
    db.delete(event)
    db.commit()
