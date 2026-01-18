import logging
from datetime import datetime, timedelta
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.models.subscription import Subscription
from datetime import timezone

logger = logging.getLogger(__name__)

async def create_subscription(db: AsyncSession, user_id: int, stripe_subscription_id: str):
    """
    ユーザーのサブスクリプション状態を最新化
    Stripe Checkout完了後のWebhookを起点に実行されることを想定
    """
    try:
        # すでにそのユーザーの購読情報があるか確認、重複登録を防ぐ
        result = await db.execute(
            select(Subscription).where(Subscription.user_id == user_id)
        )
        db_sub = result.scalars().first()
        # 現在時刻（UTC）を取得
        now_utc = datetime.now(timezone.utc)

        if db_sub:
            logger.info(f"🔄 既存の購読情報を更新します: ユーザーID={user_id}")
            db_sub.stripe_subscription_id = stripe_subscription_id
            db_sub.status = "active"
            db_sub.updated_at = now_utc
        else:
            # 新規ユーザーには初期の有効期限を付与する
            # Stripeからの詳細な期日データ取得が間に合わない場合、標準的な1ヶ月（30日）を期限として設定
            logger.info(f"⭐ 新規の購読情報を登録します: ユーザーID={user_id}")
            db_sub = Subscription(
                user_id=user_id,
                stripe_subscription_id=stripe_subscription_id,
                status="active",
                # 仮に30日後を期限とする
                current_period_end=now_utc + timedelta(days=30)
            )
            db.add(db_sub)

        #決済完了の通知は即時コミットして反映を確定する
        await db.commit()
        await db.refresh(db_sub)
        return db_sub

    except Exception as e:
        # DB書き込み失敗時はStripe側へ成功（200）を返さないよう、例外を再送出する
        # これによりStripe側が自動でリトライを行い、データの不整合を防ぐ
        await db.rollback()
        logger.error(f"💥 購読情報の保存中にエラーが発生しました: {str(e)}")
        raise e