"""
Repositories Package
Data access layer for database operations
"""
from app.repositories.bug_repository import BugReportRepository
from app.repositories.audit_repository import AuditRepository

__all__ = ["BugReportRepository", "AuditRepository"]
