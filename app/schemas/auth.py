"""
Authentication Pydantic Schemas
Request validation and response serialization for authentication
"""
from datetime import datetime
from pydantic import BaseModel, Field


class UserRegister(BaseModel):
    """
    Schema for user registration
    
    Validates:
    - username: 3-50 characters, alphanumeric and underscore only
    - password: minimum 6 characters
    """
    username: str = Field(
        ...,
        min_length=3,
        max_length=50,
        pattern="^[a-zA-Z0-9_]+$",
        description="Username (3-50 characters, alphanumeric and underscore only)"
    )
    password: str = Field(
        ...,
        min_length=6,
        description="Password (minimum 6 characters)"
    )


class UserLogin(BaseModel):
    """
    Schema for user login
    """
    username: str = Field(..., description="Username")
    password: str = Field(..., description="Password")


class UserResponse(BaseModel):
    """
    Schema for user information response
    """
    id: int = Field(..., description="User ID")
    username: str = Field(..., description="Username")
    created_at: datetime = Field(..., description="Account creation timestamp")
    
    class Config:
        from_attributes = True


class AuthResponse(BaseModel):
    """
    Schema for authentication response
    """
    user: UserResponse = Field(..., description="User information")
    message: str = Field(..., description="Success message")
