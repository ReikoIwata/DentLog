from fastapi import APIRouter, HTTPException, Depends
from app.schemas.advice import AIAdviceRequest, AIAdviceResponse, AIAdviceData
from app.core import llm
from app.api.deps import get_current_premium_user
from app.models.user import User 
import logging

router = APIRouter()
logger = logging.getLogger(__name__)

@router.post("/ai", response_model=AIAdviceResponse)
async def get_ai_advice(
    request: AIAdviceRequest | None = None,
    current_user: User = Depends(get_current_premium_user),
):
    user_id = current_user.uid
    logger.info(f"認証済みプレミアムユーザーからのリクエスト: uid={user_id}")

    if request is None:
        request = AIAdviceRequest()

    try:
        advice_text = await llm.generate_ai_advice(request)

        return AIAdviceResponse(
            status="ok",
            data=AIAdviceData(message=advice_text),
        )
    except Exception as e:
        logger.exception("AIアドバイス生成に失敗")
        raise HTTPException(status_code=400, detail=str(e))