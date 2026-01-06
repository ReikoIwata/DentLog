# backend/app/schemas/calendar.py
from pydantic import BaseModel
from typing import Optional


class EventBase(BaseModel):
    type: Optional[str] = None
    memo: Optional[str] = None
    title: Optional[str] = None

class EventCreate(EventBase):
    event_date: str
    type: str  # "checkup" or "treatment"
    title: str

class EventUpdate(EventBase):
    pass


class EventResponse(EventBase):
    id: int
    user_id: str
    event_date: str
    type: str

    class Config:
        orm_mode = True
