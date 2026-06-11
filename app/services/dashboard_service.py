"""
Dashboard Service
Business logic for dashboard statistics
"""
from sqlalchemy.orm import Session
from app.repositories.bug_repository import BugReportRepository
from app.schemas.bug_report import DashboardStatsResponse


class DashboardService:
    """
    Service for dashboard statistics
    
    Handles:
    - Aggregated counts by status and severity
    
    Requirements: 10.1-10.6
    """
    
    def __init__(self, db: Session):
        """
        Initialize service with database session
        
        Args:
            db: SQLAlchemy database session
        """
        self.db = db
        self.bug_repo = BugReportRepository(db)
    
    def get_statistics(self) -> DashboardStatsResponse:
        """
        Get dashboard statistics
        
        Returns:
            Aggregated bug counts by status and severity
            
        Requirements: 10.1-10.6
        """
        stats = self.bug_repo.get_statistics()
        return DashboardStatsResponse(**stats)
