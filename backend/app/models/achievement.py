"""
Impact Academy — Achievement ORM Model
Tracks student medals, certificates, belts, and competition results.
"""

from datetime import datetime

from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    Boolean,
    Date,
    ForeignKey,
    DateTime,
)
from sqlalchemy.orm import relationship

from app.database import Base


class Achievement(Base):
    """
    Student achievement record — medals, certifications, belt promotions.
    Featured achievements are displayed on the public website gallery.
    """

    __tablename__ = "achievements"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(
        Integer, ForeignKey("students.id", ondelete="CASCADE"), nullable=False, index=True
    )
    title = Column(String(200), nullable=False)
    competition = Column(String(200), nullable=True)
    achievement_type = Column(String(20), nullable=False)  # "medal", "certificate", "belt", "trophy"
    level = Column(String(50), nullable=True)  # "gold", "silver", "bronze", "black_belt"
    date = Column(Date, nullable=True)
    image_url = Column(Text, nullable=True)
    is_featured = Column(Boolean, default=False)  # Show on public gallery
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    student = relationship("Student", back_populates="achievements")

    def __repr__(self) -> str:
        return f"<Achievement id={self.id} title={self.title[:30]}>"
