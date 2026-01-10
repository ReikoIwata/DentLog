from pydantic import BaseModel

class FamilyMemberCreate(BaseModel):
    name: str
    relation_type: str

class FamilyMemberResponse(FamilyMemberCreate):
    id: int
    owner_user_id: int

    class Config:
        from_attributes = True