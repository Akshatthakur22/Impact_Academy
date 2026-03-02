"""
Impact Academy — Batch & BatchStudent ORM Models
"""

from datetime import datetime

from sqlalchemy import (
    Column,
    Integer,
    String,
    Boolean,
    ForeignKey,
    DateTime,
    UniqueConstraint,
)
from sqlalchemy.orm import relationship

from app.database import Base


class Batch(Base):
    """
    A training batch — has a schedule, a coach, and enrolled students.
    """

    __tablename__ = "batches"

    id = Column(Integer, primary_key=True, index=True)
    branch_id = Column(Integer, ForeignKey("branches.id"), nullable=False, index=True)
    name = Column(String(100), nullable=False)
    coach_id = Column(
        Integer, ForeignKey("coaches.id", ondelete="SET NULL"), nullable=True
    )
    schedule = Column(String(255), nullable=True)  # e.g. "Mon/Wed/Fri 6:00-7:00 AM"
    max_capacity = Column(Integer, default=30)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    branch = relationship("Branch", back_populates="batches")
    coach = relationship("Coach", back_populates="batches")
    enrollments = relationship("BatchStudent", back_populates="batch")
    attendance_records = relationship("Attendance", back_populates="batch")

    def __repr__(self) -> str:
        return f"<Batch id={self.id} name={self.name} coach_id={self.coach_id}>"


class BatchStudent(Base):
    """
    Junction table tracking student enrollment in batches.

    Key design decision: a student can have MULTIPLE rows for the same batch
    (re-enrollment after leaving). The `left_at IS NULL` row is the current
    active enrollment. Historical rows preserve past attendance context.
    """

    __tablename__ = "batch_students"
    __table_args__ = (
        UniqueConstraint(
            "batch_id", "student_id", "enrolled_at",
            name="uq_batch_student_enrollment",
        ),
    )

    id = Column(Integer, primary_key=True, index=True)
    batch_id = Column(
        Integer, ForeignKey("batches.id", ondelete="CASCADE"), nullable=False
    )
    student_id = Column(
        Integer, ForeignKey("students.id", ondelete="CASCADE"), nullable=False
    )
    enrolled_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    left_at = Column(DateTime, nullable=True)  # NULL = currently enrolled

    # Relationships
    batch = relationship("Batch", back_populates="enrollments")
    student = relationship("Student", back_populates="batch_enrollments")

    def __repr__(self) -> str:
        active = "active" if self.left_at is None else "left"
        return f"<BatchStudent batch={self.batch_id} student={self.student_id} {active}>"
