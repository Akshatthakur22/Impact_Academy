"""
Impact Academy — Payment Schemas
"""

from datetime import datetime

from pydantic import BaseModel


class CreateOrderRequest(BaseModel):
    """Request to create a Razorpay payment order."""
    student_id: int
    amount: float
    plan_duration_months: int  # 1, 3, 6, 12
    note: str | None = None


class CreateOrderResponse(BaseModel):
    """Returned to the frontend for Razorpay Checkout initialization."""
    order_id: str
    amount: int  # In paise
    currency: str
    key_id: str  # Razorpay public key (safe to expose)
    payment_id: int  # Our internal payment record ID


class VerifyPaymentRequest(BaseModel):
    """Client-side payment verification after Razorpay Checkout completes."""
    razorpay_order_id: str
    razorpay_payment_id: str
    razorpay_signature: str


class PaymentResponse(BaseModel):
    id: int
    branch_id: int
    student_id: int
    student_name: str | None = None
    amount: float
    currency: str
    mode: str | None
    plan_duration_months: int | None
    status: str
    paid_at: datetime | None
    note: str | None
    created_at: datetime

    model_config = {"from_attributes": True}


class RecordCashPaymentRequest(BaseModel):
    """Admin records a cash/UPI payment manually."""
    branch_id: int | None = None  # Optional, defaults to student's home branch
    student_id: int
    amount: float
    mode: str  # 'cash' or 'upi'
    plan_duration_months: int
    note: str | None = None
