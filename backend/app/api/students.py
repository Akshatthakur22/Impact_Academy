"""
Impact Academy — Students API Routes
Role-scoped: Admin sees all, Coach sees batch, Parent sees children.
"""

from fastapi import APIRouter, Depends, Query, UploadFile, File
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.middleware.rbac import RoleChecker
from app.models.user import User
from app.schemas.student import StudentCreate, StudentUpdate, BatchAssignment
from app.services import student_service
from app.services.bulk_import_service import process_csv_import

router = APIRouter(prefix="/students", tags=["Students"])


@router.get("")
async def list_students(
    status: str | None = Query(None),
    batch_id: int | None = Query(None),
    branch_id: int | None = Query(None),
    skip: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=100),
    user: User = Depends(RoleChecker(["admin", "coach", "parent"])),
    db: AsyncSession = Depends(get_db),
):
    """
    List students — data scoped by role.
    - Admin: all students
    - Coach: students assigned to them
    - Parent: their children only
    """
    coach_id = None
    parent_id = None

    if user.role.name == "coach" and user.coach_profile:
        coach_id = user.coach_profile.id
    elif user.role.name == "parent" and user.parent_profile:
        parent_id = user.parent_profile.id

    return await student_service.list_students(
        db, status, batch_id, coach_id, parent_id, branch_id, skip, limit
    )


@router.get("/{student_id}")
async def get_student(
    student_id: int,
    user: User = Depends(RoleChecker(["admin", "coach", "parent"])),
    db: AsyncSession = Depends(get_db),
):
    """Get a single student's details."""
    student = await student_service.get_student(student_id, db)

    current_batches = [
        {
            "batch_id": e.batch_id,
            "batch_name": e.batch.name if e.batch else None,
            "enrolled_at": e.enrolled_at.isoformat() if e.enrolled_at else None,
        }
        for e in student.batch_enrollments
        if e.left_at is None
    ]

    payments = [
        {
            "id": p.id,
            "amount": float(p.amount),
            "status": p.status.value,
            "mode": p.mode,
            "paid_at": p.paid_at.isoformat() if p.paid_at else None,
            "reference_id": p.reference_id,
        }
        for p in sorted(student.payments, key=lambda x: x.created_at, reverse=True)
    ]

    return {
        "id": student.id,
        "name": student.name,
        "age": student.age,
        "gender": student.gender,
        "branch_name": student.home_branch.name if student.home_branch else None,
        "parent_id": student.parent_id,
        "parent_name": student.parent.user.name if student.parent and student.parent.user else None,
        "parent_phone": student.parent.user.phone if student.parent and student.parent.user else None,
        "coach_id": student.coach_id,
        "coach_name": student.coach.user.name if student.coach and student.coach.user else None,
        "membership_start": student.membership_start.isoformat() if student.membership_start else None,
        "membership_end": student.membership_end.isoformat() if student.membership_end else None,
        "status": student.status.value,
        "current_batches": current_batches,
        "payments": payments,
    }


@router.post("", status_code=201)
async def create_student(
    data: StudentCreate,
    user: User = Depends(RoleChecker(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    """Create a new student (admin only)."""
    student = await student_service.create_student(data, db)
    return {"message": "Student created.", "student_id": student.id}


@router.post("/bulk-import")
async def bulk_import_students(
    file: UploadFile = File(...),
    user: User = Depends(RoleChecker(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    """Bulk import students via CSV (admin only)."""
    content = await file.read()
    stats = await process_csv_import(content, db)
    return stats


@router.put("/{student_id}")
async def update_student(
    student_id: int,
    data: StudentUpdate,
    user: User = Depends(RoleChecker(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    """Update a student's details (admin only)."""
    student = await student_service.update_student(student_id, data, db)
    return {"message": "Student updated.", "student_id": student.id}


@router.delete("/{student_id}")
async def delete_student(
    student_id: int,
    user: User = Depends(RoleChecker(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    """Delete a student (admin only)."""
    await student_service.delete_student(student_id, db)
    return {"message": "Student deleted."}


@router.put("/{student_id}/assign-batch")
async def assign_batch(
    student_id: int,
    data: BatchAssignment,
    user: User = Depends(RoleChecker(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    """Assign a student to a batch (or transfer between batches)."""
    enrollment = await student_service.assign_to_batch(student_id, data, db)
    return {
        "message": "Student assigned to batch.",
        "batch_id": enrollment.batch_id,
    }
