# app/api/deps.py
from fastapi import Depends, HTTPException, status, Security, Request
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.ext.asyncio import AsyncSession
import logging
from app.core.auth import verify_firebase_token, FirebaseAuthError
from app.db.session import get_db
from app.crud.user import get_or_create_user
from app.models.user import User
from sqlalchemy import select, desc
from app.models.subscription import Subscription


logger = logging.getLogger(__name__)
security = HTTPBearer(auto_error=False)  

async def get_current_user(
    request: Request,
    credentials: HTTPAuthorizationCredentials = Security(security),
    db: AsyncSession = Depends(get_db),
) -> User:
    # ✅ CORS preflight を素通し
    if request.method == "OPTIONS":
        return None

    if credentials is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated",
        )

    token = credentials.credentials

    try:
        decoded = verify_firebase_token(token)
        logger.info(f"DEBUG: 認証成功 UID: {decoded.get('uid')}")
    except FirebaseAuthError as e:
        logger.error(f"認証失敗の詳細: {type(e).__name__} - {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=str(e),
        )

    user = await get_or_create_user(
        db=db,
        uid=decoded["uid"],
        email=decoded.get("email"),
        name=decoded.get("name"),
    )

    return user

async def get_current_premium_user(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
) -> User:
    """
    現在のユーザーがプレミアム会員（active）かチェックする検問所。
    ダメな場合はここで 403 エラーを投げて、APIの実行を阻止する。
    """
    if not current_user:
        raise HTTPException(status_code=401, detail="Not authenticated")

    # サブスクリプションテーブルから最新のステータスを確認
    stmt = (
        select(Subscription.status)
        .where(Subscription.user_id == current_user.id)
        .order_by(desc(Subscription.created_at))
        .limit(1)
    )
    result = await db.execute(stmt)
    status_str = result.scalar_one_or_none()

    if status_str != "active":
        logger.warning(f"Premium Access Denied: user_id={current_user.id}")
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Premium subscription required for this feature"
        )
    
    return current_user