from fastapi import APIRouter, Depends, HTTPException
from app.api.deps import get_current_user # deps.pyから取得
from app.services import stripe_service # 先ほど作成したサービス層
from app.models.user import User # Userモデル

router = APIRouter()

@router.post("/create-session")
async def create_checkout_session(
    current_user: User = Depends(get_current_user)
):
    """
    Stripe Checkout セッションを作成し、決済URLを返す窓口
    """
    url = stripe_service.create_checkout_session(
        user_id=current_user.id, 
        email=current_user.email
    )
    
    if not url:
        raise HTTPException(status_code=500, detail="決済セッションの作成に失敗しました")
        
    return {"status": "ok", "checkout_url": url}