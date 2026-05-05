"""
Impact Academy — Enrollment Management Schemas
Request/response models for enrollment management endpoints.
"""

from datetime import datetime
from typing import Optional

from pydantic import BaseModel, EmailStr


class EnrollmentResponse(BaseModel):
    """Enrollment request response model."""
    id: int
    student_name: str
    age: Optional[int]
    gender: Optional[str]
    parent_name: str
    phone: str
    email: Optional[str]
    branch_id: Optional[int]
    program_id: Optional[int]
    message: Optional[str]
    status: str
    admin_notes: Optional[str]
    created_at: datetime
    updated_at: datetime
    
    # Optional relationships
    branch_name: Optional[str] = None
    program_name: Optional[str] = None
    
    model_config = {"from_attributes": True}


class EnrollmentUpdateRequest(BaseModel):
    """Update enrollment request (admin notes, etc.)."""
    admin_notes: Optional[str] = None


class EnrollmentApproveRequest(BaseModel):
    """Approve enrollment request with placement details."""
    branch_id: int
    program_id: int
    batch_id: Optional[int] = None


class EnrollmentRejectRequest(BaseModel):
    """Reject enrollment request with reason."""
    reason: Optional[str] = None


class ParentAccountCreateResponse(BaseModel):
    """Response when parent account is created upon enrollment approval."""
    message: str
    enrollment_id: int
    parent_user_id: int
    student_id: int
    parent_email: str
    temporary_password: str
