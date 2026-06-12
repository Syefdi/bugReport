"""
Dashboard API Router
REST API endpoint for dashboard statistics
"""
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.services.dashboard_service import DashboardService
from app.schemas.bug_report import DashboardStatsResponse
from app.dependencies import get_current_user
from app.models.user import User


router = APIRouter(prefix="/dashboard", tags=["dashboard"])


@router.get(
    "/stats",
    response_model=DashboardStatsResponse,
    summary="Get dashboard statistics"
)
def get_statistics(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Get aggregated bug report statistics
    
    Returns counts grouped by:
    - Status (Open, In Progress, Resolved)
    - Severity (Low, Medium, High, Critical)
    
    Requirements: 10.1-10.6
    """
    try:
        service = DashboardService(db)
        return service.get_statistics()
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to retrieve statistics: {str(e)}"
        )
