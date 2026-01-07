# backend/app/schemas/calendar.py
from pydantic import BaseModel
from typing import Optional


class EventBase(BaseModel):
    date: str # TOME:追加
    type: Optional[str] = None
    # memo: Optional[str] = None
    title: Optional[str] = None


class EventCreate(EventBase):
    event_date: str
    type: str  # "checkup" or "treatment"
    title: str

class EventUpdate(EventBase):
    pass


class EventResponse(BaseModel): #元はEventbase
    id: int
    user_id: str
    event_date: str
    type: str
    title: str # TOME:追加

    class Config:
        orm_mode = True
