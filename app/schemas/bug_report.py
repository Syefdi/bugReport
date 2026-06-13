"""
Bug Report Pydantic Schemas
Request validation and response serialization models
"""
from datetime import datetime
from typing import List, Optional, Dict
from pydantic import BaseModel, Field, ConfigDict
from app.models.enums import SeverityEnum, StatusEnum


class BugReportCreate(BaseModel):
    """
    Schema for creating a new bug report
    
    Validates:
    - title: 1-200 characters (Requirements 1.2, 12.1, 12.6)
    - description: 1-5000 characters (Requirements 1.3, 12.2, 12.7)
    - severity: Valid enum value (Requirements 1.4, 12.3)
    - status: Valid enum value (Requirements 1.5, 12.4)
    - assigned_to: 1-100 characters (Requirements 1.6, 12.5, 12.8)
    
    Note: reporter_name is automatically set from authenticated user
    """
    title: str = Field(
        ...,
        min_length=1,
        max_length=200,
        description="Bug report title (1-200 characters)"
    )
    description: str = Field(
        ...,
        min_length=1,
        max_length=5000,
        description="Detailed bug description (1-5000 characters)"
    )
    severity: SeverityEnum = Field(
        ...,
        description="Severity level (Low, Medium, High, Critical)"
    )
    status: StatusEnum = Field(
        ...,
        description="Current status (Open, In Progress, Resolved)"
    )
    assigned_to: str = Field(
        ...,
        min_length=1,
        max_length=100,
        description="Person assigned to the bug (1-100 characters)"
    )


class BugReportUpdate(BaseModel):
    """
    Schema for updating an existing bug report
    
    Validates:
    - title: 1-200 characters (Requirements 1.2, 12.1, 12.6)
    - description: 1-5000 characters (Requirements 1.3, 12.2, 12.7)
    - severity: Valid enum value (Requirements 1.4, 12.3)
    - status: Valid enum value (Requirements 1.5, 12.4)
    - assigned_to: 1-100 characters (Requirements 1.6, 12.5, 12.8)
    
    Note: reporter_name cannot be changed after creation
    """
    title: str = Field(
        ...,
        min_length=1,
        max_length=200,
        description="Bug report title (1-200 characters)"
    )
    description: str = Field(
        ...,
        min_length=1,
        max_length=5000,
        description="Detailed bug description (1-5000 characters)"
    )
    severity: SeverityEnum = Field(
        ...,
        description="Severity level (Low, Medium, High, Critical)"
    )
    status: StatusEnum = Field(
        ...,
        description="Current status (Open, In Progress, Resolved)"
    )
    assigned_to: str = Field(
        ...,
        min_length=1,
        max_length=100,
        description="Person assigned to the bug (1-100 characters)"
    )


class AttachmentResponse(BaseModel):
    """
    Schema for attachment response
    
    Returns attachment file metadata
    """
    id: int = Field(..., description="Unique attachment identifier")
    bug_report_id: int = Field(..., description="Associated bug report ID")
    filename: str = Field(..., description="Original filename")
    stored_filename: str = Field(..., description="Unique stored filename")
    file_size: int = Field(..., description="File size in bytes")
    content_type: str = Field(..., description="MIME type of the file")
    created_at: datetime = Field(..., description="Upload timestamp")
    
    model_config = ConfigDict(from_attributes=True)


class BugReportResponse(BaseModel):
    """
    Schema for bug report response (list view)
    
    Returns bug report data for list views
    Requirement 2.1: Display title, severity, status, assigned_to, reporter_name
    """
    id: int = Field(..., description="Unique bug report identifier")
    title: str = Field(..., description="Bug report title")
    description: str = Field(..., description="Bug description")
    severity: SeverityEnum = Field(..., description="Severity level")
    status: StatusEnum = Field(..., description="Current status")
    assigned_to: str = Field(..., description="Assigned person")
    reporter_name: str = Field(..., description="Reporter name")
    created_at: datetime = Field(..., description="Creation timestamp")
    updated_at: datetime = Field(..., description="Last update timestamp")
    
    model_config = ConfigDict(from_attributes=True)


class StatusAuditEntryResponse(BaseModel):
    """
    Schema for status audit entry response
    
    Returns audit trail entry data
    Requirement 8: Track status changes with previous, new status, and timestamp
    """
    id: int = Field(..., description="Unique audit entry identifier")
    bug_report_id: int = Field(..., description="Associated bug report ID")
    previous_status: Optional[StatusEnum] = Field(
        None,
        description="Previous status value (null for initial entry)"
    )
    new_status: StatusEnum = Field(..., description="New status value")
    changed_at: datetime = Field(..., description="Change timestamp")
    
    model_config = ConfigDict(from_attributes=True)


class BugReportDetailResponse(BugReportResponse):
    """
    Schema for detailed bug report response (detail view)
    
    Extends BugReportResponse with audit trail and attachments
    Requirement 2.6: Display bug report with audit trail
    Requirement 8.2: Display audit trail in chronological order
    """
    audit_trail: List[StatusAuditEntryResponse] = Field(
        default_factory=list,
        description="Status change history"
    )
    attachments: List[AttachmentResponse] = Field(
        default_factory=list,
        description="File attachments"
    )


class DashboardStatsResponse(BaseModel):
    """
    Schema for dashboard statistics response
    
    Returns aggregated bug counts by status and severity
    Requirements 10.1-10.6: Display counts grouped by status and severity
    """
    by_status: Dict[str, int] = Field(
        ...,
        description="Bug counts grouped by status (Open, In Progress, Resolved)"
    )
    by_severity: Dict[str, int] = Field(
        ...,
        description="Bug counts grouped by severity (Low, Medium, High, Critical)"
    )
