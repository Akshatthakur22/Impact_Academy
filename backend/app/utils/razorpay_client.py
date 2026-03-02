"""
Impact Academy — Razorpay Client Wrapper
Encapsulates all Razorpay SDK interactions.
"""

import hmac
import hashlib

import razorpay

from app.config import get_settings

settings = get_settings()


def get_razorpay_client() -> razorpay.Client:
    """Create and return a Razorpay client instance."""
    return razorpay.Client(auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET))


def create_razorpay_order(amount_inr: float, receipt: str, notes: dict = None) -> dict:
    """
    Create a Razorpay order.

    Args:
        amount_inr: Amount in INR (will be converted to paise)
        receipt: Unique receipt identifier (usually our payment ID)
        notes: Additional metadata attached to the order

    Returns:
        Razorpay order object with 'id', 'amount', 'currency', etc.
    """
    client = get_razorpay_client()
    order_data = {
        "amount": int(amount_inr * 100),  # Razorpay expects paise
        "currency": "INR",
        "receipt": receipt,
        "notes": notes or {},
    }
    return client.order.create(data=order_data)


def verify_razorpay_signature(
    order_id: str,
    payment_id: str,
    signature: str,
) -> bool:
    """
    Verify Razorpay payment signature (for client-side verification).
    Used after the Razorpay checkout modal returns.

    The expected signature is:
        HMAC-SHA256(order_id + "|" + payment_id, key_secret)
    """
    client = get_razorpay_client()
    try:
        client.utility.verify_payment_signature({
            "razorpay_order_id": order_id,
            "razorpay_payment_id": payment_id,
            "razorpay_signature": signature,
        })
        return True
    except razorpay.errors.SignatureVerificationError:
        return False


def verify_webhook_signature(body: bytes, signature: str) -> bool:
    """
    Verify Razorpay webhook signature (for server-to-server calls).

    Uses HMAC-SHA256 with the webhook secret (different from key_secret).
    The raw request body must be used — NOT the parsed JSON.

    This is the critical security gate: without this check,
    anyone could forge payment.captured events.
    """
    expected = hmac.new(
        key=settings.RAZORPAY_WEBHOOK_SECRET.encode("utf-8"),
        msg=body,
        digestmod=hashlib.sha256,
    ).hexdigest()
    return hmac.compare_digest(expected, signature)
