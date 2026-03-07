"""
Impact Academy — Program ORM Model
Represents a training discipline offered by the academy (Wushu, Gymnastics, etc.)
"""

from datetime import datetime

from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    Boolean,
    DateTime,
)
from sqlalchemy.orm import relationship

from app.database import Base


class Program(Base):
    """
    A training program/discipline offered by the academy.
    Used on the public website and linked to enrollment requests.
    """

    __tablename__ = "programs"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    slug = Column(String(100), unique=True, nullable=False, index=True)
    description = Column(Text, nullable=True)
    short_desc = Column(String(255), nullable=True)
    age_group = Column(String(50), nullable=True)  # "5-12 years", "All Ages"
    difficulty = Column(String(20), nullable=True)  # "beginner", "intermediate", "advanced"
    duration = Column(String(50), nullable=True)  # "3 months", "Ongoing"
    image_url = Column(Text, nullable=True)
    icon_name = Column(String(50), nullable=True)  # Lucide icon name
    is_active = Column(Boolean, default=True, nullable=False)
    sort_order = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    enrollment_requests = relationship("EnrollmentRequest", back_populates="program")

    def __repr__(self) -> str:
        return f"<Program id={self.id} name={self.name}>"
