"""
Impact Academy — Payment Service
Handles Razorpay order creation, webhook processing, and manual payments.

The Razorpay flow:
1. Frontend calls POST /payments/create-order
2. This service creates a Razorpay order + a 'created' payment record
3. Frontend opens Razorpay Checkout modal with the order_id
4. On success, Razorpay sends a webhook to POST /payments/webhook
5. This service verifies the signature and updates the payment + membership

CRITICAL: The webhook is the source of truth for payment completion.
The client-side verify endpoint is a backup, but the webhook handles
the actual DB mutation to prevent race conditions.
"""

from datetime import datetime, date
from dateutil.relativedelta import relativedelta

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.payment import Payment, PaymentStatus
from app.models.student import Student, StudentStatus
from app.models.notification import Notification
from app.schemas.payment import CreateOrderRequest, RecordCashPaymentRequest
from app.utils.razorpay_client import (
    create_razorpay_order,
    verify_razorpay_signature,
    verify_webhook_signature,
)
from app.utils.exceptions import (
    BadRequestException,
    NotFoundException,
    PaymentVerificationError,
)
from app.config import get_settings

settings = get_settings()


async def create_order(data: CreateOrderRequest, db: AsyncSession) -> dict:
    """
    Step 1 of the Razorpay flow: create an order.

    1. Verify student exists
    2. Create a 'created' payment record in our DB
    3. Call Razorpay API to create an order
    4. Link the Razorpay order_id to our payment record
    5. Return order details for the frontend
    """
    # Verify student
    student = await db.get(Student, data.student_id)
    if not student:
        raise NotFoundException("Student", data.student_id)

    # Validate plan
    if data.plan_duration_months not in (1, 3, 6, 12):
        raise BadRequestException("Plan duration must be 1, 3, 6, or 12 months.")

    # Create our payment record first (status='created')
    payment = Payment(
        branch_id=student.home_branch_id or 1,
        student_id=data.student_id,
        amount=data.amount,
        mode="online",
        plan_duration_months=data.plan_duration_months,
        status=PaymentStatus.CREATED,
        note=data.note,
    )
    db.add(payment)
    await db.flush()  # Get payment.id

    # Create Razorpay order
    razorpay_order = create_razorpay_order(
        amount_inr=data.amount,
        receipt=f"payment_{payment.id}",
        notes={
            "student_id": str(data.student_id),
            "payment_id": str(payment.id),
            "plan_months": str(data.plan_duration_months),
        },
    )

    # Link Razorpay order to our payment
    payment.razorpay_order_id = razorpay_order["id"]
    await db.flush()

    return {
        "order_id": razorpay_order["id"],
        "amount": razorpay_order["amount"],  # In paise
        "currency": razorpay_order["currency"],
        "key_id": settings.RAZORPAY_KEY_ID,
        "payment_id": payment.id,
    }


async def process_webhook(
    body: bytes,
    signature: str,
    db: AsyncSession,
) -> dict:
    """
    Step 2 of the Razorpay flow: process the webhook.

    This is the CRITICAL path — called by Razorpay server-to-server.

    Security:
    - Verifies HMAC-SHA256 signature (prevents forged events)
    - Idempotent: checks if payment already processed

    Side effects on success:
    - Payment status → 'captured'
    - Student membership extended
    - Student status → 'active'
    - Parent notification created
    """
    import json

    # 1. Verify webhook signature
    if not verify_webhook_signature(body, signature):
        raise PaymentVerificationError()

    # 2. Parse the event
    event_data = json.loads(body)
    event_type = event_data.get("event")

    # Only process payment.captured events
    if event_type != "payment.captured":
        return {"status": "ignored", "event": event_type}

    # 3. Extract payment details
    payment_entity = event_data["payload"]["payment"]["entity"]
    razorpay_payment_id = payment_entity["id"]
    razorpay_order_id = payment_entity["order_id"]

    # 4. Idempotency check — has this payment already been processed?
    existing_stmt = select(Payment).where(
        Payment.razorpay_payment_id == razorpay_payment_id
    )
    result = await db.execute(existing_stmt)
    if result.scalar_one_or_none():
        return {"status": "already_processed", "payment_id": razorpay_payment_id}

    # 5. Find our payment record by order_id
    order_stmt = select(Payment).where(
        Payment.razorpay_order_id == razorpay_order_id
    )
    result = await db.execute(order_stmt)
    payment = result.scalar_one_or_none()

    if payment is None:
        # Orphaned webhook — order doesn't exist in our system
        return {"status": "error", "detail": f"Order {razorpay_order_id} not found"}

    # 6. Update payment record
    payment.razorpay_payment_id = razorpay_payment_id
    payment.status = PaymentStatus.CAPTURED
    payment.paid_at = datetime.utcnow()

    # 7. Extend student membership
    student = await db.get(Student, payment.student_id)
    if student and payment.plan_duration_months:
        # If membership hasn't expired yet, extend from current end date
        # If expired, extend from today
        base_date = (
            student.membership_end
            if student.membership_end and student.membership_end >= date.today()
            else date.today()
        )
        student.membership_end = base_date + relativedelta(
            months=payment.plan_duration_months
        )
        student.status = StudentStatus.ACTIVE

        # 8. Notify the parent
        if student.parent_id:
            from app.models.parent import Parent
            parent = await db.get(Parent, student.parent_id)
            if parent:
                notification = Notification(
                    user_id=parent.user_id,
                    title="Payment Received",
                    message=(
                        f"Payment of ₹{payment.amount} received for {student.name}. "
                        f"Membership extended until {student.membership_end}."
                    ),
                    type="payment_confirmation",
                )
                db.add(notification)

    await db.flush()
    return {"status": "captured", "payment_id": payment.id}


async def verify_client_payment(
    order_id: str,
    payment_id: str,
    signature: str,
    db: AsyncSession,
) -> dict:
    """
    Client-side verification backup.
    Called by the frontend after Razorpay Checkout completes.

    This does NOT mutate the DB (the webhook handles that).
    It only verifies the signature and returns the payment status
    so the frontend can show success/failure immediately.
    """
    is_valid = verify_razorpay_signature(order_id, payment_id, signature)

    if not is_valid:
        raise PaymentVerificationError()

    # Check if webhook already processed this payment
    stmt = select(Payment).where(Payment.razorpay_order_id == order_id)
    result = await db.execute(stmt)
    payment = result.scalar_one_or_none()

    return {
        "verified": True,
        "payment_status": payment.status.value if payment else "pending",
    }


async def record_cash_payment(
    data: RecordCashPaymentRequest,
    admin_user_id: int,
    db: AsyncSession,
) -> Payment:
    """
    Admin records a manual cash/UPI payment.
    Immediately extends membership (no webhook needed).
    """
    student = await db.get(Student, data.student_id)
    if not student:
        raise NotFoundException("Student", data.student_id)

    payment = Payment(
        branch_id=student.home_branch_id or 1,
        student_id=data.student_id,
        amount=data.amount,
        mode=data.mode,
        plan_duration_months=data.plan_duration_months,
        status=PaymentStatus.CAPTURED,
        paid_at=datetime.utcnow(),
        note=data.note,
    )
    db.add(payment)

    # Extend membership immediately
    base_date = (
        student.membership_end
        if student.membership_end and student.membership_end >= date.today()
        else date.today()
    )
    student.membership_end = base_date + relativedelta(
        months=data.plan_duration_months
    )
    student.status = StudentStatus.ACTIVE

    await db.flush()
    return payment
