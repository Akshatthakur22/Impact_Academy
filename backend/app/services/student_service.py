"""
Impact Academy — Student Service
CRUD + batch assignment and transfer logic.
"""

from datetime import datetime

from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import joinedload

from app.models.student import Student, StudentStatus
from app.models.batch import BatchStudent
from app.models.parent import Parent
from app.models.coach import Coach
from app.models.user import User, Role
from app.utils.security import hash_password
from app.schemas.student import StudentCreate, StudentUpdate, BatchAssignment
from app.utils.exceptions import NotFoundException, BadRequestException

import string
import random


async def list_students(
    db: AsyncSession,
    status_filter: str | None = None,
    batch_id: int | None = None,
    coach_id: int | None = None,
    parent_id: int | None = None,
    branch_id: int | None = None,
    skip: int = 0,
    limit: int = 50,
) -> dict:
    """
    List students with rich filtering.
    Used by all 3 roles with different filter combinations:
    - Admin: any filter
    - Coach: coach_id filter (their own)
    - Parent: parent_id filter (their own)
    """
    stmt = select(Student)

    if status_filter:
        stmt = stmt.where(Student.status == StudentStatus(status_filter))
    if coach_id:
        stmt = stmt.where(Student.coach_id == coach_id)
    if parent_id:
        stmt = stmt.where(Student.parent_id == parent_id)
    if batch_id:
        stmt = (
            stmt.join(BatchStudent, BatchStudent.student_id == Student.id)
            .where(BatchStudent.batch_id == batch_id, BatchStudent.left_at.is_(None))
        )
    if branch_id:
        stmt = stmt.where(Student.home_branch_id == branch_id)

    count_stmt = select(func.count()).select_from(stmt.subquery())
    total = (await db.execute(count_stmt)).scalar() or 0

    stmt = stmt.offset(skip).limit(limit).order_by(Student.name)
    result = await db.execute(stmt)
    students = result.unique().scalars().all()

    return {
        "total": total,
        "students": [_student_to_dict(s) for s in students],
    }


async def get_student(student_id: int, db: AsyncSession) -> Student:
    """Get a single student with relationships loaded."""
    stmt = (
        select(Student)
        .options(
            joinedload(Student.home_branch),
            joinedload(Student.parent).joinedload(Parent.user),
            joinedload(Student.coach).joinedload(Coach.user),
            joinedload(Student.batch_enrollments).joinedload(BatchStudent.batch),
            joinedload(Student.payments),
        )
        .where(Student.id == student_id)
    )
    result = await db.execute(stmt)
    student = result.unique().scalar_one_or_none()
    if not student:
        raise NotFoundException("Student", student_id)
    return student


async def create_student(data: StudentCreate, db: AsyncSession) -> Student:
    """Create a new student and generate a tracker system id and password."""
    student_data = data.model_dump(exclude={"email"})
    student = Student(**student_data)
    db.add(student)
    await db.flush()
    
    if data.email:
        system_id = f"IMP-{student.id:04d}"
        chars = string.ascii_letters + string.digits
        generated_pwd = ''.join(random.choice(chars) for _ in range(8))
        
        role_result = await db.execute(select(Role).where(Role.name == "parent"))
        role = role_result.scalar_one_or_none()
        
        if role:
            user = User(
                name=student.name,
                email=data.email,
                system_id=system_id,
                password_hash=hash_password(generated_pwd),
                role_id=role.id
            )
            db.add(user)
            await db.flush()
            
            parent = Parent(user_id=user.id)
            db.add(parent)
            await db.flush()
            
            if not student.parent_id:
                student.parent_id = parent.id
                await db.flush()
                
            # Simulate sending email
            print(f"--- EMAIL TO {data.email} ---")
            print(f"Welcome {student.name}!")
            print(f"System ID: {system_id}")
            print(f"Password: {generated_pwd}")
            print("-------------------------------")
            
    return student


async def update_student(
    student_id: int, data: StudentUpdate, db: AsyncSession
) -> Student:
    """Update student fields."""
    student = await get_student(student_id, db)
    update_fields = data.model_dump(exclude_unset=True)

    if "status" in update_fields and update_fields["status"]:
        update_fields["status"] = StudentStatus(update_fields["status"])

    for field, value in update_fields.items():
        setattr(student, field, value)

    await db.flush()
    return student


async def delete_student(student_id: int, db: AsyncSession) -> None:
    """Delete a student (hard delete — cascades to batch_students, attendance)."""
    student = await get_student(student_id, db)
    await db.delete(student)
    await db.flush()


async def assign_to_batch(
    student_id: int, data: BatchAssignment, db: AsyncSession
) -> BatchStudent:
    """
    Assign or transfer a student to a batch.

    Transfer logic:
    1. If previous_batch_id is provided, mark that enrollment as left
    2. Check the student isn't already in the target batch
    3. Create a new enrollment row
    """
    student = await get_student(student_id, db)

    # Handle transfer: close old enrollment
    if data.previous_batch_id:
        old_stmt = select(BatchStudent).where(
            BatchStudent.student_id == student_id,
            BatchStudent.batch_id == data.previous_batch_id,
            BatchStudent.left_at.is_(None),
        )
        result = await db.execute(old_stmt)
        old_enrollment = result.scalar_one_or_none()
        if old_enrollment:
            old_enrollment.left_at = datetime.utcnow()

    # Check for existing active enrollment in target batch
    existing_stmt = select(BatchStudent).where(
        BatchStudent.student_id == student_id,
        BatchStudent.batch_id == data.batch_id,
        BatchStudent.left_at.is_(None),
    )
    result = await db.execute(existing_stmt)
    if result.scalar_one_or_none():
        raise BadRequestException(
            f"Student {student_id} is already enrolled in batch {data.batch_id}."
        )

    # Create new enrollment
    enrollment = BatchStudent(
        student_id=student_id,
        batch_id=data.batch_id,
    )
    db.add(enrollment)
    await db.flush()
    return enrollment


def _student_to_dict(student: Student) -> dict:
    return {
        "id": student.id,
        "name": student.name,
        "age": student.age,
        "gender": student.gender,
        "home_branch_id": student.home_branch_id,
        "parent_id": student.parent_id,
        "coach_id": student.coach_id,
        "membership_start": student.membership_start.isoformat() if student.membership_start else None,
        "membership_end": student.membership_end.isoformat() if student.membership_end else None,
        "status": student.status.value,
        "created_at": student.created_at.isoformat() if student.created_at else None,
    }
