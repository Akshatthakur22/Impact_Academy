"""
Impact Academy — Notification Service
In-app notification management.
"""

from sqlalchemy import select, func, update
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.notification import Notification
from app.utils.exceptions import NotFoundException


async def get_user_notifications(
    user_id: int,
    db: AsyncSession,
    unread_only: bool = False,
    skip: int = 0,
    limit: int = 20,
) -> dict:
    """Get notifications for a user."""
    stmt = select(Notification).where(Notification.user_id == user_id)

    if unread_only:
        stmt = stmt.where(Notification.is_read == False)  # noqa

    count_stmt = select(func.count()).select_from(stmt.subquery())
    total = (await db.execute(count_stmt)).scalar() or 0

    # Unread count (always compute)
    unread_count = (
        await db.execute(
            select(func.count()).where(
                Notification.user_id == user_id,
                Notification.is_read == False,  # noqa
            )
        )
    ).scalar() or 0

    stmt = stmt.offset(skip).limit(limit).order_by(Notification.created_at.desc())
    result = await db.execute(stmt)
    notifications = result.scalars().all()

    return {
        "total": total,
        "unread_count": unread_count,
        "notifications": [
            {
                "id": n.id,
                "title": n.title,
                "message": n.message,
                "type": n.type,
                "is_read": n.is_read,
                "created_at": n.created_at.isoformat() if n.created_at else None,
            }
            for n in notifications
        ],
    }


async def mark_as_read(
    notification_id: int,
    user_id: int,
    db: AsyncSession,
) -> None:
    """Mark a single notification as read."""
    stmt = select(Notification).where(
        Notification.id == notification_id,
        Notification.user_id == user_id,
    )
    result = await db.execute(stmt)
    notif = result.scalar_one_or_none()
    if not notif:
        raise NotFoundException("Notification", notification_id)

    notif.is_read = True
    await db.flush()


async def mark_all_as_read(user_id: int, db: AsyncSession) -> int:
    """Mark all notifications as read for a user. Returns count updated."""
    stmt = (
        update(Notification)
        .where(
            Notification.user_id == user_id,
            Notification.is_read == False,  # noqa
        )
        .values(is_read=True)
    )
    result = await db.execute(stmt)
    await db.flush()
    return result.rowcount


async def create_notification(
    user_id: int,
    title: str,
    message: str,
    notif_type: str,
    db: AsyncSession,
) -> Notification:
    """Create a new notification for a user."""
    notif = Notification(
        user_id=user_id,
        title=title,
        message=message,
        type=notif_type,
    )
    db.add(notif)
    await db.flush()
    return notif
