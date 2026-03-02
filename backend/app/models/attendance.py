"""
Impact Academy — Attendance ORM Model
"""

import enum
from datetime import datetime

from sqlalchemy import (
    Column,
    Integer,
    Boolean,
    Date,
    ForeignKey,
    Enum as SQLEnum,
    DateTime,
    UniqueConstraint,
)
from sqlalchemy.orm import relationship

from app.database import Base


class AttendanceApprovalStatus(str, enum.Enum):
    SUBMITTED = "submitted"
    APPROVED = "approved"
    REJECTED = "rejected"


class Attendance(Base):
    """
    Attendance record — one row per student per batch per day.

    Workflow:
    1. Coach marks attendance → status='submitted'
    2. Admin reviews → status='approved' or 'rejected'

    The UNIQUE constraint on (student_id, batch_id, date) prevents
    duplicate entries — the coach can only mark once per day.
    """

    __tablename__ = "attendance"
    __table_args__ = (
        UniqueConstraint(
            "student_id", "batch_id", "date",
            name="uq_attendance_student_batch_date",
        ),
    )

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(
        Integer, ForeignKey("students.id", ondelete="CASCADE"), nullable=False
    )
    coach_id = Column(
        Integer, ForeignKey("coaches.id"), nullable=False
    )
    batch_id = Column(
        Integer, ForeignKey("batches.id"), nullable=False
    )
    date = Column(Date, nullable=False, index=True)
    present = Column(Boolean, nullable=False)
    status = Column(
        SQLEnum(AttendanceApprovalStatus, name="attendance_status", create_type=True),
        default=AttendanceApprovalStatus.SUBMITTED,
        nullable=False,
    )
    approved_by = Column(Integer, ForeignKey("users.id"), nullable=True)
    approved_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    student = relationship("Student", back_populates="attendance_records")
    coach = relationship("Coach", back_populates="attendance_records")
    batch = relationship("Batch", back_populates="attendance_records")

    def __repr__(self) -> str:
        mark = "✓" if self.present else "✗"
        return f"<Attendance {mark} student={self.student_id} date={self.date}>"
