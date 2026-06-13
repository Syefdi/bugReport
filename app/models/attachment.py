"""
Attachment ORM Model
Represents file/image attachments for bug reports
"""
from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.models.base import Base


class Attachment(Base):
    """
    Attachment entity for bug report files/images
    
    Attributes:
        id: Unique identifier (auto-generated)
        bug_report_id: Foreign key to bug report
        filename: Original filename
        stored_filename: Unique filename in storage
        file_path: Path to file in storage
        file_size: File size in bytes
        content_type: MIME type of the file
        created_at: Upload timestamp (auto-generated)
        bug_report: Relationship to bug report
    """
    __tablename__ = "attachments"
    
    # Primary key
    id = Column(Integer, primary_key=True, index=True)
    
    # Foreign key
    bug_report_id = Column(
        Integer,
        ForeignKey('bug_reports.id', ondelete='CASCADE'),
        nullable=False,
        index=True
    )
    
    # File information
    filename = Column(String(255), nullable=False)
    stored_filename = Column(String(255), nullable=False, unique=True)
    file_path = Column(String(500), nullable=False)
    file_size = Column(Integer, nullable=False)
    content_type = Column(String(100), nullable=False)
    
    # Timestamp
    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False
    )
    
    # Relationship to bug report
    bug_report = relationship(
        "BugReport",
        back_populates="attachments"
    )
    
    def __repr__(self):
        return f"<Attachment(id={self.id}, filename='{self.filename}', bug_report_id={self.bug_report_id})>"
