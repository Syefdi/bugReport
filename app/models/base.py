"""
Base SQLAlchemy Model
Declarative base for all ORM models
"""
from sqlalchemy.ext.declarative import declarative_base

# Create Base class for all models to inherit from
Base = declarative_base()
