"""
Authentication API Router
REST API endpoints for user authentication
"""
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, status, Response, Cookie
from sqlalchemy.orm import Session

from app.database import get_db
from app.services.auth_service import AuthService
from app.schemas.auth import UserRegister, UserLogin, AuthResponse, UserResponse
from app.dependencies import get_current_user
from app.models.user import User


router = APIRouter(prefix="/auth", tags=["authentication"])


@router.post(
    "/register",
    response_model=AuthResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Register a new user"
)
def register(
    user_data: UserRegister,
    response: Response,
    db: Session = Depends(get_db)
):
    """
    Register a new user account
    
    - Validates username uniqueness
    - Hashes password with bcrypt
    - Creates user account
    - Creates session and sets cookie
    
    Returns:
        User information and success message
        
    Raises:
        400: If username already exists
        500: If registration fails
    """
    try:
        auth_service = AuthService(db)
        
        # Register user
        user = auth_service.register_user(user_data)
        
        # Create session for automatic login
        login_data = UserLogin(username=user_data.username, password=user_data.password)
        user, session_token = auth_service.login_user(login_data)
        
        # Set session cookie
        response.set_cookie(
            key="session_token",
            value=session_token,
            httponly=True,
            max_age=7 * 24 * 60 * 60,  # 7 days in seconds
            samesite="lax"
        )
        
        return AuthResponse(
            user=UserResponse.model_validate(user),
            message="Registration successful"
        )
        
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Registration failed: {str(e)}"
        )


@router.post(
    "/login",
    response_model=AuthResponse,
    summary="Login user"
)
def login(
    login_data: UserLogin,
    response: Response,
    db: Session = Depends(get_db)
):
    """
    Authenticate user and create session
    
    - Verifies username and password
    - Creates session token
    - Sets httponly session cookie
    
    Returns:
        User information and success message
        
    Raises:
        401: If credentials are invalid
        500: If login fails
    """
    try:
        auth_service = AuthService(db)
        
        # Login user
        user, session_token = auth_service.login_user(login_data)
        
        # Set session cookie
        response.set_cookie(
            key="session_token",
            value=session_token,
            httponly=True,
            max_age=7 * 24 * 60 * 60,  # 7 days in seconds
            samesite="lax"
        )
        
        return AuthResponse(
            user=UserResponse.model_validate(user),
            message="Login successful"
        )
        
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=str(e)
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Login failed: {str(e)}"
        )


@router.post(
    "/logout",
    status_code=status.HTTP_200_OK,
    summary="Logout user"
)
def logout(
    response: Response,
    session_token: Optional[str] = Cookie(None),
    db: Session = Depends(get_db)
):
    """
    Logout user by invalidating session
    
    - Deletes session from database
    - Clears session cookie
    
    Returns:
        Success message
    """
    try:
        auth_service = AuthService(db)
        
        # Delete session if token provided
        if session_token:
            auth_service.logout_user(session_token)
        
        # Clear cookie
        response.delete_cookie(key="session_token")
        
        return {"message": "Logout successful"}
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Logout failed: {str(e)}"
        )


@router.get(
    "/me",
    response_model=UserResponse,
    summary="Get current user"
)
def get_me(user: User = Depends(get_current_user)):
    """
    Get current authenticated user information
    
    Returns:
        Current user information
        
    Raises:
        401: If not authenticated
    """
    return UserResponse.model_validate(user)


@router.get(
    "/users",
    response_model=list[UserResponse],
    summary="Get all users"
)
def get_users(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Get list of all users (excluding current user)
    
    Returns:
        List of users
        
    Raises:
        401: If not authenticated
    """
    try:
        # Get all users except current user
        users = db.query(User).filter(User.id != current_user.id).all()
        return [UserResponse.model_validate(user) for user in users]
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to fetch users: {str(e)}"
        )
