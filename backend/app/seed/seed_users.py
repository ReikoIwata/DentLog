# backend/app/seed/seed_users.py
import asyncio
from sqlalchemy import text
from app.database import async_session
from app.models.user import User

async def seed_users():
    async with async_session() as session:
        result = await session.execute(text("SELECT COUNT(*) FROM users"))
        count = result.scalar()

        if count > 0:
            print("Users already seeded")
            return

        user = User(
            uid="test_uid_123",
            name="テストユーザー",
            email="test@example.com"
        )

        session.add(user)
        await session.commit()

        print("Users seeded!")

