"""add indices to student

Revision ID: b7a1e2d3c4f5
Revises: 069a2539cb1e
Create Date: 2026-02-26 00:10:00.000000

"""
from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision = 'b7a1e2d3c4f5'
down_revision = '069a2539cb1e'
branch_labels = None
depends_on = None


def upgrade():
    op.create_index(op.f('ix_students_coach_id'), 'students', ['coach_id'], unique=False)
    op.create_index(op.f('ix_students_name'), 'students', ['name'], unique=False)
    op.create_index(op.f('ix_students_parent_id'), 'students', ['parent_id'], unique=False)


def downgrade():
    op.drop_index(op.f('ix_students_parent_id'), table_name='students')
    op.drop_index(op.f('ix_students_name'), table_name='students')
    op.drop_index(op.f('ix_students_coach_id'), table_name='students')
