"""
Impact Academy — Analytics API Routes (Admin only)
Operational Command Center endpoints.
"""

from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.middleware.rbac import RoleChecker
from app.models.user import User
from app.services import analytics_service

router = APIRouter(prefix="/analytics", tags=["Analytics"])


@router.get("/dashboard")
async def dashboard_summary(
    branch_id: int | None = Query(None, description="Filter by branch"),
    user: User = Depends(RoleChecker(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    """Get the admin dashboard summary — all key metrics."""
    return await analytics_service.get_dashboard_summary(db, branch_id)


@router.get("/daily-snapshot")
async def daily_snapshot(
    branch_id: int | None = Query(None, description="Filter by branch"),
    user: User = Depends(RoleChecker(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    """Operational metrics for TODAY."""
    return await analytics_service.get_daily_snapshot(db, branch_id)


@router.get("/action-items")
async def action_items(
    branch_id: int | None = Query(None, description="Filter by branch"),
    user: User = Depends(RoleChecker(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    """Actionable lists of things requiring attention."""
    return await analytics_service.get_action_items(db, branch_id)
