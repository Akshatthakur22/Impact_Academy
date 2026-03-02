"""
Impact Academy — Analytics Service
Dashboard-level aggregation queries and operational snapshots.
"""

from datetime import date, datetime, timedelta

from sqlalchemy import select, func, extract, case, and_
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import joinedload

from app.models.student import Student, StudentStatus
from app.models.coach import Coach
from app.models.batch import Batch, BatchStudent
from app.models.attendance import Attendance
from app.models.payment import Payment, PaymentStatus
from app.models.user import User
from app.models.parent import Parent


async def get_dashboard_summary(db: AsyncSession, branch_id: int | None = None) -> dict:
    """
    Admin dashboard summary — all key metrics in a single call.
    """
    # --- 1. Student Metrics (Condensing 4 queries into 1) ---
    student_stmt = select(
        func.count(Student.id).label("total"),
        func.count(case((Student.status == StudentStatus.ACTIVE, 1))).label("active"),
        func.count(case((Student.status == StudentStatus.EXPIRED, 1))).label("expired"),
        func.count(case((Student.status == StudentStatus.PENDING_RENEWAL, 1))).label("pending")
    )
    if branch_id:
        student_stmt = student_stmt.where(Student.home_branch_id == branch_id)
    
    s_res = (await db.execute(student_stmt)).one()
    total_students, active_students, expired_students, pending_renewal = s_res.total or 0, s_res.active or 0, s_res.expired or 0, s_res.pending or 0
    
    # --- 2. Coach and Batch Counts (Running concurrently or sequentially fast) ---
    c_stmt = select(func.count(Coach.id))
    if branch_id: c_stmt = c_stmt.where(Coach.home_branch_id == branch_id)
    total_coaches = (await db.execute(c_stmt)).scalar() or 0

    b_stmt = select(func.count(Batch.id)).where(Batch.is_active == True)
    if branch_id: b_stmt = b_stmt.where(Batch.branch_id == branch_id)
    total_batches = (await db.execute(b_stmt)).scalar() or 0

    # --- 3. Revenue Metrics (Condensing 2 queries into 1) ---
    today = date.today()
    first_of_month = today.replace(day=1)
    rev_stmt = select(
        func.coalesce(func.sum(Payment.amount), 0).label("total"),
        func.coalesce(func.sum(case((Payment.paid_at >= datetime.combine(first_of_month, datetime.min.time()), Payment.amount), else_=0)), 0).label("month")
    ).where(Payment.status == PaymentStatus.CAPTURED)
    if branch_id:
        rev_stmt = rev_stmt.where(Payment.branch_id == branch_id)
    
    r_res = (await db.execute(rev_stmt)).one()
    total_revenue, this_month_revenue = float(r_res.total or 0), float(r_res.month or 0)

    # --- 4. Attendance Metrics (Condensing 2 queries into 1) ---
    att_stmt = select(
        func.count(Attendance.id).label("total"),
        func.count(case((Attendance.present == True, 1))).label("present")
    ).select_from(Attendance).join(Batch, Batch.id == Attendance.batch_id)
    
    if branch_id:
        att_stmt = att_stmt.where(Batch.branch_id == branch_id)
        
    a_res = (await db.execute(att_stmt)).one()
    total_attendance, present_count = a_res.total or 0, a_res.present or 0
    avg_attendance = round(present_count / total_attendance * 100, 2) if total_attendance > 0 else 0.0

    return {
        "total_students": total_students,
        "active_students": active_students,
        "expired_students": expired_students,
        "pending_renewal": pending_renewal,
        "total_coaches": total_coaches,
        "total_batches": total_batches,
        "total_revenue": total_revenue,
        "this_month_revenue": this_month_revenue,
        "average_attendance_rate": avg_attendance,
    }


async def get_daily_snapshot(db: AsyncSession, branch_id: int | None = None) -> dict:
    """Operational metrics for TODAY."""
    today = date.today()

    # Cash Collected Today
    cash_stmt = select(func.coalesce(func.sum(Payment.amount), 0)).where(
        Payment.status == PaymentStatus.CAPTURED,
        Payment.paid_at >= datetime.combine(today, datetime.min.time()),
        Payment.mode.in_(["cash", "upi"])
    )
    if branch_id:
        cash_stmt = cash_stmt.where(Payment.branch_id == branch_id)
    cash_today = (await db.execute(cash_stmt)).scalar() or 0

    # Active Strength
    str_stmt = select(func.count(Student.id)).where(Student.status == StudentStatus.ACTIVE)
    if branch_id:
        str_stmt = str_stmt.where(Student.home_branch_id == branch_id)
    active_strength = (await db.execute(str_stmt)).scalar() or 0

    # Batches Marked today
    b_stmt = select(Batch.id).where(Batch.is_active == True)
    if branch_id:
        b_stmt = b_stmt.where(Batch.branch_id == branch_id)
        
    all_batches_result = await db.execute(b_stmt)
    expected_batch_ids = {row[0] for row in all_batches_result.fetchall()}
    total_active_batches = len(expected_batch_ids)

    # How many of those batches have ANY attendance marked today
    att_stmt = select(Attendance.batch_id).where(Attendance.date == today).distinct()
    marked_result = await db.execute(att_stmt)
    marked_batch_ids = {row[0] for row in marked_result.fetchall()}

    marked_today = len(marked_batch_ids.intersection(expected_batch_ids))

    return {
        "cash_collected_today": float(cash_today),
        "active_strength": active_strength,
        "batches_marked_today": marked_today,
        "total_active_batches": total_active_batches,
    }


async def get_action_items(db: AsyncSession, branch_id: int | None = None) -> dict:
    """Actionable lists of things requiring attention."""
    
    # 1. Expiring Students (in next 3 days + already expired)
    expiring_cutoff = date.today() + timedelta(days=3)
    exp_stmt = select(Student).options(joinedload(Student.parent).joinedload(Parent.user)).where(
        Student.status.in_([StudentStatus.ACTIVE, StudentStatus.PENDING_RENEWAL, StudentStatus.EXPIRED]),
        Student.membership_end <= expiring_cutoff
    )
    if branch_id:
        exp_stmt = exp_stmt.where(Student.home_branch_id == branch_id)
    
    exp_result = await db.execute(exp_stmt.order_by(Student.membership_end.asc()))
    students = exp_result.scalars().all()

    expiring_list = [{
        "id": s.id,
        "name": s.name,
        "status": s.status.value,
        "membership_end": s.membership_end.isoformat() if s.membership_end else None,
        "parent_phone": s.parent.user.phone if s.parent and s.parent.user else None
    } for s in students]

    # 2. Unmarked Batches Today
    today = date.today()
    b_stmt = select(Batch).options(joinedload(Batch.coach).joinedload(Coach.user)).where(Batch.is_active == True)
    if branch_id:
        b_stmt = b_stmt.where(Batch.branch_id == branch_id)
    
    batches_result = await db.execute(b_stmt)
    active_batches = batches_result.scalars().all()

    marked_stmt = select(Attendance.batch_id).where(Attendance.date == today).distinct()
    marked_result = await db.execute(marked_stmt)
    marked_ids = {row[0] for row in marked_result.fetchall()}

    unmarked_list = [{
        "id": b.id,
        "name": b.name,
        "schedule": b.schedule,
        "coach_name": b.coach.user.name if b.coach and b.coach.user else "Unassigned",
        "coach_phone": b.coach.user.phone if b.coach and b.coach.user else None
    } for b in active_batches if b.id not in marked_ids]

    return {
        "expiring_students": expiring_list,
        "unmarked_batches": unmarked_list
    }

