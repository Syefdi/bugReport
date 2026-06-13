"""
Authentication Service
Handles user registration, login, logout, and session management
"""
import secrets
from datetime import datetime, timedelta, timezone
from typing import Optional
import bcrypt
from sqlalchemy.orm import Session
from sqlalchemy import and_

from app.models.user import User
from app.models.session import Session as SessionModel
from app.schemas.auth import UserRegister, UserLogin


class AuthService:
    """Service for authentication operations"""
    
    SESSION_EXPIRY_DAYS = 7
    
    def __init__(self, db: Session):
        self.db = db
    
    def hash_password(self, password: str) -> str:
        """Hash a password using bcrypt"""
        salt = bcrypt.gensalt()
        return bcrypt.hashpw(password.encode('utf-8'), salt).decode('utf-8')
    
    def verify_password(self, plain_password: str, hashed_password: str) -> bool:
        """Verify a password against its hash"""
        return bcrypt.checkpw(
            plain_password.encode('utf-8'),
            hashed_password.encode('utf-8')
        )
    
    def generate_session_token(self) -> str:
        """Generate a secure random session token"""
        return secrets.token_urlsafe(32)
    
    def register_user(self, user_data: UserRegister) -> User:
        """
        Register a new user
        
        Args:
            user_data: User registration data
            
        Returns:
            Created user
            
        Raises:
            ValueError: If username already exists
        """
        # Check if username already exists
        existing_user = self.db.query(User).filter(
            User.username == user_data.username
        ).first()
        
        if existing_user:
            raise ValueError("Username already exists")
        
        # Hash password
        password_hash = self.hash_password(user_data.password)
        
        # Create user
        user = User(
            username=user_data.username,
            password_hash=password_hash
        )
        
        self.db.add(user)
        self.db.commit()
        self.db.refresh(user)
        
        return user
    
    def login_user(self, login_data: UserLogin) -> tuple[User, str]:
        """
        Authenticate user and create session
        
        Args:
            login_data: User login credentials
            
        Returns:
            Tuple of (user, session_token)
            
        Raises:
            ValueError: If credentials are invalid
        """
        # Find user by username
        user = self.db.query(User).filter(
            User.username == login_data.username
        ).first()
        
        if not user:
            raise ValueError("Invalid username or password")
        
        # Verify password
        if not self.verify_password(login_data.password, user.password_hash):
            raise ValueError("Invalid username or password")
        
        # Generate session token
        session_token = self.generate_session_token()
        
        # Create session
        expires_at = datetime.now(timezone.utc) + timedelta(days=self.SESSION_EXPIRY_DAYS)
        session = SessionModel(
            user_id=user.id,
            session_token=session_token,
            expires_at=expires_at
        )
        
        self.db.add(session)
        self.db.commit()
        
        return user, session_token
    
    def logout_user(self, session_token: str) -> bool:
        """
        Logout user by deleting session
        
        Args:
            session_token: Session token to invalidate
            
        Returns:
            True if session was deleted, False otherwise
        """
        session = self.db.query(SessionModel).filter(
            SessionModel.session_token == session_token
        ).first()
        
        if session:
            self.db.delete(session)
            self.db.commit()
            return True
        
        return False
    
    def get_user_from_session(self, session_token: str) -> Optional[User]:
        """
        Get user from session token
        
        Args:
            session_token: Session token
            
        Returns:
            User if session is valid, None otherwise
        """
        session = self.db.query(SessionModel).filter(
            and_(
                SessionModel.session_token == session_token,
                SessionModel.expires_at > datetime.now(timezone.utc)
            )
        ).first()
        
        if not session:
            return None
        
        # Extend session if user is active (more than 1 day left before expiry)
        time_until_expiry = session.expires_at - datetime.now(timezone.utc)
        if time_until_expiry < timedelta(days=1):
            session.expires_at = datetime.now(timezone.utc) + timedelta(days=self.SESSION_EXPIRY_DAYS)
            self.db.commit()
        
        return self.db.query(User).filter(User.id == session.user_id).first()
    
    def cleanup_expired_sessions(self):
        """Remove expired sessions from database"""
        self.db.query(SessionModel).filter(
            SessionModel.expires_at <= datetime.now(timezone.utc)
        ).delete()
        self.db.commit()
