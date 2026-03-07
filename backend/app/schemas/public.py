"""
Impact Academy — Public API Schemas
Request/response models for the unauthenticated public website endpoints.
"""

from datetime import date, datetime

from pydantic import BaseModel, EmailStr


# ── Programs ─────────────────────────────────────────

class ProgramPublic(BaseModel):
    """Public-facing program info — safe to expose."""
    id: int
    name: str
    slug: str
    description: str | None
    short_desc: str | None
    age_group: str | None
    difficulty: str | None
    duration: str | None
    image_url: str | None
    icon_name: str | None

    model_config = {"from_attributes": True}


# ── Branches ─────────────────────────────────────────

class BranchPublic(BaseModel):
    """Public branch info — name, address, phone only."""
    id: int
    name: str
    address: str | None
    contact_number: str | None

    model_config = {"from_attributes": True}


# ── Team (Coaches) ───────────────────────────────────

class TeamMemberPublic(BaseModel):
    """Public coach profile — NO email, NO phone, NO internal IDs."""
    name: str
    specialization: str | None
    branch_name: str | None


# ── Achievements ─────────────────────────────────────

class AchievementPublic(BaseModel):
    """Public achievement — student first name only for privacy."""
    id: int
    student_first_name: str
    title: str
    competition: str | None
    achievement_type: str
    level: str | None
    date: date | None
    image_url: str | None


# ── Stats ────────────────────────────────────────────

class AcademyStats(BaseModel):
    """Aggregated public statistics."""
    total_students: int
    total_coaches: int
    total_branches: int
    total_programs: int
    total_achievements: int
    years_active: int


# ── Enrollment ───────────────────────────────────────

class EnrollmentCreateRequest(BaseModel):
    """Public enrollment form submission."""
    student_name: str
    age: int | None = None
    gender: str | None = None
    parent_name: str
    phone: str
    email: str | None = None
    branch_id: int | None = None
    program_id: int | None = None
    message: str | None = None


class EnrollmentCreateResponse(BaseModel):
    """Response after successful enrollment submission."""
    message: str
    enrollment_id: int
