"""add programs achievements enrollment_requests tables

Revision ID: d9a2b3c4e5f6
Revises: c8586a6b652d
Create Date: 2026-03-07 23:00:00.000000
"""

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = "d9a2b3c4e5f6"
down_revision: Union[str, None] = "c8586a6b652d"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    # ── Programs Table ───────────────────────────────────
    op.create_table(
        "programs",
        sa.Column("id", sa.Integer(), primary_key=True, autoincrement=True),
        sa.Column("name", sa.String(100), nullable=False),
        sa.Column("slug", sa.String(100), nullable=False),
        sa.Column("description", sa.Text(), nullable=True),
        sa.Column("short_desc", sa.String(255), nullable=True),
        sa.Column("age_group", sa.String(50), nullable=True),
        sa.Column("difficulty", sa.String(20), nullable=True),
        sa.Column("duration", sa.String(50), nullable=True),
        sa.Column("image_url", sa.Text(), nullable=True),
        sa.Column("icon_name", sa.String(50), nullable=True),
        sa.Column("is_active", sa.Boolean(), server_default="true", nullable=False),
        sa.Column("sort_order", sa.Integer(), server_default="0"),
        sa.Column("created_at", sa.DateTime(), server_default=sa.text("now()")),
    )
    op.create_index("ix_programs_id", "programs", ["id"])
    op.create_index("ix_programs_slug", "programs", ["slug"], unique=True)

    # ── Achievements Table ───────────────────────────────
    op.create_table(
        "achievements",
        sa.Column("id", sa.Integer(), primary_key=True, autoincrement=True),
        sa.Column("student_id", sa.Integer(), sa.ForeignKey("students.id", ondelete="CASCADE"), nullable=False),
        sa.Column("title", sa.String(200), nullable=False),
        sa.Column("competition", sa.String(200), nullable=True),
        sa.Column("achievement_type", sa.String(20), nullable=False),
        sa.Column("level", sa.String(50), nullable=True),
        sa.Column("date", sa.Date(), nullable=True),
        sa.Column("image_url", sa.Text(), nullable=True),
        sa.Column("is_featured", sa.Boolean(), server_default="false"),
        sa.Column("created_at", sa.DateTime(), server_default=sa.text("now()")),
    )
    op.create_index("ix_achievements_id", "achievements", ["id"])
    op.create_index("ix_achievements_student_id", "achievements", ["student_id"])

    # ── Enrollment Requests Table ────────────────────────
    op.create_table(
        "enrollment_requests",
        sa.Column("id", sa.Integer(), primary_key=True, autoincrement=True),
        sa.Column("student_name", sa.String(100), nullable=False),
        sa.Column("age", sa.Integer(), nullable=True),
        sa.Column("gender", sa.String(20), nullable=True),
        sa.Column("parent_name", sa.String(100), nullable=False),
        sa.Column("phone", sa.String(20), nullable=False),
        sa.Column("email", sa.String(100), nullable=True),
        sa.Column("branch_id", sa.Integer(), sa.ForeignKey("branches.id"), nullable=True),
        sa.Column("program_id", sa.Integer(), sa.ForeignKey("programs.id"), nullable=True),
        sa.Column("message", sa.Text(), nullable=True),
        sa.Column("status", sa.String(20), server_default="pending", nullable=False),
        sa.Column("admin_notes", sa.Text(), nullable=True),
        sa.Column("created_at", sa.DateTime(), server_default=sa.text("now()")),
        sa.Column("updated_at", sa.DateTime(), server_default=sa.text("now()")),
    )
    op.create_index("ix_enrollment_requests_id", "enrollment_requests", ["id"])
    op.create_index("ix_enrollment_requests_status", "enrollment_requests", ["status"])
    op.create_index("ix_enrollment_requests_branch_id", "enrollment_requests", ["branch_id"])
    op.create_index("ix_enrollment_requests_program_id", "enrollment_requests", ["program_id"])

    # ── Seed Default Programs ────────────────────────────
    programs_table = sa.table(
        "programs",
        sa.column("name", sa.String),
        sa.column("slug", sa.String),
        sa.column("description", sa.Text),
        sa.column("short_desc", sa.String),
        sa.column("age_group", sa.String),
        sa.column("difficulty", sa.String),
        sa.column("duration", sa.String),
        sa.column("icon_name", sa.String),
        sa.column("sort_order", sa.Integer),
    )
    op.bulk_insert(programs_table, [
        {
            "name": "Wushu",
            "slug": "wushu",
            "description": "Wushu is a full-contact Chinese martial art combining combat techniques with acrobatic elements. Our program develops speed, power, flexibility, and discipline through traditional and contemporary forms. Students progress through a structured belt system while preparing for state and national level competitions.",
            "short_desc": "Chinese martial arts combining speed, power and acrobatic elements.",
            "age_group": "5-18 years",
            "difficulty": "beginner",
            "duration": "Ongoing",
            "icon_name": "Swords",
            "sort_order": 1,
        },
        {
            "name": "Gymnastics",
            "slug": "gymnastics",
            "description": "Our gymnastics program builds foundational body control, strength, and flexibility. From floor exercises to apparatus work, students develop coordination and confidence. The program follows a progressive skill framework suitable for recreational enjoyment and competitive preparation.",
            "short_desc": "Build strength, flexibility and body control through progressive training.",
            "age_group": "4-16 years",
            "difficulty": "beginner",
            "duration": "Ongoing",
            "icon_name": "Dumbbell",
            "sort_order": 2,
        },
        {
            "name": "Yoga",
            "slug": "yoga",
            "description": "Our yoga sessions blend traditional asanas with modern mindfulness techniques. Classes focus on flexibility, balance, breathing, and mental clarity. Suitable for all fitness levels, our yoga program promotes holistic wellness and stress management for children and adults alike.",
            "short_desc": "Holistic wellness combining flexibility, balance and mindfulness.",
            "age_group": "All Ages",
            "difficulty": "beginner",
            "duration": "Ongoing",
            "icon_name": "Flower2",
            "sort_order": 3,
        },
        {
            "name": "Self Defence",
            "slug": "self-defence",
            "description": "Our self-defence program teaches practical awareness and response techniques. Students learn situational awareness, de-escalation, and physical defense skills in a safe, structured environment. Especially popular among women and teenagers, this program builds confidence and personal safety skills.",
            "short_desc": "Practical safety skills building confidence and personal awareness.",
            "age_group": "8+ years",
            "difficulty": "beginner",
            "duration": "3 months",
            "icon_name": "Shield",
            "sort_order": 4,
        },
        {
            "name": "Fitness Training",
            "slug": "fitness-training",
            "description": "Our fitness training program combines functional exercises, circuit training, and progressive overload techniques. Designed for teenagers and adults, sessions focus on building endurance, strength, and overall physical conditioning in a motivating group environment.",
            "short_desc": "Functional fitness combining strength, endurance and conditioning.",
            "age_group": "12+ years",
            "difficulty": "intermediate",
            "duration": "Ongoing",
            "icon_name": "Flame",
            "sort_order": 5,
        },
    ])


def downgrade() -> None:
    op.drop_table("enrollment_requests")
    op.drop_table("achievements")
    op.drop_table("programs")
