"""
FastAPI Dependencies
Reusable dependencies for authentication and authorization
"""
from typing import Optional
from fastapi import Cookie, HTTPException, status, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.services.auth_service import AuthService
from app.models.user import User


async def get_current_user(
    session_token: Optional[str] = Cookie(None),
    db: Session = Depends(get_db)
) -> User:
    """
    Dependency to get current authenticated user from session cookie
    
    Args:
        session_token: Session token from cookie
        db: Database session
        
    Returns:
        Current authenticated user
        
    Raises:
        HTTPException: If session is invalid or expired
    """
    if not session_token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated"
        )
    
    auth_service = AuthService(db)
    user = auth_service.get_user_from_session(session_token)
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired session"
        )
    
    return user
