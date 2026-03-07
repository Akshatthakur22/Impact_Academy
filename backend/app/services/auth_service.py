"""
Impact Academy — Auth Service
Handles registration, login, and token refresh.
Pure business logic — no HTTP concerns.
"""

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import joinedload

from app.models.user import User, Role
from app.models.coach import Coach
from app.models.parent import Parent
from app.schemas.auth import RegisterRequest, LoginRequest
from app.utils.security import (
    hash_password,
    verify_password,
    create_access_token,
    create_refresh_token,
    decode_token,
)
from app.utils.exceptions import (
    BadRequestException,
    DuplicateException,
    UnauthorizedException,
)


async def register_user(data: RegisterRequest, db: AsyncSession) -> dict:
    """
    Register a new user with the appropriate role profile.

    Flow:
    1. Validate role exists
    2. Check for duplicate email
    3. Create User row
    4. Create Coach/Parent profile if applicable
    5. Generate JWT tokens
    6. Return tokens + user brief
    """
    # 1. Validate role
    role_stmt = select(Role).where(Role.name == data.role)
    result = await db.execute(role_stmt)
    role = result.scalar_one_or_none()
    if role is None:
        raise BadRequestException(f"Invalid role: '{data.role}'. Must be admin, coach, or parent.")

    # 2. Check duplicate email
    existing = await db.execute(select(User).where(User.email == data.email))
    if existing.scalar_one_or_none():
        raise DuplicateException("User", "email", data.email)

    # 3. Create user
    user = User(
        name=data.name,
        email=data.email,
        phone=data.phone,
        password_hash=hash_password(data.password),
        role_id=role.id,
    )
    db.add(user)
    await db.flush()  # Get user.id without committing

    # 4. Create role-specific profile
    if data.role == "coach":
        coach = Coach(
            user_id=user.id,
            home_branch_id=data.home_branch_id or 1,
            specialization=data.specialization,
        )
        db.add(coach)
    elif data.role == "parent":
        parent = Parent(user_id=user.id)
        db.add(parent)

    await db.flush()

    # 5. Generate tokens
    token_data = {"sub": str(user.id), "role": role.name}
    access_token = create_access_token(token_data)
    refresh_token = create_refresh_token(token_data)

    return {
        "access_token": access_token,
        "refresh_token": refresh_token,
        "token_type": "bearer",
        "user": {
            "id": user.id,
            "system_id": user.system_id,
            "name": user.name,
            "email": user.email,
            "role": role.name,
        },
    }


async def login_user(data: LoginRequest, db: AsyncSession) -> dict:
    """
    Authenticate user and return JWT tokens.

    Returns the same structure as register_user for frontend consistency.
    """
    stmt = (
        select(User)
        .options(joinedload(User.role))
        .where((User.email == data.identifier) | (User.system_id == data.identifier))
    )
    result = await db.execute(stmt)
    user = result.unique().scalar_one_or_none()

    if user is None or not verify_password(data.password, user.password_hash):
        raise UnauthorizedException("Invalid email or password.")

    if user.status.value != "active":
        raise UnauthorizedException(f"Account is {user.status.value}. Contact admin.")

    token_data = {"sub": str(user.id), "role": user.role.name}
    access_token = create_access_token(token_data)
    refresh_token = create_refresh_token(token_data)

    return {
        "access_token": access_token,
        "refresh_token": refresh_token,
        "token_type": "bearer",
        "user": {
            "id": user.id,
            "system_id": user.system_id,
            "name": user.name,
            "email": user.email,
            "role": user.role.name,
        },
    }


async def refresh_tokens(refresh_token_str: str, db: AsyncSession) -> dict:
    """
    Generate new access/refresh tokens from a valid refresh token.

    Security checks:
    1. Token must decode successfully
    2. Token type must be "refresh" (prevents access tokens from being used)
    3. User must still exist and be active
    """
    payload = decode_token(refresh_token_str)
    if payload is None:
        raise UnauthorizedException("Refresh token is invalid or expired.")

    if payload.get("type") != "refresh":
        raise UnauthorizedException("Invalid token type. Expected a refresh token.")

    user_id = payload.get("sub")
    stmt = (
        select(User)
        .options(joinedload(User.role))
        .where(User.id == int(user_id))
    )
    result = await db.execute(stmt)
    user = result.unique().scalar_one_or_none()

    if user is None:
        raise UnauthorizedException("User account no longer exists.")

    if user.status.value != "active":
        raise UnauthorizedException(f"Account is {user.status.value}.")

    token_data = {"sub": str(user.id), "role": user.role.name}
    new_access = create_access_token(token_data)
    new_refresh = create_refresh_token(token_data)

    return {
        "access_token": new_access,
        "refresh_token": new_refresh,
        "token_type": "bearer",
        "user": {
            "id": user.id,
            "system_id": user.system_id,
            "name": user.name,
            "email": user.email,
            "role": user.role.name,
        },
    }
