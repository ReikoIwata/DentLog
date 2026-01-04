from fastapi import Depends, HTTPException, status, Security
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.auth import verify_firebase_token, FirebaseAuthError
from app.db.session import get_db
from app.crud.user import get_or_create_user
from app.models.user import User
import logging

logger = logging.getLogger(__name__)
security = HTTPBearer() 

async def get_current_user(
    credentials: HTTPAuthorizationCredentials = Security(security),
    db: AsyncSession = Depends(get_db),
) -> User:
    print("credentials:", credentials)  # ← ★ここ！！！
    
    if credentials is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated",
        )

    token = credentials.credentials  # Bearer は除去済み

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