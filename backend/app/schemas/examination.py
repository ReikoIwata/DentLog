from pydantic import BaseModel
from datetime import datetime, date
from typing import Optional

# POST 用（作成時）
class ExaminationCreate(BaseModel):
    storage_path: str
    check_date: date
    memo: Optional[str] = None


# レスポンス用
class ExaminationResponse(BaseModel):
    id: int
    user_id: int
    storage_path: str
    memo: Optional[str]
    check_date: date
    created_at: datetime
    updated_at: Optional[datetime]

    class Config:
        from_attributes = True