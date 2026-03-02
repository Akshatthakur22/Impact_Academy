"""
Impact Academy — Batches API Routes
"""

from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.middleware.rbac import RoleChecker
from app.models.user import User
from app.schemas.batch import BatchCreate, BatchUpdate
from app.services import batch_service

router = APIRouter(prefix="/batches", tags=["Batches"])


@router.get("")
async def list_batches(
    active_only: bool = Query(True),
    branch_id: int | None = Query(None),
    skip: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=100),
    user: User = Depends(RoleChecker(["admin", "coach"])),
    db: AsyncSession = Depends(get_db),
):
    """
    List batches.
    - Admin: all batches
    - Coach: only their assigned batches
    """
    coach_id = None
    if user.role.name == "coach" and user.coach_profile:
        coach_id = user.coach_profile.id

    return await batch_service.list_batches(db, coach_id, branch_id, active_only, skip, limit)


@router.get("/daily-schedule")
async def get_daily_schedule(
    branch_id: int | None = Query(None),
    date: str | None = Query("today"),
    user: User = Depends(RoleChecker(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    """Get the daily schedule of batches with attendance status."""
    return await batch_service.get_daily_schedule(db, branch_id, date)


@router.get("/{batch_id}")
async def get_batch(
    batch_id: int,
    user: User = Depends(RoleChecker(["admin", "coach"])),
    db: AsyncSession = Depends(get_db),
):
    """Get batch details."""
    batch = await batch_service.get_batch(batch_id, db)
    return {
        "id": batch.id,
        "name": batch.name,
        "coach_id": batch.coach_id,
        "coach_name": batch.coach.user.name if batch.coach and batch.coach.user else None,
        "schedule": batch.schedule,
        "max_capacity": batch.max_capacity,
        "is_active": batch.is_active,
    }


@router.post("", status_code=201)
async def create_batch(
    data: BatchCreate,
    user: User = Depends(RoleChecker(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    """Create a new batch (admin only)."""
    batch = await batch_service.create_batch(data, db)
    return {"message": "Batch created.", "batch_id": batch.id}


@router.put("/{batch_id}")
async def update_batch(
    batch_id: int,
    data: BatchUpdate,
    user: User = Depends(RoleChecker(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    """Update batch details (admin only)."""
    batch = await batch_service.update_batch(batch_id, data, db)
    return {"message": "Batch updated.", "batch_id": batch.id}


@router.delete("/{batch_id}")
async def delete_batch(
    batch_id: int,
    user: User = Depends(RoleChecker(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    """Deactivate a batch (admin only)."""
    await batch_service.delete_batch(batch_id, db)
    return {"message": "Batch deactivated."}


@router.get("/{batch_id}/students")
async def get_batch_students(
    batch_id: int,
    user: User = Depends(RoleChecker(["admin", "coach"])),
    db: AsyncSession = Depends(get_db),
):
    """Get all students currently enrolled in a batch."""
    return await batch_service.get_batch_students(batch_id, db)


@router.post("/{batch_id}/enroll/{student_id}", status_code=201)
async def enroll_student(
    batch_id: int,
    student_id: int,
    user: User = Depends(RoleChecker(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    """Enroll a student in a batch (admin only)."""
    enrollment = await batch_service.enroll_student(batch_id, student_id, db)
    return {"message": "Student enrolled.", "enrollment_id": enrollment.id}


@router.delete("/{batch_id}/remove/{student_id}")
async def remove_student(
    batch_id: int,
    student_id: int,
    user: User = Depends(RoleChecker(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    """Remove a student from a batch (admin only)."""
    await batch_service.remove_student(batch_id, student_id, db)
    return {"message": "Student removed from batch."}
