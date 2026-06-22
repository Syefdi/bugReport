"""
Enum Definitions
Severity and Status enums for bug reports
"""
import enum


class SeverityEnum(str, enum.Enum):
    """
    Severity levels for bug reports
    Inherits from str to ensure proper serialization
    """
    LOW = "Low"
    MEDIUM = "Medium"
    HIGH = "High"
    CRITICAL = "Critical"


class StatusEnum(str, enum.Enum):
    """
    Status values for bug reports
    Inherits from str to ensure proper serialization
    """
    OPEN = "OPEN"
    IN_PROGRESS = "IN_PROGRESS"
    RESOLVED = "RESOLVED"
    CANCELLED = "CANCELLED"
