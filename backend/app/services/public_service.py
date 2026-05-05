"""
Impact Academy — Public Service
Business logic for the unauthenticated public website endpoints.
All data returned is sanitized — no PII, no internal-only fields.
"""

from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import joinedload

from app.models.program import Program
from app.models.branch import Branch
from app.models.coach import Coach
from app.models.student import Student
from app.models.achievement import Achievement
from app.models.enrollment_request import EnrollmentRequest, EnrollmentStatus
from app.models.user import User
from app.schemas.public import EnrollmentCreateRequest
from app.utils.exceptions import BadRequestException, NotFoundException
from app.services.email_service import email_service
from app.services.notification_service import create_notification


async def get_public_programs(db: AsyncSession) -> list[dict]:
    """Return all active programs, ordered by sort_order."""
    stmt = (
        select(Program)
        .where(Program.is_active == True)
        .order_by(Program.sort_order, Program.name)
    )
    result = await db.execute(stmt)
    programs = result.scalars().all()

    return [
        {
            "id": p.id,
            "name": p.name,
            "slug": p.slug,
            "description": p.description,
            "short_desc": p.short_desc,
            "age_group": p.age_group,
            "difficulty": p.difficulty,
            "duration": p.duration,
            "image_url": p.image_url,
            "icon_name": p.icon_name,
        }
        for p in programs
    ]


async def get_public_program_by_slug(slug: str, db: AsyncSession) -> dict:
    """Return a single program by its URL slug."""
    stmt = select(Program).where(Program.slug == slug, Program.is_active == True)
    result = await db.execute(stmt)
    program = result.scalar_one_or_none()

    if not program:
        raise NotFoundException("Program", slug)

    return {
        "id": program.id,
        "name": program.name,
        "slug": program.slug,
        "description": program.description,
        "short_desc": program.short_desc,
        "age_group": program.age_group,
        "difficulty": program.difficulty,
        "duration": program.duration,
        "image_url": program.image_url,
        "icon_name": program.icon_name,
    }


async def get_public_branches(db: AsyncSession) -> list[dict]:
    """Return all active branches with public-safe info."""
    stmt = select(Branch).where(Branch.status == "active").order_by(Branch.name)
    result = await db.execute(stmt)
    branches = result.scalars().all()

    return [
        {
            "id": b.id,
            "name": b.name,
            "address": b.address,
            "contact_number": b.contact_number,
        }
        for b in branches
    ]


async def get_public_team(db: AsyncSession) -> list[dict]:
    """
    Return coach profiles for the public team page.
    ONLY exposes: name, specialization, branch name.
    NO email, phone, or internal IDs.
    """
    stmt = (
        select(Coach)
        .options(
            joinedload(Coach.user),
            joinedload(Coach.home_branch),
        )
        .where(Coach.status == "active")
    )
    result = await db.execute(stmt)
    coaches = result.unique().scalars().all()

    return [
        {
            "name": c.user.name if c.user else "Coach",
            "specialization": c.specialization,
            "branch_name": c.home_branch.name if c.home_branch else None,
        }
        for c in coaches
    ]


async def get_public_achievements(db: AsyncSession) -> list[dict]:
    """
    Return featured achievements for the public gallery.
    Student names are truncated to first name only for privacy.
    """
    stmt = (
        select(Achievement)
        .options(joinedload(Achievement.student))
        .where(Achievement.is_featured == True)
        .order_by(Achievement.date.desc().nullslast())
        .limit(50)
    )
    result = await db.execute(stmt)
    achievements = result.unique().scalars().all()

    return [
        {
            "id": a.id,
            "student_first_name": a.student.name.split()[0] if a.student else "Student",
            "title": a.title,
            "competition": a.competition,
            "achievement_type": a.achievement_type,
            "level": a.level,
            "date": a.date.isoformat() if a.date else None,
            "image_url": a.image_url,
        }
        for a in achievements
    ]


async def get_academy_stats(db: AsyncSession) -> dict:
    """Return aggregated academy statistics — no PII."""
    total_students = (await db.execute(select(func.count(Student.id)))).scalar() or 0
    total_coaches = (await db.execute(select(func.count(Coach.id)).where(Coach.status == "active"))).scalar() or 0
    total_branches = (await db.execute(select(func.count(Branch.id)).where(Branch.status == "active"))).scalar() or 0
    total_programs = (await db.execute(select(func.count(Program.id)).where(Program.is_active == True))).scalar() or 0
    total_achievements = (await db.execute(select(func.count(Achievement.id)))).scalar() or 0

    return {
        "total_students": total_students,
        "total_coaches": total_coaches,
        "total_branches": total_branches,
        "total_programs": total_programs,
        "total_achievements": total_achievements,
        "years_active": 5,  # TODO: Calculate from earliest student or config
    }


async def create_enrollment_request(
    data: EnrollmentCreateRequest, db: AsyncSession
) -> EnrollmentRequest:
    """
    Create a new enrollment request from the public form.
    Validates branch and program existence if provided.
    Sends confirmation email and creates admin notifications.
    """
    # Validate branch exists if provided
    if data.branch_id:
        branch = await db.get(Branch, data.branch_id)
        if not branch:
            raise BadRequestException(f"Branch with id {data.branch_id} not found.")

    # Validate program exists if provided
    if data.program_id:
        program = await db.get(Program, data.program_id)
        if not program:
            raise BadRequestException(f"Program with id {data.program_id} not found.")

    enrollment = EnrollmentRequest(
        student_name=data.student_name,
        age=data.age,
        gender=data.gender,
        parent_name=data.parent_name,
        phone=data.phone,
        email=data.email,
        branch_id=data.branch_id,
        program_id=data.program_id,
        message=data.message,
        status=EnrollmentStatus.PENDING,
    )
    db.add(enrollment)
    await db.flush()

    # Send confirmation email to enrollee
    if data.email:
        print(f"🔍 DEBUG: Sending confirmation email to {data.email}")
        email_sent = await email_service.send_enrollment_confirmation(
            parent_name=data.parent_name,
            student_name=data.student_name,
            to_email=data.email,
            enrollment_id=enrollment.id
        )
        print(f"🔍 DEBUG: Email sent result: {email_sent}")

    # Create notifications for all admin users
    print(f"🔍 DEBUG: Creating admin notifications")
    admin_users = await db.execute(
        select(User).where(User.role.has(name="admin"))
    )
    admins = admin_users.scalars().all()

    for admin in admins:
        await create_notification(
            user_id=admin.id,
            title="📋 New Enrollment Application",
            message=f"New enrollment application received for {data.student_name} from {data.parent_name}. Application ID: #{enrollment.id}",
            notif_type="enrollment_request",
            db=db
        )

    return enrollment
