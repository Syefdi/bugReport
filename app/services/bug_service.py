"""
Bug Report Service
Business logic layer for bug report operations
"""
from typing import List, Optional, Dict
from sqlalchemy.orm import Session
from app.repositories.bug_repository import BugReportRepository
from app.repositories.audit_repository import AuditRepository
from app.models.bug_report import BugReport
from app.models.enums import SeverityEnum, StatusEnum
from app.schemas.bug_report import (
    BugReportCreate,
    BugReportUpdate,
    BugReportResponse,
    BugReportDetailResponse
)


class BugReportService:
    """
    Service for bug report business logic
    
    Handles:
    - Bug report creation with initial audit entry
    - Bug report retrieval with filtering, searching, and sorting
    - Bug report updates with status change audit tracking
    - Bug report deletion
    
    Requirements: 1.11-1.12, 2.1-2.6, 3.1-3.8, 4.1-4.7, 5.1-5.6, 6.1-6.7, 7.1-7.6, 8.1-8.4
    """
    
    def __init__(self, db: Session):
        """
        Initialize service with database session
        
        Args:
            db: SQLAlchemy database session
        """
        self.db = db
        self.bug_repo = BugReportRepository(db)
        self.audit_repo = AuditRepository(db)
    
    def create_bug_report(self, bug_data: BugReportCreate, reporter_username: str) -> BugReportDetailResponse:
        """
        Create a new bug report with initial audit entry
        
        Creates both the bug report and initial status audit entry in a single transaction
        
        Args:
            bug_data: Bug report creation data
            reporter_username: Username of the authenticated user creating the bug report
            
        Returns:
            Created bug report with audit trail
            
        Requirements: 1.1-1.12, 8.1-8.3
        """
        try:
            # Create bug report with reporter_username from authenticated user
            bug_dict = bug_data.model_dump()
            bug_dict['reporter_name'] = reporter_username
            bug = self.bug_repo.create(bug_dict)
            
            # Create initial audit entry (previous_status is None for new bugs)
            self.audit_repo.create_audit_entry(
                bug_report_id=bug.id,
                previous_status=None,
                new_status=bug.status
            )
            
            # Commit transaction
            self.db.commit()
            
            # Refresh to get audit trail
            self.db.refresh(bug)
            
            return BugReportDetailResponse.model_validate(bug)
        
        except Exception as e:
            self.db.rollback()
            raise e
    
    def get_bug_reports(
        self,
        severities: Optional[List[SeverityEnum]] = None,
        statuses: Optional[List[StatusEnum]] = None,
        search: Optional[str] = None,
        sort_by: str = "created_at",
        sort_order: str = "desc",
        reporter_name: Optional[str] = None,
        assigned_to: Optional[str] = None
    ) -> List[BugReportResponse]:
        """
        Retrieve bug reports with filtering, searching, and sorting
        
        Args:
            severities: Filter by severity levels (optional)
            statuses: Filter by status values (optional)
            search: Search text for title/description (optional)
            sort_by: Column to sort by (default: created_at)
            sort_order: Sort direction - 'asc' or 'desc' (default: desc)
            reporter_name: Filter by reporter name (optional, for Tester mode)
            assigned_to: Filter by assigned_to (optional, for Developer mode)
            
        Returns:
            List of bug reports
            
        Requirements: 2.1-2.6, 3.1-3.8, 4.1-4.7
        """
        bugs = self.bug_repo.find_all(
            severities=severities,
            statuses=statuses,
            search=search,
            sort_by=sort_by,
            sort_order=sort_order,
            reporter_name=reporter_name,
            assigned_to=assigned_to
        )
        
        return [BugReportResponse.model_validate(bug) for bug in bugs]
    
    def get_bug_report_by_id(self, bug_id: int) -> Optional[BugReportDetailResponse]:
        """
        Retrieve a single bug report with audit trail
        
        Args:
            bug_id: Bug report ID
            
        Returns:
            Bug report with audit trail or None if not found
            
        Requirements: 2.6, 6.1-6.7, 8.1-8.4
        """
        bug = self.bug_repo.find_by_id(bug_id, include_audit=True)
        
        if not bug:
            return None
        
        return BugReportDetailResponse.model_validate(bug)
    
    def update_bug_report(
        self,
        bug_id: int,
        bug_data: BugReportUpdate
    ) -> Optional[BugReportDetailResponse]:
        """
        Update a bug report and create audit entry if status changed
        
        Args:
            bug_id: Bug report ID
            bug_data: Updated bug report data
            
        Returns:
            Updated bug report with audit trail or None if not found
            
        Requirements: 6.1-6.7, 8.1-8.3
        """
        try:
            # Find existing bug
            bug = self.bug_repo.find_by_id(bug_id)
            
            if not bug:
                return None
            
            # Check if status changed
            previous_status = bug.status
            update_dict = bug_data.model_dump()
            new_status = update_dict.get('status')
            status_changed = new_status and new_status != previous_status
            
            # Update bug report
            updated_bug = self.bug_repo.update(bug, update_dict)
            
            # Create audit entry if status changed
            if status_changed:
                self.audit_repo.create_audit_entry(
                    bug_report_id=updated_bug.id,
                    previous_status=previous_status,
                    new_status=new_status
                )
            
            # Commit transaction
            self.db.commit()
            
            # Refresh to get updated audit trail
            self.db.refresh(updated_bug)
            
            return BugReportDetailResponse.model_validate(updated_bug)
        
        except Exception as e:
            self.db.rollback()
            raise e
    
    def delete_bug_report(self, bug_id: int) -> bool:
        """
        Delete a bug report (cascades to audit entries)
        
        Args:
            bug_id: Bug report ID
            
        Returns:
            True if deleted, False if not found
            
        Requirements: 7.1-7.6
        """
        try:
            bug = self.bug_repo.find_by_id(bug_id)
            
            if not bug:
                return False
            
            self.bug_repo.delete(bug)
            self.db.commit()
            
            return True
        
        except Exception as e:
            self.db.rollback()
            raise e
