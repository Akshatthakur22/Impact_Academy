"""
Impact Academy — Attendance Schemas
"""

from datetime import date, datetime

from pydantic import BaseModel


class AttendanceMarkEntry(BaseModel):
    """Single student's attendance for a session."""
    student_id: int
    present: bool


class AttendanceMarkRequest(BaseModel):
    """
    Bulk attendance submission for a batch.
    A coach submits attendance for all students in a batch at once.
    """
    batch_id: int
    date: date
    entries: list[AttendanceMarkEntry]


class AttendanceApproveRequest(BaseModel):
    """Admin approves or rejects a batch's attendance for a date."""
    batch_id: int
    date: date
    approved: bool  # True = approve, False = reject


class AttendanceRecord(BaseModel):
    id: int
    student_id: int
    student_name: str | None = None
    coach_id: int
    batch_id: int
    date: date
    present: bool
    status: str
    created_at: datetime

    model_config = {"from_attributes": True}


class AttendanceReport(BaseModel):
    """Attendance summary for a student over a period."""
    student_id: int
    student_name: str
    total_days: int
    present_days: int
    absent_days: int
    attendance_percentage: float
