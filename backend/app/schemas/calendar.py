# backend/app/schemas/calendar.py 
from pydantic import BaseModel 
from typing import Optional 

class EventBase(BaseModel): 
    type: Optional[str] = None 
    memo: Optional[str] = None

class EventCreate(EventBase):
    date: str
    type: str  # "checkup" or "treatment"

class EventUpdate(EventBase):
    pass

class EventResponse(EventBase): 
    id: int 
    user_id: str 
    date: str 
    type: str 
    memo: str
    
    class Config: 
        orm_mode = True