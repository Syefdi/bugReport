"""
Bug Report API Router
REST API endpoints for bug report CRUD operations
"""
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session

from app.database import get_db
from app.services.bug_service import BugReportService
from app.schemas.bug_report import (
    BugReportCreate,
    BugReportUpdate,
    BugReportResponse,
    BugReportDetailResponse
)
from app.models.enums import SeverityEnum, StatusEnum
from app.dependencies import get_current_user
from app.models.user import User


router = APIRouter(prefix="/bugs", tags=["bugs"])


@router.post(
    "",
    response_model=BugReportDetailResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Create a new bug report"
)
def create_bug(
    bug_data: BugReportCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Create a new bug report with initial audit entry
    
    Requirements: 1.1-1.12
    """
    try:
        service = BugReportService(db)
        # Set reporter_name from authenticated user
        return service.create_bug_report(bug_data, reporter_username=current_user.username)
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to create bug report: {str(e)}"
        )


@router.get(
    "",
    response_model=List[BugReportResponse],
    summary="List all bug reports with filtering and sorting"
)
def list_bugs(
    severity: Optional[List[SeverityEnum]] = Query(None, description="Filter by severity"),
    status_filter: Optional[List[StatusEnum]] = Query(None, alias="status", description="Filter by status"),
    search: Optional[str] = Query(None, max_length=200, description="Search in title and description"),
    sort_by: str = Query("created_at", description="Sort by column"),
    sort_order: str = Query("desc", regex="^(asc|desc)$", description="Sort order"),
    reporter_name: Optional[str] = Query(None, max_length=100, description="Filter by reporter name (for Tester mode)"),
    assigned_to: Optional[str] = Query(None, max_length=100, description="Filter by assigned_to (for Developer mode)"),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Retrieve all bug reports with optional filtering, searching, and sorting
    
    Query Parameters:
    - severity: Filter by one or more severity levels (Low, Medium, High, Critical)
    - status: Filter by one or more status values (Open, In Progress, Resolved)
    - search: Search text for title and description (max 200 chars)
    - sort_by: Column to sort by (default: created_at)
    - sort_order: Sort direction - 'asc' or 'desc' (default: desc)
    - reporter_name: Filter by reporter name (for Tester mode)
    - assigned_to: Filter by assigned_to (for Developer mode)
    
    Requirements: 2.1-2.6, 3.1-3.8, 4.1-4.7
    """
    try:
        service = BugReportService(db)
        return service.get_bug_reports(
            severities=severity,
            statuses=status_filter,
            search=search,
            sort_by=sort_by,
            sort_order=sort_order,
            reporter_name=reporter_name,
            assigned_to=assigned_to
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to retrieve bug reports: {str(e)}"
        )


@router.get(
    "/{bug_id}",
    response_model=BugReportDetailResponse,
    summary="Get a single bug report with audit trail"
)
def get_bug(
    bug_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Retrieve a single bug report by ID with audit trail
    
    Requirements: 2.6, 8.1-8.4
    """
    service = BugReportService(db)
    bug = service.get_bug_report_by_id(bug_id)
    
    if not bug:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Bug report with ID {bug_id} not found"
        )
    
    return bug


@router.put(
    "/{bug_id}",
    response_model=BugReportDetailResponse,
    summary="Update a bug report"
)
def update_bug(
    bug_id: int,
    bug_data: BugReportUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Update an existing bug report
    
    Creates audit entry if status changed
    
    Requirements: 6.1-6.7, 8.1-8.3
    """
    try:
        service = BugReportService(db)
        updated_bug = service.update_bug_report(bug_id, bug_data)
        
        if not updated_bug:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Bug report with ID {bug_id} not found"
            )
        
        return updated_bug
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to update bug report: {str(e)}"
        )


@router.delete(
    "/{bug_id}",
    status_code=status.HTTP_204_NO_CONTENT,
    summary="Delete a bug report"
)
def delete_bug(
    bug_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Delete a bug report (cascades to audit entries)
    
    Requirements: 7.1-7.6
    """
    try:
        service = BugReportService(db)
        deleted = service.delete_bug_report(bug_id)
        
        if not deleted:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Bug report with ID {bug_id} not found"
            )
        
        return None
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to delete bug report: {str(e)}"
        )
