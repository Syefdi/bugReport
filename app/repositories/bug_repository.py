"""
Bug Report Repository
Data access layer for bug report CRUD operations
"""
from typing import List, Optional, Dict
from sqlalchemy.orm import Session, joinedload
from sqlalchemy import func, or_, desc, asc, text
from app.models.bug_report import BugReport
from app.models.enums import SeverityEnum, StatusEnum


class BugReportRepository:
    """
    Repository for bug report database operations
    
    Handles:
    - CRUD operations (Create, Read, Update, Delete)
    - Filtering by severity and status
    - Text search on title and description
    - Sorting by various columns
    - Dashboard statistics aggregation
    
    Requirements: 1.11, 2.1-2.6, 3.3-3.8, 4.1-4.7, 5.1-5.6, 6.1-6.7, 7.1-7.6, 10.1-10.6
    """
    
    def __init__(self, db: Session):
        """
        Initialize repository with database session
        
        Args:
            db: SQLAlchemy database session
        """
        self.db = db
    
    def create(self, bug_data: Dict) -> BugReport:
        """
        Create a new bug report
        
        Args:
            bug_data: Dictionary with bug report fields
            
        Returns:
            Created BugReport instance
            
        Requirements: 1.1-1.12
        """
        bug = BugReport(**bug_data)
        self.db.add(bug)
        self.db.flush()  # Flush to get the ID without committing
        self.db.refresh(bug)
        return bug
    
    def find_all(
        self,
        severities: Optional[List[SeverityEnum]] = None,
        statuses: Optional[List[StatusEnum]] = None,
        search: Optional[str] = None,
        sort_by: str = "created_at",
        sort_order: str = "desc",
        reporter_name: Optional[str] = None,
        assigned_to: Optional[str] = None
    ) -> List[BugReport]:
        """
        Retrieve all bug reports with optional filtering, searching, and sorting
        
        Args:
            severities: Filter by severity levels (optional)
            statuses: Filter by status values (optional)
            search: Search text for title/description (optional)
            sort_by: Column to sort by (default: created_at)
            sort_order: Sort direction - 'asc' or 'desc' (default: desc)
            reporter_name: Filter by reporter name (optional, for Tester mode)
            assigned_to: Filter by assigned_to (optional, for Developer mode)
            
        Returns:
            List of BugReport instances
            
        Requirements: 2.1-2.6, 3.1-3.8, 4.1-4.7
        """
        query = self.db.query(BugReport)
        
        # Apply severity filter
        if severities:
            query = query.filter(BugReport.severity.in_(severities))
        
        # Apply status filter
        if statuses:
            query = query.filter(BugReport.status.in_(statuses))
        
        # Apply reporter name filter (for Tester mode)
        if reporter_name:
            query = query.filter(BugReport.reporter_name == reporter_name)
        
        # Apply assigned_to filter (for Developer mode)
        if assigned_to:
            query = query.filter(BugReport.assigned_to == assigned_to)
        
        # Apply text search using PostgreSQL full-text search
        if search and search.strip():
            search_term = search.strip()
            # Use ILIKE for simple pattern matching (works with pg_trgm extension)
            search_filter = or_(
                BugReport.title.ilike(f"%{search_term}%"),
                BugReport.description.ilike(f"%{search_term}%")
            )
            query = query.filter(search_filter)
        
        # Apply sorting
        valid_sort_columns = {
            "id": BugReport.id,
            "title": BugReport.title,
            "severity": BugReport.severity,
            "status": BugReport.status,
            "assigned_to": BugReport.assigned_to,
            "created_at": BugReport.created_at,
            "updated_at": BugReport.updated_at
        }
        
        sort_column = valid_sort_columns.get(sort_by, BugReport.created_at)
        
        if sort_order.lower() == "asc":
            query = query.order_by(asc(sort_column))
        else:
            query = query.order_by(desc(sort_column))
        
        return query.all()
    
    def find_by_id(self, bug_id: int, include_audit: bool = False) -> Optional[BugReport]:
        """
        Retrieve a bug report by ID
        
        Args:
            bug_id: Bug report ID
            include_audit: Whether to eager-load audit trail (default: False)
            
        Returns:
            BugReport instance or None if not found
            
        Requirements: 2.6, 6.1-6.7
        """
        query = self.db.query(BugReport)
        
        if include_audit:
            # Eager load audit trail to avoid N+1 queries
            query = query.options(joinedload(BugReport.audit_trail))
        
        return query.filter(BugReport.id == bug_id).first()
    
    def update(self, bug: BugReport, update_data: Dict) -> BugReport:
        """
        Update an existing bug report
        
        Args:
            bug: BugReport instance to update
            update_data: Dictionary with fields to update
            
        Returns:
            Updated BugReport instance
            
        Requirements: 6.1-6.7
        """
        for key, value in update_data.items():
            if hasattr(bug, key):
                setattr(bug, key, value)
        
        self.db.flush()
        self.db.refresh(bug)
        return bug
    
    def delete(self, bug: BugReport) -> None:
        """
        Delete a bug report (cascades to audit entries)
        
        Args:
            bug: BugReport instance to delete
            
        Requirements: 7.1-7.6
        """
        self.db.delete(bug)
        self.db.flush()
    
    def get_statistics(self) -> Dict:
        """
        Get aggregated statistics for dashboard
        
        Returns:
            Dictionary with counts by status and severity
            
        Requirements: 10.1-10.6
        """
        # Count by status
        status_counts = (
            self.db.query(
                BugReport.status,
                func.count(BugReport.id).label("count")
            )
            .group_by(BugReport.status)
            .all()
        )
        
        # Count by severity
        severity_counts = (
            self.db.query(
                BugReport.severity,
                func.count(BugReport.id).label("count")
            )
            .group_by(BugReport.severity)
            .all()
        )
        
        # Format results
        by_status = {status.value: 0 for status in StatusEnum}
        for status, count in status_counts:
            by_status[status.value] = count
        
        by_severity = {severity.value: 0 for severity in SeverityEnum}
        for severity, count in severity_counts:
            by_severity[severity.value] = count
        
        return {
            "by_status": by_status,
            "by_severity": by_severity
        }
