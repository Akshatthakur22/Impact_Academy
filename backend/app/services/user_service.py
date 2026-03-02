"""
Impact Academy — User Service
Admin-level user management: list, update, deactivate.
Registration is handled by auth_service — this is for post-registration management.
"""

from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import joinedload

from app.models.user import User, UserStatus, Role
from app.schemas.user import UserUpdate
from app.utils.exceptions import NotFoundException, DuplicateException


async def list_users(
    db: AsyncSession,
    role_filter: str | None = None,
    status_filter: str | None = None,
    skip: int = 0,
    limit: int = 50,
) -> dict:
    """List users with optional filters and pagination."""
    stmt = select(User).options(joinedload(User.role))

    if role_filter:
        stmt = stmt.join(User.role).where(Role.name == role_filter)
    if status_filter:
        stmt = stmt.where(User.status == UserStatus(status_filter))

    # Count total
    count_stmt = select(func.count()).select_from(stmt.subquery())
    total = (await db.execute(count_stmt)).scalar() or 0

    # Fetch page
    stmt = stmt.offset(skip).limit(limit).order_by(User.created_at.desc())
    result = await db.execute(stmt)
    users = result.unique().scalars().all()

    return {
        "total": total,
        "users": [
            {
                "id": u.id,
                "name": u.name,
                "email": u.email,
                "phone": u.phone,
                "role": u.role.name,
                "status": u.status.value,
                "created_at": u.created_at.isoformat(),
            }
            for u in users
        ],
    }


async def get_user(user_id: int, db: AsyncSession) -> User:
    """Get a single user by ID."""
    stmt = select(User).options(joinedload(User.role)).where(User.id == user_id)
    result = await db.execute(stmt)
    user = result.unique().scalar_one_or_none()
    if not user:
        raise NotFoundException("User", user_id)
    return user


async def update_user(user_id: int, data: UserUpdate, db: AsyncSession) -> User:
    """Update user fields. Only non-None fields are applied."""
    user = await get_user(user_id, db)

    if data.email and data.email != user.email:
        existing = await db.execute(select(User).where(User.email == data.email))
        if existing.scalar_one_or_none():
            raise DuplicateException("User", "email", data.email)

    update_fields = data.model_dump(exclude_unset=True)
    if "status" in update_fields and update_fields["status"]:
        update_fields["status"] = UserStatus(update_fields["status"])

    for field, value in update_fields.items():
        setattr(user, field, value)

    await db.flush()
    return user


async def delete_user(user_id: int, db: AsyncSession) -> None:
    """Soft-delete a user by setting status to 'inactive'."""
    user = await get_user(user_id, db)
    user.status = UserStatus.INACTIVE
    await db.flush()
