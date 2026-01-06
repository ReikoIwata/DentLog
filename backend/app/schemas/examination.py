from pydantic import BaseModel
from datetime import datetime, date
from typing import Optional

# POST 用（作成時）
class ExaminationCreate(BaseModel):
    storage_path: str
    memo: Optional[str] = None
    check_date: Optional[date] = None


# レスポンス用
class ExaminationResponse(BaseModel):
    id: int
    user_id: int
    storage_path: str
    memo: Optional[str]
    check_date: Optional[date]
    created_at: datetime
    updated_at: Optional[datetime]

    class Config:
        from_attributes = True