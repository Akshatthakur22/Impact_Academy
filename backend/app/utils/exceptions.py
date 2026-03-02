"""
Impact Academy — Custom Exception Classes
Structured error handling for consistent API responses.
"""

from fastapi import HTTPException, status


class NotFoundException(HTTPException):
    """Raised when a requested resource doesn't exist."""

    def __init__(self, resource: str, identifier: int | str):
        super().__init__(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"{resource} with id '{identifier}' not found.",
        )


class DuplicateException(HTTPException):
    """Raised when a unique constraint would be violated."""

    def __init__(self, resource: str, field: str, value: str):
        super().__init__(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"{resource} with {field} '{value}' already exists.",
        )


class ForbiddenException(HTTPException):
    """Raised when a user lacks permission for an action."""

    def __init__(self, detail: str = "You do not have permission to perform this action."):
        super().__init__(
            status_code=status.HTTP_403_FORBIDDEN,
            detail=detail,
        )


class UnauthorizedException(HTTPException):
    """Raised when authentication fails or token is invalid."""

    def __init__(self, detail: str = "Could not validate credentials."):
        super().__init__(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=detail,
            headers={"WWW-Authenticate": "Bearer"},
        )


class BadRequestException(HTTPException):
    """Raised for invalid request data that passes schema validation but fails business rules."""

    def __init__(self, detail: str):
        super().__init__(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=detail,
        )


class PaymentVerificationError(HTTPException):
    """Raised when Razorpay signature verification fails."""

    def __init__(self):
        super().__init__(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Payment signature verification failed.",
        )
