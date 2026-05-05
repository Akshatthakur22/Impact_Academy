"""
Impact Academy — Enrollment Management Service
Business logic for approving/rejecting enrollment requests.
"""

import secrets
import string
from sqlalchemy import select, update
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload
from typing import List, Optional

from app.models.enrollment_request import EnrollmentRequest, EnrollmentStatus
from app.models.user import Role, User
from app.models.student import Student
from app.models.parent import Parent
from app.models.branch import Branch
from app.models.program import Program
from app.models.batch import Batch
from app.utils.security import hash_password
from app.utils.exceptions import BadRequestException, NotFoundException
from app.services.email_service import email_service


async def get_enrollment_requests(
    status: Optional[str],
    skip: int,
    limit: int,
    db: AsyncSession
) -> List[dict]:
    """Get enrollment requests with optional status filter."""
    stmt = select(EnrollmentRequest).options(
        selectinload(EnrollmentRequest.branch),
        selectinload(EnrollmentRequest.program)
    )
    
    if status:
        stmt = stmt.where(EnrollmentRequest.status == status)
    
    stmt = stmt.offset(skip).limit(limit).order_by(EnrollmentRequest.created_at.desc())
    
    result = await db.execute(stmt)
    enrollments = result.scalars().all()
    
    return [
        {
            "id": e.id,
            "student_name": e.student_name,
            "age": e.age,
            "gender": e.gender,
            "parent_name": e.parent_name,
            "phone": e.phone,
            "email": e.email,
            "branch_id": e.branch_id,
            "program_id": e.program_id,
            "message": e.message,
            "status": e.status,
            "admin_notes": e.admin_notes,
            "created_at": e.created_at,
            "updated_at": e.updated_at,
            "branch_name": e.branch.name if e.branch else None,
            "program_name": e.program.name if e.program else None,
        }
        for e in enrollments
    ]


async def get_enrollment_by_id(
    enrollment_id: int,
    db: AsyncSession
) -> Optional[dict]:
    """Get a specific enrollment request by ID."""
    stmt = select(EnrollmentRequest).options(
        selectinload(EnrollmentRequest.branch),
        selectinload(EnrollmentRequest.program)
    ).where(EnrollmentRequest.id == enrollment_id)
    
    result = await db.execute(stmt)
    enrollment = result.scalar_one_or_none()
    
    if not enrollment:
        return None
    
    return {
        "id": enrollment.id,
        "student_name": enrollment.student_name,
        "age": enrollment.age,
        "gender": enrollment.gender,
        "parent_name": enrollment.parent_name,
        "phone": enrollment.phone,
        "email": enrollment.email,
        "branch_id": enrollment.branch_id,
        "program_id": enrollment.program_id,
        "message": enrollment.message,
        "status": enrollment.status,
        "admin_notes": enrollment.admin_notes,
        "created_at": enrollment.created_at,
        "updated_at": enrollment.updated_at,
        "branch_name": enrollment.branch.name if enrollment.branch else None,
        "program_name": enrollment.program.name if enrollment.program else None,
    }


def generate_temporary_password(length: int = 12) -> str:
    """Generate a secure temporary password."""
    alphabet = string.ascii_letters + string.digits + "!@#$%^&*"
    password = ''.join(secrets.choice(alphabet) for _ in range(length))
    return password


async def approve_enrollment(
    enrollment_id: int,
    approved_by: int,
    branch_id: int,
    program_id: int,
    batch_id: Optional[int],
    db: AsyncSession
) -> dict:
    """
    Approve an enrollment request and create parent/student accounts.
    """
    # Get enrollment request
    enrollment = await db.get(EnrollmentRequest, enrollment_id)
    if not enrollment:
        raise NotFoundException("Enrollment request", enrollment_id)
    
    if enrollment.status != EnrollmentStatus.PENDING:
        raise BadRequestException(f"Cannot approve enrollment with status: {enrollment.status}")

    if not enrollment.email:
        raise BadRequestException("Enrollment request is missing parent email")
    
    # Validate branch and program
    branch = await db.get(Branch, branch_id)
    if not branch:
        raise BadRequestException(f"Branch with id {branch_id} not found")
    
    program = await db.get(Program, program_id)
    if not program:
        raise BadRequestException(f"Program with id {program_id} not found")
    
    if batch_id:
        batch = await db.get(Batch, batch_id)
        if not batch:
            raise BadRequestException(f"Batch with id {batch_id} not found")
    
    # Resolve parent role
    role_result = await db.execute(select(Role).where(Role.name == "parent"))
    parent_role = role_result.scalar_one_or_none()
    if not parent_role:
        raise BadRequestException("Parent role not found. Please seed roles table.")

    # Check if parent user already exists
    result = await db.execute(select(User).where(User.email == enrollment.email))
    existing_user = result.scalar_one_or_none()
    
    if existing_user:
        raise BadRequestException(f"User with email {enrollment.email} already exists")
    
    # Generate temporary password
    temporary_password = generate_temporary_password()
    hashed_password = hash_password(temporary_password)
    
    # Create parent user
    parent_user = User(
        name=enrollment.parent_name,
        email=enrollment.email,
        phone=enrollment.phone,
        password_hash=hashed_password,
        role_id=parent_role.id,
    )
    db.add(parent_user)
    await db.flush()
    
    # Create parent record
    parent = Parent(
        user_id=parent_user.id,
    )
    db.add(parent)
    await db.flush()
    
    # Create student record
    student = Student(
        name=enrollment.student_name,
        age=enrollment.age,
        gender=enrollment.gender,
        parent_id=parent.id,
        home_branch_id=branch_id,
        status="active",
    )
    db.add(student)
    await db.flush()
    
    # Update enrollment status
    enrollment.status = EnrollmentStatus.APPROVED
    enrollment.admin_notes = f"Approved by admin ID {approved_by}"
    await db.flush()
    
    # Send login credentials email
    await email_service.send_parent_credentials(
        parent_name=enrollment.parent_name,
        student_name=enrollment.student_name,
        to_email=enrollment.email,
        username=enrollment.email,
        temporary_password=temporary_password
    )
    
    return {
        "message": "Enrollment approved successfully. Parent account created and login credentials sent.",
        "enrollment_id": enrollment.id,
        "parent_user_id": parent_user.id,
        "student_id": student.id,
        "parent_email": enrollment.email,
        "temporary_password": temporary_password,
    }


async def reject_enrollment(
    enrollment_id: int,
    rejected_by: int,
    reason: Optional[str],
    db: AsyncSession
) -> None:
    """
    Reject an enrollment request.
    """
    # Get enrollment request
    enrollment = await db.get(EnrollmentRequest, enrollment_id)
    if not enrollment:
        raise NotFoundException("Enrollment request", enrollment_id)
    
    if enrollment.status != EnrollmentStatus.PENDING:
        raise BadRequestException(f"Cannot reject enrollment with status: {enrollment.status}")
    
    # Update enrollment status
    enrollment.status = EnrollmentStatus.REJECTED
    enrollment.admin_notes = f"Rejected by admin ID {rejected_by}. Reason: {reason or 'No reason provided'}"
    await db.flush()
    
    # TODO: Send rejection email if needed
