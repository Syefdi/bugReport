"""
BugReport ORM Model
Represents a bug report in the database
"""
from sqlalchemy import Column, Integer, String, Text, Enum, DateTime, CheckConstraint
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.models.base import Base
from app.models.enums import SeverityEnum, StatusEnum


class BugReport(Base):
    """
    Bug Report entity
    
    Attributes:
        id: Unique identifier (auto-generated)
        title: Bug report title (max 200 characters)
        description: Detailed bug description (max 5000 characters)
        severity: Severity level (Low, Medium, High, Critical)
        status: Current status (Open, In Progress, Resolved)
        assigned_to: Person assigned to the bug (max 100 characters)
        reporter_name: Name of person who reported the bug (max 100 characters)
        created_at: Creation timestamp (auto-generated)
        updated_at: Last update timestamp (auto-updated)
        audit_trail: Relationship to status change audit entries
    """
    __tablename__ = "bug_reports"
    
    # Primary key
    id = Column(Integer, primary_key=True, index=True)
    
    # Bug report fields
    title = Column(String(200), nullable=False)
    description = Column(Text, nullable=False)
    severity = Column(Enum(SeverityEnum), nullable=False, index=True)
    status = Column(Enum(StatusEnum), nullable=False, index=True)
    assigned_to = Column(String(100), nullable=False)
    reporter_name = Column(String(100), nullable=False, index=True)
    
    # Timestamps
    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False,
        index=True
    )
    updated_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False
    )
    
    # Relationship to audit entries
    # cascade="all, delete-orphan" ensures audit entries are deleted when bug report is deleted
    audit_trail = relationship(
        "StatusAuditEntry",
        back_populates="bug_report",
        cascade="all, delete-orphan",
        order_by="StatusAuditEntry.changed_at"
    )
    
    # Relationship to attachments
    # cascade="all, delete-orphan" ensures attachments are deleted when bug report is deleted
    attachments = relationship(
        "Attachment",
        back_populates="bug_report",
        cascade="all, delete-orphan",
        order_by="Attachment.created_at"
    )
    
    # Table constraints
    __table_args__ = (
        CheckConstraint(
            'LENGTH(description) <= 5000',
            name='check_description_length'
        ),
    )
    
    def __repr__(self):
        return f"<BugReport(id={self.id}, title='{self.title}', status={self.status})>"
