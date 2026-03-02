"""
Impact Academy — Coach Service
Coach profile management and performance tracking.
"""

from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import joinedload

from app.models.coach import Coach
from app.models.user import User
from app.models.batch import Batch
from app.models.student import Student
from app.models.attendance import Attendance
from app.schemas.coach import CoachUpdate
from app.utils.exceptions import NotFoundException


async def list_coaches(
    db: AsyncSession,
    status_filter: str | None = None,
    branch_id: int | None = None,
    skip: int = 0,
    limit: int = 50,
) -> dict:
    """List all coaches with their user info and batch counts."""
    stmt = (
        select(Coach)
        .options(joinedload(Coach.user))
        .join(Coach.user)
    )

    if status_filter:
        stmt = stmt.where(Coach.status == status_filter)
    if branch_id:
        stmt = stmt.where(Coach.home_branch_id == branch_id)

    count_stmt = select(func.count()).select_from(stmt.subquery())
    total = (await db.execute(count_stmt)).scalar() or 0

    stmt = stmt.offset(skip).limit(limit).order_by(User.name)
    result = await db.execute(stmt)
    coaches = result.unique().scalars().all()

    coach_list = []
    for c in coaches:
        # Get batch count
        batch_count_stmt = select(func.count()).where(Batch.coach_id == c.id)
        batch_count = (await db.execute(batch_count_stmt)).scalar() or 0

        coach_list.append({
            "id": c.id,
            "home_branch_id": c.home_branch_id,
            "user_id": c.user_id,
            "user_name": c.user.name,
            "user_email": c.user.email,
            "specialization": c.specialization,
            "joining_date": c.joining_date.isoformat() if c.joining_date else None,
            "status": c.status,
            "batch_count": batch_count,
        })

    return {"total": total, "coaches": coach_list}


async def get_coach(coach_id: int, db: AsyncSession) -> Coach:
    """Get a single coach with user info."""
    stmt = (
        select(Coach)
        .options(joinedload(Coach.user), joinedload(Coach.batches))
        .where(Coach.id == coach_id)
    )
    result = await db.execute(stmt)
    coach = result.unique().scalar_one_or_none()
    if not coach:
        raise NotFoundException("Coach", coach_id)
    return coach


async def get_coach_by_user_id(user_id: int, db: AsyncSession) -> Coach:
    """Get coach profile by user_id (used after auth)."""
    stmt = select(Coach).where(Coach.user_id == user_id)
    result = await db.execute(stmt)
    coach = result.scalar_one_or_none()
    if not coach:
        raise NotFoundException("Coach profile for user", user_id)
    return coach


async def update_coach(
    coach_id: int, data: CoachUpdate, db: AsyncSession
) -> Coach:
    """Update coach profile fields."""
    coach = await get_coach(coach_id, db)
    update_fields = data.model_dump(exclude_unset=True)
    for field, value in update_fields.items():
        setattr(coach, field, value)
    await db.flush()
    return coach


async def get_coach_performance(coach_id: int, db: AsyncSession) -> dict:
    """
    Calculate coach performance metrics:
    - Number of batches
    - Total students across batches
    - Average attendance rate
    """
    coach = await get_coach(coach_id, db)

    batch_count = (
        await db.execute(select(func.count()).where(Batch.coach_id == coach_id))
    ).scalar() or 0

    student_count = (
        await db.execute(select(func.count()).where(Student.coach_id == coach_id))
    ).scalar() or 0

    # Attendance rate
    total_records = (
        await db.execute(
            select(func.count()).where(Attendance.coach_id == coach_id)
        )
    ).scalar() or 0

    present_records = (
        await db.execute(
            select(func.count()).where(
                Attendance.coach_id == coach_id,
                Attendance.present == True,  # noqa: E712
            )
        )
    ).scalar() or 0

    attendance_rate = (
        round(present_records / total_records * 100, 2) if total_records > 0 else 0.0
    )

    return {
        "coach_id": coach_id,
        "coach_name": coach.user.name,
        "total_batches": batch_count,
        "total_students": student_count,
        "attendance_rate": attendance_rate,
        "total_sessions": total_records,
    }
