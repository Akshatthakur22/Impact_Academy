"""
Impact Academy — Enrollment Management API
Admin endpoints for managing enrollment requests.
"""

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, update
from typing import List

from app.database import get_db
from app.models.enrollment_request import EnrollmentRequest, EnrollmentStatus
from app.models.user import User
from app.models.student import Student
from app.schemas.enrollment import (
    EnrollmentResponse,
    EnrollmentUpdateRequest,
    EnrollmentApproveRequest,
    EnrollmentRejectRequest,
    ParentAccountCreateResponse,
)
from app.services.enrollment_service import (
    get_enrollment_requests,
    get_enrollment_by_id,
    approve_enrollment,
    reject_enrollment,
)
from app.middleware.auth import get_current_user
from app.utils.exceptions import BadRequestException, NotFoundException

router = APIRouter(prefix="/enrollments", tags=["Enrollment Management"])


@router.get("/", response_model=List[EnrollmentResponse])
async def list_enrollments(
    status: str = None,
    skip: int = 0,
    limit: int = 50,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """List all enrollment requests with optional status filter."""
    if current_user.role.name != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    
    return await get_enrollment_requests(status, skip, limit, db)


@router.get("/{enrollment_id}", response_model=EnrollmentResponse)
async def get_enrollment(
    enrollment_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Get a specific enrollment request by ID."""
    if current_user.role.name != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    
    enrollment = await get_enrollment_by_id(enrollment_id, db)
    if not enrollment:
        raise HTTPException(status_code=404, detail="Enrollment request not found")
    
    return enrollment


@router.post("/{enrollment_id}/approve", response_model=ParentAccountCreateResponse)
async def approve_enrollment_request(
    enrollment_id: int,
    request: EnrollmentApproveRequest,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Approve an enrollment request and create parent account."""
    if current_user.role.name != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    
    try:
        result = await approve_enrollment(
            enrollment_id=enrollment_id,
            approved_by=current_user.id,
            branch_id=request.branch_id,
            program_id=request.program_id,
            batch_id=request.batch_id,
            db=db
        )
        return result
    except NotFoundException as e:
        raise HTTPException(status_code=404, detail=str(e))
    except BadRequestException as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.post("/{enrollment_id}/reject")
async def reject_enrollment_request(
    enrollment_id: int,
    request: EnrollmentRejectRequest,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Reject an enrollment request."""
    if current_user.role.name != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    
    try:
        await reject_enrollment(
            enrollment_id=enrollment_id,
            rejected_by=current_user.id,
            reason=request.reason,
            db=db
        )
        return {"message": "Enrollment request rejected successfully"}
    except NotFoundException as e:
        raise HTTPException(status_code=404, detail=str(e))
    except BadRequestException as e:
        raise HTTPException(status_code=400, detail=str(e))
