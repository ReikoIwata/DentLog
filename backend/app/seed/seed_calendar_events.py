import asyncio
from datetime import datetime
from sqlalchemy import select
from app.database import async_session
from app.models.calendar_event import CalendarEvent

async def seed_calendar_events():
    async with async_session() as session:

        # すでにデータがあるか確認
        result = await session.execute(select(CalendarEvent))
        existing = result.scalars().first()

        if existing:
            print("Calendar events already seeded")
            return

        events = [
            CalendarEvent(
                user_id=1,
                event_date=datetime(2026, 1, 5, 10, 0),
                type="健診",
                title="歯科検診"
            ),
            CalendarEvent(
                user_id=1,
                event_date=datetime(2026, 1, 12, 14, 0),
                type="治療",
                title="虫歯の治療"
            ),
        ]

        session.add_all(events)
        await session.commit()

        print("Calendar events seeded!")
