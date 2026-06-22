"""add_cancelled_status

Revision ID: g6h7i8j9k0l1
Revises: f5a6b7c8d9e0
Create Date: 2026-06-18 12:00:00.000000

"""
from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision = 'g6h7i8j9k0l1'
down_revision = 'f5a6b7c8d9e0'
branch_labels = None
depends_on = None


def upgrade():
    # Add 'CANCELLED' to StatusEnum (uppercase to match existing pattern)
    # PostgreSQL requires explicit ALTER TYPE command
    # Using DO block to check if value exists before adding
    op.execute("""
        DO $$
        BEGIN
            IF NOT EXISTS (
                SELECT 1 FROM pg_enum 
                WHERE enumlabel = 'CANCELLED' 
                AND enumtypid = (
                    SELECT oid FROM pg_type WHERE typname = 'statusenum'
                )
            ) THEN
                ALTER TYPE statusenum ADD VALUE 'CANCELLED';
            END IF;
        END
        $$;
    """)


def downgrade():
    # Note: PostgreSQL does not support removing enum values directly
    # You would need to recreate the enum type if rollback is needed
    pass
