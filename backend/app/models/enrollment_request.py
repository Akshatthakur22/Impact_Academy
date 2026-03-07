"""
Impact Academy — Enrollment Request ORM Model
Public-facing enrollment form submissions, reviewed by admin.
"""

import enum
from datetime import datetime

from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    ForeignKey,
    DateTime,
)
from sqlalchemy.orm import relationship

from app.database import Base


class EnrollmentStatus(str, enum.Enum):
    PENDING = "pending"
    CONTACTED = "contacted"
    APPROVED = "approved"
    REJECTED = "rejected"


class EnrollmentRequest(Base):
    """
    Public enrollment form submission.

    Flow:
    1. Parent fills form on public website → status='pending'
    2. Admin contacts parent → status='contacted'
    3. Admin approves → triggers student creation → status='approved'
    4. Or admin rejects → status='rejected'
    """

    __tablename__ = "enrollment_requests"

    id = Column(Integer, primary_key=True, index=True)
    student_name = Column(String(100), nullable=False)
    age = Column(Integer, nullable=True)
    gender = Column(String(20), nullable=True)
    parent_name = Column(String(100), nullable=False)
    phone = Column(String(20), nullable=False)
    email = Column(String(100), nullable=True)
    branch_id = Column(
        Integer, ForeignKey("branches.id"), nullable=True, index=True
    )
    program_id = Column(
        Integer, ForeignKey("programs.id"), nullable=True, index=True
    )
    message = Column(Text, nullable=True)
    status = Column(
        String(20),
        default=EnrollmentStatus.PENDING.value,
        nullable=False,
        index=True,
    )
    admin_notes = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    branch = relationship("Branch")
    program = relationship("Program", back_populates="enrollment_requests")

    def __repr__(self) -> str:
        return f"<EnrollmentRequest id={self.id} student={self.student_name} status={self.status}>"
