from pydantic import BaseModel
from typing import Optional
from datetime import date

# リクエストの形 (設計書の requestBody)
class AIAdviceRequest(BaseModel):
    last_checkup_date: Optional[date] = None
    username: Optional[str] = "ユーザー"

# レスポンスの形 (設計書の 200 responses)
class AIAdviceData(BaseModel):
    message: str

class AIAdviceResponse(BaseModel):
    status: str = "ok"
    data: AIAdviceData