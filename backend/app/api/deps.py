from fastapi import Depends, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.auth import verify_firebase_token, FirebaseAuthError
from app.db.session import get_db
from app.crud.user import get_or_create_user
from app.models.user import User

security = HTTPBearer()

async def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: AsyncSession = Depends(get_db),
) -> User:
    token = credentials.credentials  # ← Bearer が自動で外れる

    try:
        decoded = verify_firebase_token(token)
    except FirebaseAuthError as e:
        raise HTTPException(status_code=401, detail=str(e))

    user = await get_or_create_user(
        db=db,
        uid=decoded["uid"],
        email=decoded.get("email"),
        name=decoded.get("name"),
    )

    return user