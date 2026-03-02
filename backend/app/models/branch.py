"""
Impact Academy — Branch ORM Model
"""

from sqlalchemy import Column, Integer, String, Text
from sqlalchemy.orm import relationship

from app.database import Base


class Branch(Base):
    """
    Physical branch location.
    The core entity for multi-tenant data isolation.
    """

    __tablename__ = "branches"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    address = Column(Text, nullable=True)
    contact_number = Column(String(20), nullable=True)
    status = Column(String(20), default="active")

    # Relationships
    students = relationship("Student", back_populates="home_branch")
    batches = relationship("Batch", back_populates="branch")
    payments = relationship("Payment", back_populates="branch")
    coaches = relationship("Coach", back_populates="home_branch")

    def __repr__(self) -> str:
        return f"<Branch id={self.id} name={self.name}>"
