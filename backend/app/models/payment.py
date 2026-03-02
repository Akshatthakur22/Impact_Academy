"""
Impact Academy — Payment ORM Model
"""

import enum
from datetime import datetime
from decimal import Decimal

from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    Numeric,
    ForeignKey,
    Enum as SQLEnum,
    DateTime,
    CheckConstraint,
)
from sqlalchemy.orm import relationship

from app.database import Base


class PaymentStatus(str, enum.Enum):
    CREATED = "created"
    CAPTURED = "captured"
    FAILED = "failed"
    REFUNDED = "refunded"


class Payment(Base):
    """
    Payment record — tracks both online (Razorpay) and offline (cash/UPI) payments.

    Idempotency:
    - razorpay_order_id and razorpay_payment_id are UNIQUE
    - The webhook handler checks for existing payment_id before inserting
    - This prevents double-processing when Razorpay retries the webhook

    Flow:
    1. POST /payments/create-order → creates row with status='created'
    2. Razorpay webhook → updates to status='captured', extends membership
    """

    __tablename__ = "payments"
    __table_args__ = (
        CheckConstraint("amount > 0", name="ck_payment_positive_amount"),
    )

    id = Column(Integer, primary_key=True, index=True)
    branch_id = Column(Integer, ForeignKey("branches.id"), nullable=False, index=True)
    student_id = Column(
        Integer, ForeignKey("students.id"), nullable=False, index=True
    )
    amount = Column(Numeric(10, 2), nullable=False)
    currency = Column(String(3), default="INR")
    mode = Column(String(20), nullable=True)  # 'online', 'cash', 'upi'
    plan_duration_months = Column(Integer, nullable=True)  # 1, 3, 6, 12

    # Razorpay fields — UNIQUE for idempotency
    razorpay_order_id = Column(Text, unique=True, nullable=True)
    razorpay_payment_id = Column(Text, unique=True, nullable=True)
    razorpay_signature = Column(Text, nullable=True)

    status = Column(
        SQLEnum(PaymentStatus, name="payment_status", create_type=True),
        default=PaymentStatus.CREATED,
        nullable=False,
        index=True,
    )
    paid_at = Column(DateTime, nullable=True)
    note = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    branch = relationship("Branch", back_populates="payments")
    student = relationship("Student", back_populates="payments")

    def __repr__(self) -> str:
        return f"<Payment id={self.id} ₹{self.amount} status={self.status}>"
