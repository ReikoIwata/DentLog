# app/crud/user.py

from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.models.user import User


async def get_or_create_user(
    db: AsyncSession,
    uid: str,
    email: str | None = None,
    name: str | None = None,
) -> User:
    # uid でユーザー検索
    result = await db.execute(
        select(User).where(User.uid == uid)
    )
    user = result.scalar_one_or_none()

    # 既存ユーザーがいればそのまま返す
    if user:
        return user

    # なければ新規作成
    user = User(
        uid=uid,
        email=email,
        name=name,
    )

    db.add(user)
    await db.commit()
    await db.refresh(user)

    return user