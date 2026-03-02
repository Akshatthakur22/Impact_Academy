"""
Impact Academy — Attendance Service
Handles marking, approval, and reporting.
"""

from datetime import date, datetime

from sqlalchemy import select, func, and_
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import joinedload

from app.models.attendance import Attendance, AttendanceApprovalStatus
from app.models.batch import BatchStudent
from app.models.student import Student
from app.schemas.attendance import (
    AttendanceMarkRequest,
    AttendanceApproveRequest,
    AttendanceReport,
)
from app.utils.exceptions import BadRequestException, NotFoundException


async def mark_attendance(
    data: AttendanceMarkRequest,
    coach_id: int,
    db: AsyncSession,
) -> list[Attendance]:
    """
    Mark attendance for an entire batch in one operation.

    Validation:
    1. Each student must be currently enrolled in the batch
    2. No duplicate attendance for the same student+batch+date
       (handled by DB unique constraint, caught gracefully)

    The attendance status is set to 'submitted' — admin must approve.
    """
    # Get currently enrolled students in this batch
    enrolled_stmt = (
        select(BatchStudent.student_id)
        .where(
            BatchStudent.batch_id == data.batch_id,
            BatchStudent.left_at.is_(None),  # Currently active
        )
    )
    result = await db.execute(enrolled_stmt)
    enrolled_ids = {row[0] for row in result.fetchall()}

    records = []
    for entry in data.entries:
        if entry.student_id not in enrolled_ids:
            raise BadRequestException(
                f"Student {entry.student_id} is not currently enrolled in batch {data.batch_id}."
            )

        # Check for existing attendance (prevent duplicates gracefully)
        existing_stmt = select(Attendance).where(
            Attendance.student_id == entry.student_id,
            Attendance.batch_id == data.batch_id,
            Attendance.date == data.date,
        )
        existing = await db.execute(existing_stmt)
        if existing.scalar_one_or_none():
            raise BadRequestException(
                f"Attendance already marked for student {entry.student_id} "
                f"in batch {data.batch_id} on {data.date}."
            )

        record = Attendance(
            student_id=entry.student_id,
            coach_id=coach_id,
            batch_id=data.batch_id,
            date=data.date,
            present=entry.present,
            status=AttendanceApprovalStatus.SUBMITTED,
        )
        db.add(record)
        records.append(record)

    await db.flush()
    return records


async def approve_attendance(
    data: AttendanceApproveRequest,
    admin_user_id: int,
    db: AsyncSession,
) -> int:
    """
    Admin approves or rejects a batch's attendance for a specific date.
    Returns the number of records updated.
    """
    stmt = select(Attendance).where(
        Attendance.batch_id == data.batch_id,
        Attendance.date == data.date,
        Attendance.status == AttendanceApprovalStatus.SUBMITTED,
    )
    result = await db.execute(stmt)
    records = result.scalars().all()

    if not records:
        raise NotFoundException("Attendance records", f"batch={data.batch_id}, date={data.date}")

    new_status = (
        AttendanceApprovalStatus.APPROVED if data.approved
        else AttendanceApprovalStatus.REJECTED
    )

    for record in records:
        record.status = new_status
        record.approved_by = admin_user_id
        record.approved_at = datetime.utcnow()

    await db.flush()
    return len(records)


async def get_batch_attendance(
    batch_id: int,
    target_date: date,
    db: AsyncSession,
) -> list[Attendance]:
    """Get all attendance records for a batch on a specific date."""
    stmt = (
        select(Attendance)
        .options(joinedload(Attendance.student))
        .where(
            Attendance.batch_id == batch_id,
            Attendance.date == target_date,
        )
        .order_by(Attendance.student_id)
    )
    result = await db.execute(stmt)
    return result.unique().scalars().all()


async def get_student_attendance_report(
    student_id: int,
    start_date: date | None,
    end_date: date | None,
    db: AsyncSession,
) -> AttendanceReport:
    """
    Generate attendance report for a single student.
    Optionally filtered by date range.
    """
    # Verify student exists
    student = await db.get(Student, student_id)
    if not student:
        raise NotFoundException("Student", student_id)

    conditions = [Attendance.student_id == student_id]
    if start_date:
        conditions.append(Attendance.date >= start_date)
    if end_date:
        conditions.append(Attendance.date <= end_date)

    # Total sessions
    total_stmt = select(func.count(Attendance.id)).where(and_(*conditions))
    total_result = await db.execute(total_stmt)
    total_days = total_result.scalar() or 0

    # Present days
    present_stmt = select(func.count(Attendance.id)).where(
        and_(*conditions, Attendance.present == True)  # noqa: E712
    )
    present_result = await db.execute(present_stmt)
    present_days = present_result.scalar() or 0

    absent_days = total_days - present_days
    percentage = (present_days / total_days * 100) if total_days > 0 else 0.0

    return AttendanceReport(
        student_id=student_id,
        student_name=student.name,
        total_days=total_days,
        present_days=present_days,
        absent_days=absent_days,
        attendance_percentage=round(percentage, 2),
    )
