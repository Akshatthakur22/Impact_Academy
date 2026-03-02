"""
Impact Academy — JWT Authentication Middleware
Extracts and validates the Bearer token, loads the user from DB.
"""

from fastapi import Depends
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import joinedload

from app.database import get_db
from app.models.user import User
from app.utils.security import decode_token
from app.utils.exceptions import UnauthorizedException

# This tells FastAPI/Swagger where the login endpoint is
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/v1/auth/login")


async def get_current_user(
    token: str = Depends(oauth2_scheme),
    db: AsyncSession = Depends(get_db),
) -> User:
    """
    FastAPI dependency: decode JWT → load User from DB.

    This is the FIRST link in the authorization chain.
    Every protected endpoint depends on this (either directly
    or through RoleChecker).

    Returns the full User ORM object with:
    - role (eager-loaded)
    - coach_profile (if role=coach)
    - parent_profile (if role=parent)
    """
    payload = decode_token(token)
    if payload is None:
        raise UnauthorizedException("Token is invalid or expired.")

    # Ensure this is an access token, not a refresh token
    if payload.get("type") != "access":
        raise UnauthorizedException("Invalid token type. Use an access token.")

    user_id = payload.get("sub")
    if user_id is None:
        raise UnauthorizedException("Token payload is missing 'sub' claim.")

    # Load user with role eagerly loaded
    stmt = (
        select(User)
        .options(
            joinedload(User.role),
            joinedload(User.coach_profile),
            joinedload(User.parent_profile),
        )
        .where(User.id == int(user_id))
    )
    result = await db.execute(stmt)
    user = result.unique().scalar_one_or_none()

    if user is None:
        raise UnauthorizedException("User account no longer exists.")

    if user.status.value != "active":
        raise UnauthorizedException(f"Account is {user.status.value}.")

    return user
