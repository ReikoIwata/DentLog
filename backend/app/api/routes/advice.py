from fastapi import APIRouter, HTTPException,Depends
from app.schemas.advice import AIAdviceRequest, AIAdviceResponse, AIAdviceData
from app.core import llm
from app.api.deps import get_current_user
import logging

router = APIRouter()
logger = logging.getLogger(__name__)

@router.post("/ai", response_model=AIAdviceResponse)
async def get_ai_advice(
    request: AIAdviceRequest = None,
    current_user: dict = Depends(get_current_user)
    ):
    user_id = current_user.uid
    logger.info(f"認証済みユーザーからのリクエスト: uid={user_id}")
    # requestBody が optional なのでデフォルト値を考慮
    if request is None:
        request = AIAdviceRequest()
        
    try:
        # ロジックを呼び出してメッセージを生成
        advice_text = await llm.generate_ai_advice(request)
        
        # 設計書のレスポンス形式に合わせて返却
        return AIAdviceResponse(
            status="ok",
            data=AIAdviceData(message=advice_text)
        )
    except Exception as e:
        # 400 や 500 エラーのハンドリング
        raise HTTPException(status_code=400, detail=str(e))