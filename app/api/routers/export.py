"""
Export API Router
REST API endpoint for CSV export
"""
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status, Query
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session
import io

from app.database import get_db
from app.services.bug_service import BugReportService
from app.services.export_service import ExportService
from app.models.enums import SeverityEnum, StatusEnum
from app.dependencies import get_current_user
from app.models.user import User


router = APIRouter(prefix="/export", tags=["export"])


@router.get(
    "/csv",
    summary="Export bug reports to CSV"
)
def export_csv(
    severity: Optional[List[SeverityEnum]] = Query(None, description="Filter by severity"),
    status_filter: Optional[List[StatusEnum]] = Query(None, alias="status", description="Filter by status"),
    search: Optional[str] = Query(None, max_length=200, description="Search in title and description"),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Export bug reports to CSV file
    
    Applies same filters as list endpoint:
    - severity: Filter by one or more severity levels
    - status: Filter by one or more status values
    - search: Search text for title and description
    
    Returns RFC 4180 compliant CSV file with columns:
    - id, title, description, severity, status, assigned_to, created_at
    
    Requirements: 9.1-9.7
    """
    try:
        # Get filtered bug reports
        bug_service = BugReportService(db)
        bug_reports = bug_service.get_bug_reports(
            severities=severity,
            statuses=status_filter,
            search=search,
            sort_by="created_at",
            sort_order="desc"
        )
        
        # Generate CSV content
        export_service = ExportService()
        csv_content = export_service.generate_csv(bug_reports)
        
        # Generate filename with timestamp
        filename = export_service.generate_filename()
        
        # Create streaming response
        return StreamingResponse(
            io.StringIO(csv_content),
            media_type="text/csv",
            headers={
                "Content-Disposition": f"attachment; filename={filename}"
            }
        )
    
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to export CSV: {str(e)}"
        )
