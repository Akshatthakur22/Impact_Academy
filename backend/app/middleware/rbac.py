"""
Impact Academy — Role-Based Access Control (RBAC) via Dependency Injection

This module implements the THREE LEVELS of authorization:

Level 1: Authentication     → "Are you logged in?"     → get_current_user (auth.py)
Level 2: Role Authorization → "Are you allowed here?"  → RoleChecker (this file)
Level 3: Data Authorization → "Is this YOUR data?"     → verify_* helpers (this file)

Usage in route handlers:

    @router.get("/admin-only")
    async def admin_endpoint(
        user: User = Depends(RoleChecker(["admin"]))
    ):
        ...

    @router.get("/students")
    async def list_students(
        user: User = Depends(RoleChecker(["admin", "coach", "parent"])),
        db: AsyncSession = Depends(get_db),
    ):
        # Level 3: filter data based on role
        if user.role.name == "admin":
            return all_students(db)
        elif user.role.name == "coach":
            return students_in_coach_batches(db, user.coach_profile.id)
        elif user.role.name == "parent":
            return parent_children_only(db, user.parent_profile.id)
"""

from fastapi import Depends
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.middleware.auth import get_current_user
from app.models.user import User
from app.models.batch import Batch
from app.models.student import Student
from app.utils.exceptions import ForbiddenException


class RoleChecker:
    """
    Callable dependency that enforces role-based access.

    How it works:
    1. FastAPI calls RoleChecker.__call__()
    2. Which depends on get_current_user (JWT validation + DB load)
    3. Checks if the user's role is in the allowed list
    4. Returns the User object for use in the route handler

    The dependency chain is resolved automatically by FastAPI:
        RoleChecker → get_current_user → oauth2_scheme → Header("Authorization")
    """

    def __init__(self, allowed_roles: list[str]):
        self.allowed_roles = allowed_roles

    async def __call__(self, user: User = Depends(get_current_user)) -> User:
        if user.role.name not in self.allowed_roles:
            raise ForbiddenException(
                f"Role '{user.role.name}' is not authorized for this action. "
                f"Required: {', '.join(self.allowed_roles)}."
            )
        return user


# ── Level 3: Object-Level Permission Helpers ────────────────────────

async def verify_coach_owns_batch(
    coach_id: int,
    batch_id: int,
    db: AsyncSession,
) -> Batch:
    """
    Verify that a coach is assigned to a specific batch.
    Raises ForbiddenException if the coach doesn't own the batch.

    Used in: POST /attendance/mark, GET /attendance/batch/{id}
    """
    stmt = select(Batch).where(Batch.id == batch_id, Batch.coach_id == coach_id)
    result = await db.execute(stmt)
    batch = result.scalar_one_or_none()

    if batch is None:
        raise ForbiddenException(
            f"Coach is not assigned to batch {batch_id}."
        )
    return batch


async def verify_parent_owns_student(
    parent_id: int,
    student_id: int,
    db: AsyncSession,
) -> Student:
    """
    Verify that a parent is the guardian of a specific student.
    Raises ForbiddenException if the student doesn't belong to this parent.

    Used in: GET /attendance/student/{id}, POST /payments/create-order
    """
    stmt = select(Student).where(
        Student.id == student_id, Student.parent_id == parent_id
    )
    result = await db.execute(stmt)
    student = result.scalar_one_or_none()

    if student is None:
        raise ForbiddenException(
            f"Student {student_id} is not linked to your account."
        )
    return student
