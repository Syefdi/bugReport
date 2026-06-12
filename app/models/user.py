"""
User ORM Model
Represents a user account in the database
"""
from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.models.base import Base


class User(Base):
    """
    User entity for authentication
    
    Attributes:
        id: Unique identifier (auto-generated)
        username: Unique username (max 50 characters)
        password_hash: Bcrypt hashed password (max 255 characters)
        created_at: Account creation timestamp (auto-generated)
        sessions: Relationship to user sessions
        bug_reports: Relationship to bug reports submitted by this user
    """
    __tablename__ = "users"
    
    # Primary key
    id = Column(Integer, primary_key=True, index=True)
    
    # User credentials
    username = Column(String(50), unique=True, nullable=False, index=True)
    password_hash = Column(String(255), nullable=False)
    
    # Timestamp
    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False
    )
    
    # Relationships
    sessions = relationship(
        "Session",
        back_populates="user",
        cascade="all, delete-orphan"
    )
    
    def __repr__(self):
        return f"<User(id={self.id}, username='{self.username}')>"
