"""
Session ORM Model
Represents a user session for authentication
"""
from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.models.base import Base


class Session(Base):
    """
    Session entity for user authentication
    
    Attributes:
        id: Unique identifier (auto-generated)
        user_id: Foreign key to users table
        session_token: Unique session token (max 255 characters)
        created_at: Session creation timestamp (auto-generated)
        expires_at: Session expiration timestamp
        user: Relationship to User entity
    """
    __tablename__ = "sessions"
    
    # Primary key
    id = Column(Integer, primary_key=True, index=True)
    
    # Session data
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    session_token = Column(String(255), unique=True, nullable=False, index=True)
    
    # Timestamps
    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False
    )
    expires_at = Column(DateTime(timezone=True), nullable=False)
    
    # Relationship
    user = relationship("User", back_populates="sessions")
    
    def __repr__(self):
        return f"<Session(id={self.id}, user_id={self.user_id})>"
