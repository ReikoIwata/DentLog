import asyncio
from app.seed.seed_users import seed_users
from app.seed.seed_calendar_events import seed_calendar_events


async def run_all():
    print("Seeding start...")
    await seed_users()
    await seed_calendar_events()
    print("Seeding completed!")

if __name__ == "__main__":
    asyncio.run(run_all())

