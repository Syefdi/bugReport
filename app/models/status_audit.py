"""
StatusAuditEntry ORM Model
Represents a status change audit entry in the database
"""
from sqlalchemy import Column, Integer, ForeignKey, Enum, DateTime
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.models.base import Base
from app.models.enums import StatusEnum


class StatusAuditEntry(Base):
    """
    Status Change Audit Entry entity
    
    Tracks all status changes for bug reports
    
    Attributes:
        id: Unique identifier (auto-generated)
        bug_report_id: Foreign key to bug report
        previous_status: Previous status value (NULL for initial entry)
        new_status: New status value
        changed_at: Change timestamp (auto-generated)
        bug_report: Relationship to parent bug report
    """
    __tablename__ = "status_audit_entries"
    
    # Primary key
    id = Column(Integer, primary_key=True, index=True)
    
    # Foreign key to bug report
    bug_report_id = Column(
        Integer,
        ForeignKey("bug_reports.id", ondelete="CASCADE"),
        nullable=False,
        index=True
    )
    
    # Status change fields
    previous_status = Column(Enum(StatusEnum), nullable=True)
    new_status = Column(Enum(StatusEnum), nullable=False)
    
    # Timestamp
    changed_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False,
        index=True
    )
    
    # Relationship to bug report
    bug_report = relationship("BugReport", back_populates="audit_trail")
    
    def __repr__(self):
        return (
            f"<StatusAuditEntry(id={self.id}, bug_report_id={self.bug_report_id}, "
            f"previous_status={self.previous_status}, new_status={self.new_status})>"
        )
