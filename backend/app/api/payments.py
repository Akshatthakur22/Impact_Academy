"""
Impact Academy — Payments API Routes

Handles both the Razorpay online flow and manual cash/UPI payments.
The webhook endpoint is INTENTIONALLY unauthenticated (Razorpay calls it directly).
"""

from fastapi import APIRouter, Depends, Request
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import joinedload

from app.database import get_db
from app.middleware.rbac import RoleChecker, verify_parent_owns_student
from app.models.user import User
from app.models.payment import Payment
from app.schemas.payment import (
    CreateOrderRequest,
    CreateOrderResponse,
    VerifyPaymentRequest,
    PaymentResponse,
    RecordCashPaymentRequest,
)
from app.services import payment_service

router = APIRouter(prefix="/payments", tags=["Payments"])


@router.post("/create-order", response_model=CreateOrderResponse)
async def create_order(
    data: CreateOrderRequest,
    user: User = Depends(RoleChecker(["admin", "parent"])),
    db: AsyncSession = Depends(get_db),
):
    """
    Create a Razorpay payment order.

    - Admin can create orders for any student
    - Parent can only create orders for their own children
    """
    if user.role.name == "parent":
        await verify_parent_owns_student(user.parent_profile.id, data.student_id, db)

    return await payment_service.create_order(data, db)


@router.post("/webhook")
async def payment_webhook(request: Request, db: AsyncSession = Depends(get_db)):
    """
    Razorpay webhook receiver.

    ⚠️  NO JWT AUTH — this is called server-to-server by Razorpay.
    Security is enforced via HMAC-SHA256 signature verification.

    Must read the RAW body (not parsed JSON) for signature verification.
    Must return 200 quickly — Razorpay retries on non-2xx.
    Must be idempotent — Razorpay may send the same event multiple times.
    """
    body = await request.body()
    signature = request.headers.get("X-Razorpay-Signature", "")

    result = await payment_service.process_webhook(body, signature, db)
    return result


@router.post("/verify")
async def verify_payment(
    data: VerifyPaymentRequest,
    user: User = Depends(RoleChecker(["admin", "parent"])),
    db: AsyncSession = Depends(get_db),
):
    """
    Client-side payment verification (backup).
    Called by frontend after Razorpay Checkout completes.

    This is READ-ONLY — the webhook handles the actual DB mutation.
    This endpoint only confirms whether the signature is valid
    so the frontend can show immediate feedback.
    """
    return await payment_service.verify_client_payment(
        order_id=data.razorpay_order_id,
        payment_id=data.razorpay_payment_id,
        signature=data.razorpay_signature,
        db=db,
    )


@router.post("/cash", status_code=201)
async def record_cash_payment(
    data: RecordCashPaymentRequest,
    user: User = Depends(RoleChecker(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    """Admin records a manual cash/UPI payment."""
    payment = await payment_service.record_cash_payment(data, user.id, db)
    return {
        "message": "Cash payment recorded and membership extended.",
        "payment_id": payment.id,
    }


@router.get("/student/{student_id}")
async def get_student_payments(
    student_id: int,
    user: User = Depends(RoleChecker(["admin", "parent"])),
    db: AsyncSession = Depends(get_db),
):
    """
    Get payment history for a student.
    - Admin: can view any student
    - Parent: only their own children
    """
    if user.role.name == "parent":
        await verify_parent_owns_student(user.parent_profile.id, student_id, db)

    stmt = (
        select(Payment)
        .where(Payment.student_id == student_id)
        .order_by(Payment.created_at.desc())
    )
    result = await db.execute(stmt)
    payments = result.scalars().all()

    return [
        {
            "id": p.id,
            "amount": float(p.amount),
            "currency": p.currency,
            "mode": p.mode,
            "plan_duration_months": p.plan_duration_months,
            "status": p.status.value,
            "paid_at": p.paid_at.isoformat() if p.paid_at else None,
            "note": p.note,
            "created_at": p.created_at.isoformat(),
        }
        for p in payments
    ]
