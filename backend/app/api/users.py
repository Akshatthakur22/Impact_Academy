"""
Impact Academy — Users API Routes (Admin only)
"""

from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.middleware.rbac import RoleChecker
from app.models.user import User
from app.schemas.user import UserUpdate
from app.services import user_service

router = APIRouter(prefix="/users", tags=["Users"])


@router.get("")
async def list_users(
    role: str | None = Query(None, description="Filter by role: admin, coach, parent"),
    status: str | None = Query(None, description="Filter by status: active, inactive, suspended"),
    skip: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=100),
    user: User = Depends(RoleChecker(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    """List all users (admin only)."""
    return await user_service.list_users(db, role, status, skip, limit)


@router.get("/{user_id}")
async def get_user(
    user_id: int,
    user: User = Depends(RoleChecker(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    """Get a single user by ID."""
    target = await user_service.get_user(user_id, db)
    return {
        "id": target.id,
        "name": target.name,
        "email": target.email,
        "phone": target.phone,
        "role": target.role.name,
        "status": target.status.value,
        "created_at": target.created_at.isoformat() if target.created_at else None,
    }


@router.put("/{user_id}")
async def update_user(
    user_id: int,
    data: UserUpdate,
    user: User = Depends(RoleChecker(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    """Update a user's details."""
    updated = await user_service.update_user(user_id, data, db)
    return {"message": "User updated.", "user_id": updated.id}


@router.delete("/{user_id}")
async def delete_user(
    user_id: int,
    user: User = Depends(RoleChecker(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    """Soft-delete a user (set status to inactive)."""
    await user_service.delete_user(user_id, db)
    return {"message": "User deactivated."}
