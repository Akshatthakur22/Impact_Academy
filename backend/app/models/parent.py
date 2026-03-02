"""
Impact Academy — Parent ORM Model
"""

from sqlalchemy import Column, Integer, ForeignKey
from sqlalchemy.orm import relationship

from app.database import Base


class Parent(Base):
    """
    Parent profile — linked 1:1 to a User with role='parent'.
    A parent can have multiple children (students).
    """

    __tablename__ = "parents"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        unique=True,
        nullable=False,
    )

    # Relationships
    user = relationship("User", back_populates="parent_profile")
    children = relationship("Student", back_populates="parent")

    def __repr__(self) -> str:
        return f"<Parent id={self.id} user_id={self.user_id}>"
