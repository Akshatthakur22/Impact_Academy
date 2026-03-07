"""
Impact Academy — Public API Routes
Unauthenticated endpoints for the marketing website.

These endpoints are intentionally open — NO JWT required.
Data is sanitized to prevent PII leakage.
"""

from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.schemas.public import (
    ProgramPublic,
    BranchPublic,
    TeamMemberPublic,
    AchievementPublic,
    AcademyStats,
    EnrollmentCreateRequest,
    EnrollmentCreateResponse,
)
from app.services import public_service

router = APIRouter(prefix="/public", tags=["Public Website"])


@router.get("/programs", response_model=list[ProgramPublic])
async def list_programs(db: AsyncSession = Depends(get_db)):
    """List all active programs — no auth required."""
    return await public_service.get_public_programs(db)


@router.get("/programs/{slug}")
async def get_program(slug: str, db: AsyncSession = Depends(get_db)):
    """Get a single program by slug — no auth required."""
    return await public_service.get_public_program_by_slug(slug, db)


@router.get("/branches", response_model=list[BranchPublic])
async def list_branches(db: AsyncSession = Depends(get_db)):
    """List all active branch locations — no auth required."""
    return await public_service.get_public_branches(db)


@router.get("/team", response_model=list[TeamMemberPublic])
async def list_team(db: AsyncSession = Depends(get_db)):
    """List coach profiles for the team page — no auth, no PII."""
    return await public_service.get_public_team(db)


@router.get("/achievements", response_model=list[AchievementPublic])
async def list_achievements(db: AsyncSession = Depends(get_db)):
    """List featured achievements — student first name only."""
    return await public_service.get_public_achievements(db)


@router.get("/stats", response_model=AcademyStats)
async def get_stats(db: AsyncSession = Depends(get_db)):
    """Get aggregated academy statistics — no PII."""
    return await public_service.get_academy_stats(db)


@router.post("/enroll", response_model=EnrollmentCreateResponse)
async def enroll(
    data: EnrollmentCreateRequest,
    db: AsyncSession = Depends(get_db),
):
    """
    Submit an enrollment request from the public website.
    No auth required. Creates a pending request for admin review.
    """
    enrollment = await public_service.create_enrollment_request(data, db)
    return {
        "message": "Enrollment request submitted successfully! We will contact you within 24 hours.",
        "enrollment_id": enrollment.id,
    }
