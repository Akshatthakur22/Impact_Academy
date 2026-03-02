"""multi_branch_refactor

Revision ID: 69f7e6ae64af
Revises: b7a1e2d3c4f5
Create Date: 2026-02-28 22:07:03.842178

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '69f7e6ae64af'
down_revision: Union[str, None] = 'b7a1e2d3c4f5'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    # 1. Create Branches Table
    op.create_table('branches',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('name', sa.String(length=100), nullable=False),
        sa.Column('address', sa.Text(), nullable=True),
        sa.Column('contact_number', sa.String(length=20), nullable=True),
        sa.Column('status', sa.String(length=20), server_default='active'),
        sa.PrimaryKeyConstraint('id')
    )

    # 2. Add Nullable Foreign Keys
    op.add_column('students', sa.Column('home_branch_id', sa.Integer(), nullable=True))
    op.create_index(op.f('ix_students_home_branch_id'), 'students', ['home_branch_id'], unique=False)
    op.create_foreign_key(None, 'students', 'branches', ['home_branch_id'], ['id'])
    
    op.add_column('batches', sa.Column('branch_id', sa.Integer(), nullable=True))
    op.create_index(op.f('ix_batches_branch_id'), 'batches', ['branch_id'], unique=False)
    op.create_foreign_key(None, 'batches', 'branches', ['branch_id'], ['id'])
    
    op.add_column('payments', sa.Column('branch_id', sa.Integer(), nullable=True))
    op.create_index(op.f('ix_payments_branch_id'), 'payments', ['branch_id'], unique=False)
    op.create_foreign_key(None, 'payments', 'branches', ['branch_id'], ['id'])
    
    op.add_column('coaches', sa.Column('home_branch_id', sa.Integer(), nullable=True))
    op.create_index(op.f('ix_coaches_home_branch_id'), 'coaches', ['home_branch_id'], unique=False)
    op.create_foreign_key(None, 'coaches', 'branches', ['home_branch_id'], ['id'])

    # 3. Insert 3 Default Branches
    op.execute("""
        INSERT INTO branches (id, name, address, contact_number) VALUES
        (1, 'Indore HQ', 'Main Center', '9999999991'),
        (2, 'Indore South', 'South Area', '9999999992'),
        (3, 'Indore West', 'West Area', '9999999993');
    """)

    # 4. Map existing legacy records to Branch 1 (Indore HQ)
    op.execute("UPDATE students SET home_branch_id = 1 WHERE home_branch_id IS NULL;")
    op.execute("UPDATE batches SET branch_id = 1 WHERE branch_id IS NULL;")
    op.execute("UPDATE payments SET branch_id = 1 WHERE branch_id IS NULL;")
    op.execute("UPDATE coaches SET home_branch_id = 1 WHERE home_branch_id IS NULL;")

    # 5. Enforce NOT NULL Constraints
    op.alter_column('students', 'home_branch_id', nullable=False)
    op.alter_column('batches', 'branch_id', nullable=False)
    op.alter_column('payments', 'branch_id', nullable=False)
    op.alter_column('coaches', 'home_branch_id', nullable=False)

def downgrade() -> None:
    pass
