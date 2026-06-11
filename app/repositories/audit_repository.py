"""
Audit Repository
Data access layer for status audit trail operations
"""
from typing import List, Optional, Dict
from sqlalchemy.orm import Session
from sqlalchemy import asc
from app.models.status_audit import StatusAuditEntry
from app.models.enums import StatusEnum


class AuditRepository:
    """
    Repository for status audit trail database operations
    
    Handles:
    - Creating audit entries for status changes
    - Retrieving audit trail for a bug report
    
    Requirements: 8.1-8.4
    """
    
    def __init__(self, db: Session):
        """
        Initialize repository with database session
        
        Args:
            db: SQLAlchemy database session
        """
        self.db = db
    
    def create_audit_entry(
        self,
        bug_report_id: int,
        previous_status: Optional[StatusEnum],
        new_status: StatusEnum
    ) -> StatusAuditEntry:
        """
        Create a new status audit entry
        
        Args:
            bug_report_id: ID of the bug report
            previous_status: Previous status value (None for initial entry)
            new_status: New status value
            
        Returns:
            Created StatusAuditEntry instance
            
        Requirements: 8.1-8.3
        """
        audit_entry = StatusAuditEntry(
            bug_report_id=bug_report_id,
            previous_status=previous_status,
            new_status=new_status
        )
        self.db.add(audit_entry)
        self.db.flush()
        self.db.refresh(audit_entry)
        return audit_entry
    
    def get_audit_trail_by_bug_id(self, bug_report_id: int) -> List[StatusAuditEntry]:
        """
        Retrieve audit trail for a bug report
        
        Returns entries in chronological order (oldest first)
        
        Args:
            bug_report_id: ID of the bug report
            
        Returns:
            List of StatusAuditEntry instances in chronological order
            
        Requirements: 8.2, 8.4
        """
        return (
            self.db.query(StatusAuditEntry)
            .filter(StatusAuditEntry.bug_report_id == bug_report_id)
            .order_by(asc(StatusAuditEntry.changed_at))
            .all()
        )
