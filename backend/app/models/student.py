"""
Impact Academy — Student ORM Model
"""

import enum
from datetime import datetime

from sqlalchemy import (
    Column,
    Integer,
    String,
    Date,
    ForeignKey,
    Enum as SQLEnum,
    DateTime,
    CheckConstraint,
)
from sqlalchemy.orm import relationship

from app.database import Base


class StudentStatus(str, enum.Enum):
    ACTIVE = "active"
    EXPIRED = "expired"
    PENDING_RENEWAL = "pending_renewal"


class Student(Base):
    """
    Student record — the central entity around which attendance,
    payments, and batch assignments revolve.
    """

    __tablename__ = "students"
    __table_args__ = (
        CheckConstraint("age > 0 AND age < 100", name="ck_student_age_range"),
    )

    id = Column(Integer, primary_key=True, index=True)
    home_branch_id = Column(Integer, ForeignKey("branches.id"), nullable=False, index=True)
    name = Column(String(100), nullable=False, index=True)
    age = Column(Integer, nullable=True)
    gender = Column(String(20), nullable=True)
    parent_id = Column(
        Integer, ForeignKey("parents.id", ondelete="SET NULL"), nullable=True, index=True
    )
    coach_id = Column(
        Integer, ForeignKey("coaches.id", ondelete="SET NULL"), nullable=True, index=True
    )
    membership_start = Column(Date, nullable=True)
    membership_end = Column(Date, nullable=True)
    status = Column(
        SQLEnum(StudentStatus, name="student_status", create_type=True),
        default=StudentStatus.ACTIVE,
        nullable=False,
        index=True,
    )
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    home_branch = relationship("Branch", back_populates="students")
    parent = relationship("Parent", back_populates="children")
    coach = relationship("Coach", back_populates="students")
    batch_enrollments = relationship("BatchStudent", back_populates="student")
    attendance_records = relationship("Attendance", back_populates="student")
    payments = relationship("Payment", back_populates="student")
    achievements = relationship("Achievement", back_populates="student")

    def __repr__(self) -> str:
        return f"<Student id={self.id} name={self.name} status={self.status}>"
