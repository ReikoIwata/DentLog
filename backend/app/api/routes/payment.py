import logging
import os
import stripe
from fastapi import APIRouter, Depends, HTTPException, Request, Header
from app.api.deps import get_current_user, get_db 
from app.services import stripe_service, subscription_service
from app.models.user import User 
from sqlalchemy.orm import Session

logger = logging.getLogger(__name__)

router = APIRouter()

#Webhookの検証に必須。環境変数が未設定だと決済後のDB更新が動作しないため、起動時に読み込む
STRIPE_WEBHOOK_SECRET = os.getenv("STRIPE_WEBHOOK_SECRET")

@router.post("/create-session")
async def create_checkout_session(
    current_user: User = Depends(get_current_user)
):
    """
    Stripe Checkout セッションを作成し、決済URLを返す窓口
    フロントエンド側にStripeがホストする決済URLを返して、ユーザーをStripe決済ページへ誘導
    """
    # ユーザーIDをStripe側に渡すことで、決済完了後にどのユーザーの処理をすべきか特定可能にしている
    url = stripe_service.create_checkout_session(
        user_id=current_user.id, 
        email=current_user.email
    )
    # ネットワークエラーやStripe API側の制限等でURLが生成できない場合のフォールバック
    if not url:
        raise HTTPException(status_code=500, detail="決済セッションの作成に失敗しました")
    return {"status": "ok", "checkout_url": url}

@router.post("/webhook")
async def stripe_webhook(
    request: Request,
    stripe_signature: str = Header(None),
    db: Session = Depends(get_db)
):
    #Stripeからの非同期通知（Webhook）を処理。
    payload = await request.body()
    
    try:
        # 署名の検証（本物のStripeからの通知か確認）
        event = stripe.Webhook.construct_event(
            payload, stripe_signature, STRIPE_WEBHOOK_SECRET
        )
    except Exception as e:
        logger.warning(f"⚠️ Webhook署名検証に失敗しました: {str(e)}")
        raise HTTPException(status_code=400, detail="署名が無効です")

    logger.info(f"🔔 Stripeイベント受信: {event['type']}")

    # 決済完了イベントの処理
    if event["type"] == "checkout.session.completed":
        session = event["data"]["object"]
        user_id = session.get("client_reference_id")
        stripe_sub_id = session.get("subscription")

        if user_id:
            logger.info(f"✅ 決済成功を確認: ユーザーID={user_id}")
            # DB保存処理
            await subscription_service.create_subscription(
                db=db,
                user_id=int(user_id),
                stripe_subscription_id=stripe_sub_id
            )
            logger.info(f"📝 サブスクリプション情報を更新完了: ユーザーID={user_id}")
        else:
            logger.error("❌ Stripeセッションに user_id が含まれていません")

    # Stripe側に処理完了を伝える（200を返さないとStripeは何度も再送を試みる!）
    return {"status": "success"}