"""
Impact Academy — Branches API
"""

from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.models.branch import Branch
from app.schemas.branch import BranchResponse

router = APIRouter(prefix="/branches", tags=["Branches"])


@router.get("", response_model=list[BranchResponse])
async def list_branches(
    active_only: bool = True,
    db: AsyncSession = Depends(get_db),
):
    """Get list of branches."""
    stmt = select(Branch).order_by(Branch.name)
    if active_only:
        stmt = stmt.where(Branch.status == "active")

    result = await db.execute(stmt)
    branches = result.scalars().all()
    return branches
