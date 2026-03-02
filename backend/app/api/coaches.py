"""
Impact Academy — Coaches API Routes
"""

from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.middleware.rbac import RoleChecker
from app.models.user import User
from app.schemas.coach import CoachUpdate
from app.services import coach_service

router = APIRouter(prefix="/coaches", tags=["Coaches"])


@router.get("")
async def list_coaches(
    status: str | None = Query(None),
    skip: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=100),
    user: User = Depends(RoleChecker(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    """List all coaches (admin only)."""
    return await coach_service.list_coaches(db, status, skip, limit)


@router.get("/me")
async def get_my_profile(
    user: User = Depends(RoleChecker(["coach"])),
    db: AsyncSession = Depends(get_db),
):
    """Get the logged-in coach's own profile."""
    coach = await coach_service.get_coach_by_user_id(user.id, db)
    return {
        "id": coach.id,
        "user_id": coach.user_id,
        "specialization": coach.specialization,
        "joining_date": coach.joining_date.isoformat() if coach.joining_date else None,
        "status": coach.status,
    }


@router.get("/{coach_id}")
async def get_coach(
    coach_id: int,
    user: User = Depends(RoleChecker(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    """Get a coach's details."""
    coach = await coach_service.get_coach(coach_id, db)
    return {
        "id": coach.id,
        "user_id": coach.user_id,
        "user_name": coach.user.name,
        "user_email": coach.user.email,
        "specialization": coach.specialization,
        "joining_date": coach.joining_date.isoformat() if coach.joining_date else None,
        "status": coach.status,
        "batches": [
            {"id": b.id, "name": b.name, "schedule": b.schedule}
            for b in coach.batches
        ],
    }


@router.put("/{coach_id}")
async def update_coach(
    coach_id: int,
    data: CoachUpdate,
    user: User = Depends(RoleChecker(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    """Update a coach's profile."""
    coach = await coach_service.update_coach(coach_id, data, db)
    return {"message": "Coach updated.", "coach_id": coach.id}


@router.get("/{coach_id}/performance")
async def get_coach_performance(
    coach_id: int,
    user: User = Depends(RoleChecker(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    """Get performance metrics for a coach."""
    return await coach_service.get_coach_performance(coach_id, db)
