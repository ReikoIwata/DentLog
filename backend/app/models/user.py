# app/models/user.py

from sqlalchemy import Column, Integer, String, DateTime, func
from sqlalchemy.orm import relationship
from app.db.base import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    uid = Column(String, unique=True, index=True, nullable=False)  # Firebase UID
    email = Column(String, nullable=True)
    name = Column(String, nullable=True)
    stripe_customer_id = Column(String, nullable=True) # Stripe顧客IDを保持

    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now()
    )
    # リレーションシップ
    subscriptions = relationship("Subscription", back_populates="user")
    family_members = relationship("FamilyMember", back_populates="owner")
    examinations = relationship("Examination", back_populates="user")