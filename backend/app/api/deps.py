from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.auth import verify_firebase_token, FirebaseAuthError
from app.db.session import get_db
from app.crud.user import get_or_create_user
from app.models.user import User

security = HTTPBearer(auto_error=False)

async def get_current_user(
    credentials: HTTPAuthorizationCredentials | None = Depends(security),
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
    except FirebaseAuthError as e:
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