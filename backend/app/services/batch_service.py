"""
Impact Academy — Batch Service
Batch CRUD and enrollment management.
"""

from datetime import datetime

from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import joinedload

from app.models.batch import Batch, BatchStudent
from app.models.coach import Coach
from app.models.student import Student
from app.models.attendance import Attendance
from app.schemas.batch import BatchCreate, BatchUpdate
from app.utils.exceptions import NotFoundException, BadRequestException


async def list_batches(
    db: AsyncSession,
    coach_id: int | None = None,
    branch_id: int | None = None,
    active_only: bool = True,
    skip: int = 0,
    limit: int = 50,
) -> dict:
    """List batches with current enrollment count."""
    stmt = select(Batch).options(joinedload(Batch.coach).joinedload(Coach.user))

    if coach_id:
        stmt = stmt.where(Batch.coach_id == coach_id)
    if branch_id:
        stmt = stmt.where(Batch.branch_id == branch_id)
    if active_only:
        stmt = stmt.where(Batch.is_active == True)  # noqa: E712

    count_stmt = select(func.count()).select_from(stmt.subquery())
    total = (await db.execute(count_stmt)).scalar() or 0

    stmt = stmt.offset(skip).limit(limit).order_by(Batch.name)
    result = await db.execute(stmt)
    batches = result.unique().scalars().all()

    batch_list = []
    for b in batches:
        strength = (
            await db.execute(
                select(func.count()).where(
                    BatchStudent.batch_id == b.id,
                    BatchStudent.left_at.is_(None),
                )
            )
        ).scalar() or 0

        batch_list.append({
            "id": b.id,
            "branch_id": b.branch_id,
            "name": b.name,
            "coach_id": b.coach_id,
            "coach_name": b.coach.user.name if b.coach and b.coach.user else None,
            "schedule": b.schedule,
            "max_capacity": b.max_capacity,
            "is_active": b.is_active,
            "current_strength": strength,
            "created_at": b.created_at.isoformat() if b.created_at else None,
        })

    return {"total": total, "batches": batch_list}


async def get_batch(batch_id: int, db: AsyncSession) -> Batch:
    """Get a single batch with coach info."""
    stmt = (
        select(Batch)
        .options(joinedload(Batch.coach).joinedload(Coach.user))
        .where(Batch.id == batch_id)
    )
    result = await db.execute(stmt)
    batch = result.unique().scalar_one_or_none()
    if not batch:
        raise NotFoundException("Batch", batch_id)
    return batch


async def create_batch(data: BatchCreate, db: AsyncSession) -> Batch:
    """Create a new batch."""
    batch = Batch(**data.model_dump())
    db.add(batch)
    await db.flush()
    return batch


async def update_batch(
    batch_id: int, data: BatchUpdate, db: AsyncSession
) -> Batch:
    """Update batch details."""
    batch = await get_batch(batch_id, db)
    update_fields = data.model_dump(exclude_unset=True)
    for field, value in update_fields.items():
        setattr(batch, field, value)
    await db.flush()
    return batch


async def delete_batch(batch_id: int, db: AsyncSession) -> None:
    """Soft-delete a batch by deactivating it."""
    batch = await get_batch(batch_id, db)
    batch.is_active = False
    await db.flush()


async def get_batch_students(batch_id: int, db: AsyncSession) -> list[dict]:
    """Get all currently enrolled students in a batch."""
    stmt = (
        select(Student)
        .join(BatchStudent, BatchStudent.student_id == Student.id)
        .where(
            BatchStudent.batch_id == batch_id,
            BatchStudent.left_at.is_(None),
        )
        .order_by(Student.name)
    )
    result = await db.execute(stmt)
    students = result.scalars().all()

    return [
        {
            "id": s.id,
            "name": s.name,
            "age": s.age,
            "status": s.status.value,
            "membership_end": s.membership_end.isoformat() if s.membership_end else None,
        }
        for s in students
    ]


async def enroll_student(
    batch_id: int, student_id: int, db: AsyncSession
) -> BatchStudent:
    """Enroll a student in a batch (admin action)."""
    batch = await get_batch(batch_id, db)

    # Check capacity
    current = (
        await db.execute(
            select(func.count()).where(
                BatchStudent.batch_id == batch_id,
                BatchStudent.left_at.is_(None),
            )
        )
    ).scalar() or 0

    if current >= batch.max_capacity:
        raise BadRequestException(
            f"Batch '{batch.name}' is at full capacity ({batch.max_capacity})."
        )

    # Check duplicate
    existing = await db.execute(
        select(BatchStudent).where(
            BatchStudent.batch_id == batch_id,
            BatchStudent.student_id == student_id,
            BatchStudent.left_at.is_(None),
        )
    )
    if existing.scalar_one_or_none():
        raise BadRequestException("Student is already enrolled in this batch.")

    enrollment = BatchStudent(batch_id=batch_id, student_id=student_id)
    db.add(enrollment)
    await db.flush()
    return enrollment


async def remove_student(
    batch_id: int, student_id: int, db: AsyncSession
) -> None:
    """Remove a student from a batch by setting left_at."""
    stmt = select(BatchStudent).where(
        BatchStudent.batch_id == batch_id,
        BatchStudent.student_id == student_id,
        BatchStudent.left_at.is_(None),
    )
    result = await db.execute(stmt)
    enrollment = result.scalar_one_or_none()
    if not enrollment:
        raise NotFoundException("Enrollment", f"batch={batch_id}, student={student_id}")

    enrollment.left_at = datetime.utcnow()
    await db.flush()


async def get_daily_schedule(db: AsyncSession, branch_id: int | None = None, date_filter: str | None = None) -> list[dict]:
    """Get the daily schedule of batches with attendance status."""
    from datetime import date
    target_date = date.fromisoformat(date_filter) if date_filter and date_filter != "today" else date.today()

    stmt = select(Batch).options(joinedload(Batch.coach).joinedload(Coach.user)).where(Batch.is_active == True)
    if branch_id:
        stmt = stmt.where(Batch.branch_id == branch_id)
    
    result = await db.execute(stmt)
    batches = result.scalars().all()

    # Get attendance status for these batches today
    att_stmt = select(Attendance.batch_id).where(Attendance.date == target_date).distinct()
    att_result = await db.execute(att_stmt)
    marked_batch_ids = {row[0] for row in att_result.fetchall()}

    schedule = []
    for b in batches:
        # Just getting the capacity count roughly (this could be optimized, but good enough for now)
        current = (await db.execute(select(func.count()).where(BatchStudent.batch_id == b.id, BatchStudent.left_at.is_(None)))).scalar() or 0
        schedule.append({
            "id": b.id,
            "name": b.name,
            "time": b.schedule,
            "coach_name": b.coach.user.name if b.coach and b.coach.user else "Unassigned",
            "capacity": f"{current}/{b.max_capacity}",
            "attendance_marked": b.id in marked_batch_ids
        })

    return schedule

