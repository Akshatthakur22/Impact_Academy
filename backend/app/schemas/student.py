"""
Impact Academy — Student Schemas
"""

from datetime import date, datetime

from pydantic import BaseModel


class StudentCreate(BaseModel):
    name: str
    email: str | None = None
    home_branch_id: int
    age: int | None = None
    gender: str | None = None
    parent_id: int | None = None
    coach_id: int | None = None
    membership_start: date | None = None
    membership_end: date | None = None


class StudentUpdate(BaseModel):
    name: str | None = None
    home_branch_id: int | None = None
    age: int | None = None
    gender: str | None = None
    parent_id: int | None = None
    coach_id: int | None = None
    membership_start: date | None = None
    membership_end: date | None = None
    status: str | None = None


class StudentResponse(BaseModel):
    id: int
    home_branch_id: int
    name: str
    age: int | None
    gender: str | None
    parent_id: int | None
    coach_id: int | None
    membership_start: date | None
    membership_end: date | None
    status: str
    created_at: datetime

    model_config = {"from_attributes": True}


class BatchAssignment(BaseModel):
    """Assign a student to a batch (or transfer between batches)."""
    batch_id: int
    previous_batch_id: int | None = None  # If transferring
