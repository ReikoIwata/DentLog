import random
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.family_member import FamilyMember

async def create_family_member(db: AsyncSession, owner_id: int, name: str, relation_type: str):
    manual_id = random.randint(1, 9007199254740991) 

    db_obj = FamilyMember(
        id=manual_id,
        owner_user_id=owner_id,
        name=name,
        relation_type=relation_type
    )
    db.add(db_obj)
    await db.commit()      # await を追加
    await db.refresh(db_obj) # await を追加
    return db_obj