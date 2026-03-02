"""
Impact Academy — Attendance API Routes

Demonstrates the full RBAC chain:
- Level 2: RoleChecker ensures only coaches can mark, only admins can approve
- Level 3: verify_coach_owns_batch ensures data-level authorization
"""

from datetime import date

from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.middleware.rbac import RoleChecker, verify_coach_owns_batch, verify_parent_owns_student
from app.models.user import User
from app.schemas.attendance import (
    AttendanceMarkRequest,
    AttendanceApproveRequest,
    AttendanceRecord,
    AttendanceReport,
)
from app.services import attendance_service

router = APIRouter(prefix="/attendance", tags=["Attendance"])


@router.post("/mark", status_code=201)
async def mark_attendance(
    data: AttendanceMarkRequest,
    user: User = Depends(RoleChecker(["coach"])),
    db: AsyncSession = Depends(get_db),
):
    """
    Coach marks attendance for an entire batch.

    Authorization chain:
    1. JWT validated (get_current_user)
    2. Role checked: must be "coach" (RoleChecker)
    3. Ownership checked: coach must be assigned to this batch (verify_coach_owns_batch)
    """
    # Level 3: object-level permission
    await verify_coach_owns_batch(user.coach_profile.id, data.batch_id, db)

    records = await attendance_service.mark_attendance(
        data=data,
        coach_id=user.coach_profile.id,
        db=db,
    )
    return {
        "message": f"Attendance marked for {len(records)} students.",
        "count": len(records),
    }


@router.post("/approve")
async def approve_attendance(
    data: AttendanceApproveRequest,
    user: User = Depends(RoleChecker(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    """Admin approves or rejects a batch's attendance."""
    count = await attendance_service.approve_attendance(
        data=data,
        admin_user_id=user.id,
        db=db,
    )
    action = "approved" if data.approved else "rejected"
    return {"message": f"Attendance {action} for {count} records."}


@router.get("/batch/{batch_id}/date/{target_date}")
async def get_batch_attendance(
    batch_id: int,
    target_date: date,
    user: User = Depends(RoleChecker(["admin", "coach"])),
    db: AsyncSession = Depends(get_db),
):
    """
    Get attendance records for a batch on a specific date.
    Admin can view any batch; coach can only view their own batches.
    """
    if user.role.name == "coach":
        await verify_coach_owns_batch(user.coach_profile.id, batch_id, db)

    records = await attendance_service.get_batch_attendance(batch_id, target_date, db)
    return [
        {
            "id": r.id,
            "student_id": r.student_id,
            "student_name": r.student.name if r.student else None,
            "present": r.present,
            "status": r.status.value,
        }
        for r in records
    ]


@router.get("/student/{student_id}", response_model=AttendanceReport)
async def get_student_report(
    student_id: int,
    start_date: date | None = Query(None),
    end_date: date | None = Query(None),
    user: User = Depends(RoleChecker(["admin", "coach", "parent"])),
    db: AsyncSession = Depends(get_db),
):
    """
    Get attendance report for a specific student.

    Role-based data scoping:
    - Admin: can view any student
    - Coach: can view students in their batches (validated in service)
    - Parent: can only view their own children
    """
    if user.role.name == "parent":
        await verify_parent_owns_student(user.parent_profile.id, student_id, db)

    return await attendance_service.get_student_attendance_report(
        student_id=student_id,
        start_date=start_date,
        end_date=end_date,
        db=db,
    )
