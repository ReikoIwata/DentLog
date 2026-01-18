from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, BigInteger, func
from sqlalchemy.orm import relationship
from app.db.base import Base

class FamilyMember(Base):
    __tablename__ = "family_members"

    id = Column(BigInteger, primary_key=True, index=True, autoincrement=True)
    owner_user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    name = Column(String, nullable=False)
    relation_type = Column(String, nullable=False) # 続柄カラム

    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())

    owner = relationship("User", back_populates="family_members")