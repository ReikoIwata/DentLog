from fastapi import APIRouter, Depends, HTTPException, Security
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user
from app.db.session import get_db
from app.models.user import User
from app.schemas.user import UserResponse

router = APIRouter(tags=["auth"])
security = HTTPBearer()

# =========================
# POST /auth/signup
# =========================
@router.post("/signup", response_model=UserResponse)
async def signup(
    credentials: HTTPAuthorizationCredentials = Security(security),
    current_user: User = Depends(get_current_user),
):
    """
    Firebase 認証後に呼ばれる初回同期用 API

    - Firebase ID Token を検証
    - ユーザーがいなければ作成
    - 既にいればそのまま返す
    """
    return current_user


# =========================
# GET /auth/me
# =========================
@router.get("/me", response_model=UserResponse)
async def read_me(
    credentials: HTTPAuthorizationCredentials = Security(security),
    current_user: User = Depends(get_current_user),
):
    """
    ログイン中ユーザー情報取得 API
    """
    return current_user