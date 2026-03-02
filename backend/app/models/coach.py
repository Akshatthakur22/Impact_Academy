"""
Impact Academy — Coach ORM Model
"""

from datetime import date

from sqlalchemy import Column, Integer, String, Date, ForeignKey
from sqlalchemy.orm import relationship

from app.database import Base


class Coach(Base):
    """
    Coach profile — linked 1:1 to a User with role='coach'.
    A coach can be assigned to multiple batches.
    """

    __tablename__ = "coaches"

    id = Column(Integer, primary_key=True, index=True)
    home_branch_id = Column(Integer, ForeignKey("branches.id"), nullable=False, index=True)
    user_id = Column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        unique=True,
        nullable=False,
    )
    specialization = Column(String(100), nullable=True)
    joining_date = Column(Date, default=date.today)
    status = Column(String(20), default="active")

    # Relationships
    home_branch = relationship("Branch", back_populates="coaches")
    user = relationship("User", back_populates="coach_profile")
    batches = relationship("Batch", back_populates="coach")
    students = relationship("Student", back_populates="coach")
    attendance_records = relationship("Attendance", back_populates="coach")

    def __repr__(self) -> str:
        return f"<Coach id={self.id} user_id={self.user_id} spec={self.specialization}>"
