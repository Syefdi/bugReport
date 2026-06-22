"""remove_title_case_cancelled

Revision ID: h7i8j9k0l1m2
Revises: g6h7i8j9k0l1
Create Date: 2026-06-18 14:00:00.000000

"""
from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision = 'h7i8j9k0l1m2'
down_revision = 'g6h7i8j9k0l1'
branch_labels = None
depends_on = None


def upgrade():
    """
    Remove duplicate 'Cancelled' (title case) enum value from database.
    This cleanup is necessary because the enum should only have UPPERCASE values.
    
    Steps:
    1. Update any existing data using 'Cancelled' to 'CANCELLED'
    2. Recreate enum without the title case value
    """
    
    # First, update any existing bug reports that might be using 'Cancelled' (title case)
    op.execute("""
        UPDATE bug_reports 
        SET status = 'CANCELLED' 
        WHERE status = 'Cancelled';
    """)
    
    # Similarly for audit trail (correct table name is status_audit_entries)
    op.execute("""
        UPDATE status_audit_entries 
        SET previous_status = 'CANCELLED' 
        WHERE previous_status = 'Cancelled';
    """)
    
    op.execute("""
        UPDATE status_audit_entries 
        SET new_status = 'CANCELLED' 
        WHERE new_status = 'Cancelled';
    """)
    
    # Now recreate the enum type without 'Cancelled'
    # PostgreSQL doesn't support removing enum values directly, so we need to:
    # 1. Create a new enum type
    # 2. Convert columns to use the new type
    # 3. Drop the old type
    # 4. Rename the new type
    
    op.execute("ALTER TYPE statusenum RENAME TO statusenum_old;")
    
    op.execute("CREATE TYPE statusenum AS ENUM ('OPEN', 'IN_PROGRESS', 'RESOLVED', 'CANCELLED');")
    
    # Update bug_reports.status column
    op.execute("""
        ALTER TABLE bug_reports 
        ALTER COLUMN status TYPE statusenum 
        USING status::text::statusenum;
    """)
    
    # Update audit trail columns (correct table name)
    op.execute("""
        ALTER TABLE status_audit_entries 
        ALTER COLUMN previous_status TYPE statusenum 
        USING previous_status::text::statusenum;
    """)
    
    op.execute("""
        ALTER TABLE status_audit_entries 
        ALTER COLUMN new_status TYPE statusenum 
        USING new_status::text::statusenum;
    """)
    
    # Drop the old enum type
    op.execute("DROP TYPE statusenum_old;")


def downgrade():
    """
    Downgrade is complex and not recommended.
    If needed, you would need to recreate the enum with both values.
    """
    pass
