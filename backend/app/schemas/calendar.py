# backend/app/schemas/calendar.py
from pydantic import BaseModel
from typing import Optional


class EventBase(BaseModel):
    date: str
    type: Optional[str] = None
    title: Optional[str] = None


class EventCreate(BaseModel):
    date: str #dateに統一
    type: str  # "checkup" or "treatment"
    title: str

class EventUpdate(EventBase):
    type: str | None = None #追加
    title: str | None = None #追加


class EventResponse(BaseModel): #元はEventbase
    id: int
    user_id: str
    date: str # dateに統一
    type: str
    title: str 

    model_config = {
        "from_attributes": True
    }