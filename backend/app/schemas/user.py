# app/schemas/user.py

from pydantic import BaseModel

class UserResponse(BaseModel):
    id: int
    uid: str
    email: str | None
    name: str | None

    class Config:
        from_attributes = True