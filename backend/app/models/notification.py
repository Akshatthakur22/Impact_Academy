"""
Impact Academy — Notification ORM Model
"""

from datetime import datetime

from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    Boolean,
    ForeignKey,
    DateTime,
    Index,
)
from sqlalchemy.orm import relationship

from app.database import Base


class Notification(Base):
    """
    In-app notifications for payment reminders, attendance alerts, etc.
    Future-ready for WhatsApp API integration.
    """

    __tablename__ = "notifications"
    __table_args__ = (
        # Partial index: fast lookup for unread notifications per user
        Index(
            "idx_notifications_user_unread",
            "user_id",
            postgresql_where="is_read = false",
        ),
    )

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(
        Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False
    )
    title = Column(String(200), nullable=False)
    message = Column(Text, nullable=False)
    type = Column(String(50), nullable=True)  # 'payment_reminder', 'attendance_alert'
    is_read = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    user = relationship("User", back_populates="notifications")

    def __repr__(self) -> str:
        read = "read" if self.is_read else "unread"
        return f"<Notification id={self.id} [{read}] {self.title[:30]}>"
