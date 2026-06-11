# Design Document

## Overview

The Bug Report Management Tool is a web-based CRUD application that enables QA testers and developers to systematically track software defects. The system follows a three-tier architecture with a FastAPI backend, PostgreSQL database, and vanilla JavaScript frontend. The design emphasizes simplicity, maintainability, and adherence to REST principles while providing robust filtering, search, and audit trail capabilities.

### Design Goals

1. **Simplicity**: Minimal dependencies with vanilla JavaScript frontend and straightforward REST API
2. **Data Integrity**: Comprehensive validation at both API and database layers with proper constraint enforcement
3. **Performance**: Sub-500ms response times for common operations with efficient database queries
4. **Maintainability**: Clear separation of concerns with distinct API, service, and data access layers
5. **Auditability**: Complete status change tracking with immutable audit trail

### Key Design Decisions

**Decision 1: Vanilla JavaScript over Framework**
- **Rationale**: For a CRUD application of this scope, a JavaScript framework introduces unnecessary complexity and build overhead. Vanilla JavaScript with template literals provides sufficient capabilities while maintaining simplicity.
- **Trade-off**: Sacrifices some developer ergonomics but eliminates build tooling and framework learning curve.

**Decision 2: Server-Side Filtering and Sorting**
- **Rationale**: Keeps business logic on the backend where it can be tested and maintained more easily. Frontend acts as a thin presentation layer.
- **Trade-off**: Increases network requests but ensures data consistency and reduces frontend complexity.

**Decision 3: Alembic for Database Migrations**
- **Rationale**: Industry-standard migration tool for SQLAlchemy that provides version control for database schema changes.
- **Trade-off**: Adds migration management overhead but ensures reproducible database schema across environments.

**Decision 4: No ORM for Dashboard Statistics**
- **Rationale**: Use raw SQL for aggregate queries to optimize performance and clarity.
- **Trade-off**: Bypasses ORM abstraction but provides better control over query performance.

## Architecture

### System Architecture

The system follows a three-tier architecture:

```
┌─────────────────────────────────────────────────────────┐
│                    Browser (Client)                      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │  HTML Pages  │  │   Tailwind   │  │  Vanilla JS  │  │
│  │              │  │     CSS      │  │   (API Calls) │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
└────────────────────────┬────────────────────────────────┘
                         │ HTTP/JSON
                         │
┌────────────────────────▼────────────────────────────────┐
│                  FastAPI Backend                         │
│  ┌──────────────────────────────────────────────────┐  │
│  │              API Layer (Routers)                  │  │
│  │  - Request validation (Pydantic models)          │  │
│  │  - Response serialization                         │  │
│  │  - HTTP status codes                              │  │
│  └─────────────────────┬────────────────────────────┘  │
│  ┌─────────────────────▼────────────────────────────┐  │
│  │           Service Layer (Business Logic)          │  │
│  │  - Bug report operations                          │  │
│  │  - Filtering, search, sort logic                  │  │
│  │  - CSV generation                                 │  │
│  │  - Dashboard statistics                          │  │
│  └─────────────────────┬────────────────────────────┘  │
│  ┌─────────────────────▼────────────────────────────┐  │
│  │      Data Access Layer (Repositories)             │  │
│  │  - SQLAlchemy ORM operations                      │  │
│  │  - Query construction                             │  │
│  │  - Transaction management                         │  │
│  └─────────────────────┬────────────────────────────┘  │
└────────────────────────┼────────────────────────────────┘
                         │ SQLAlchemy
                         │
┌────────────────────────▼────────────────────────────────┐
│                PostgreSQL Database                       │
│  ┌──────────────────┐      ┌─────────────────────────┐ │
│  │  bug_reports     │      │  status_audit_entries   │ │
│  │  table           │◄─────│  table                  │ │
│  └──────────────────┘      └─────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

### Request Flow

**Create Bug Report Flow:**
1. User fills form in browser and submits
2. JavaScript sends POST request with JSON payload to `/api/bugs`
3. FastAPI router validates request with Pydantic model
4. Service layer applies business validation rules
5. Repository creates database record via SQLAlchemy ORM
6. Initial audit entry created automatically (via database trigger or service logic)
7. Response returns created bug report with 201 status
8. Frontend updates UI with success message

**Filter/Search Flow:**
1. User selects filters or enters search text
2. JavaScript sends GET request to `/api/bugs?severity=High&search=login`
3. FastAPI router extracts and validates query parameters
4. Service layer builds filtered query
5. Repository executes query with SQLAlchemy filters
6. Response returns filtered bug reports array
7. Frontend re-renders bug list

### Technology Stack Rationale

| Component | Technology | Rationale |
|-----------|-----------|-----------|
| **Backend Framework** | FastAPI | Modern async framework with automatic OpenAPI docs, excellent validation via Pydantic, high performance |
| **Database** | PostgreSQL | ACID compliance, robust constraint enforcement, excellent performance for CRUD operations, enum support |
| **ORM** | SQLAlchemy | Industry-standard Python ORM, powerful query API, migration support via Alembic, relationship handling |
| **Frontend** | Vanilla JavaScript | Zero build complexity, no framework lock-in, sufficient for CRUD interface, fast page loads |
| **CSS Framework** | Tailwind CSS | Utility-first approach reduces custom CSS, responsive by default, consistent design system |
| **API Format** | REST + JSON | Ubiquitous, simple, well-understood, excellent browser support |


## Components and Interfaces

### Backend Components

#### 1. API Layer (Routers)

**Purpose**: Handle HTTP requests, validate input, serialize responses

**Files**:
- `app/api/routers/bugs.py` - Bug CRUD endpoints
- `app/api/routers/dashboard.py` - Statistics endpoint
- `app/api/routers/export.py` - CSV export endpoint

**Key Responsibilities**:
- Request validation using Pydantic models
- HTTP status code management (200, 201, 400, 404, 500)
- Query parameter extraction and validation
- Response serialization
- Exception handling and error response formatting

**Example Interface** (Bugs Router):
```python
@router.post("/bugs", status_code=201, response_model=BugReportResponse)
async def create_bug_report(
    bug_data: BugReportCreate,
    db: Session = Depends(get_db)
) -> BugReportResponse:
    """Create a new bug report"""
    
@router.get("/bugs", response_model=List[BugReportResponse])
async def list_bug_reports(
    severity: Optional[str] = Query(None),
    status: Optional[str] = Query(None),
    search: Optional[str] = Query(None, max_length=200),
    sort_by: Optional[str] = Query("created_at"),
    sort_order: Optional[str] = Query("desc"),
    db: Session = Depends(get_db)
) -> List[BugReportResponse]:
    """List bug reports with optional filters"""
    
@router.get("/bugs/{bug_id}", response_model=BugReportDetailResponse)
async def get_bug_report(
    bug_id: int,
    db: Session = Depends(get_db)
) -> BugReportDetailResponse:
    """Get single bug report with audit trail"""
    
@router.put("/bugs/{bug_id}", response_model=BugReportResponse)
async def update_bug_report(
    bug_id: int,
    bug_data: BugReportUpdate,
    db: Session = Depends(get_db)
) -> BugReportResponse:
    """Update existing bug report"""
    
@router.delete("/bugs/{bug_id}", status_code=204)
async def delete_bug_report(
    bug_id: int,
    db: Session = Depends(get_db)
) -> None:
    """Delete bug report"""
```

#### 2. Service Layer

**Purpose**: Implement business logic, coordinate between API and data layers

**Files**:
- `app/services/bug_service.py` - Bug report business logic
- `app/services/dashboard_service.py` - Statistics aggregation
- `app/services/export_service.py` - CSV generation logic

**Key Responsibilities**:
- Business rule enforcement
- Multi-table transaction coordination
- Filter/search/sort logic
- Audit trail creation on status changes
- CSV formatting per RFC 4180


**Example Interface** (Bug Service):
```python
class BugReportService:
    def __init__(self, db: Session):
        self.db = db
        self.repository = BugReportRepository(db)
    
    def create_bug_report(self, bug_data: BugReportCreate) -> BugReport:
        """Create bug report and initial audit entry"""
        
    def get_bug_reports(
        self,
        severity_filter: Optional[List[str]],
        status_filter: Optional[List[str]],
        search_text: Optional[str],
        sort_by: str,
        sort_order: str
    ) -> List[BugReport]:
        """Retrieve filtered, searched, and sorted bug reports"""
        
    def get_bug_report_by_id(self, bug_id: int) -> Optional[BugReport]:
        """Retrieve single bug report with audit trail"""
        
    def update_bug_report(
        self,
        bug_id: int,
        bug_data: BugReportUpdate
    ) -> Optional[BugReport]:
        """Update bug report and create audit entry if status changed"""
        
    def delete_bug_report(self, bug_id: int) -> bool:
        """Delete bug report and cascade audit entries"""
```

#### 3. Repository Layer (Data Access)

**Purpose**: Database operations and query construction

**Files**:
- `app/repositories/bug_repository.py` - Bug report database operations
- `app/repositories/audit_repository.py` - Audit entry database operations

**Key Responsibilities**:
- SQLAlchemy ORM query construction
- Database transaction management
- Relationship loading (eager/lazy)
- Raw SQL for complex aggregations

**Example Interface** (Bug Repository):
```python
class BugReportRepository:
    def __init__(self, db: Session):
        self.db = db
    
    def create(self, bug_data: dict) -> BugReport:
        """Insert new bug report"""
        
    def find_all(self, filters: dict, sort: dict) -> List[BugReport]:
        """Query bug reports with filters and sorting"""
        
    def find_by_id(self, bug_id: int) -> Optional[BugReport]:
        """Query single bug report by ID"""
        
    def update(self, bug_id: int, bug_data: dict) -> Optional[BugReport]:
        """Update existing bug report"""
        
    def delete(self, bug_id: int) -> bool:
        """Delete bug report"""
        
    def get_statistics(self) -> dict:
        """Execute aggregate queries for dashboard"""
```

#### 4. Database Models (ORM)

**Purpose**: Define database schema and relationships

**Files**:
- `app/models/bug_report.py` - BugReport ORM model
- `app/models/status_audit.py` - StatusAuditEntry ORM model
- `app/models/enums.py` - Severity and Status enums

**Key Responsibilities**:
- Table definitions with constraints
- Relationship definitions
- Default values and auto-generated fields
- Enum type definitions


#### 5. Pydantic Schemas (Validation Models)

**Purpose**: Request/response validation and serialization

**Files**:
- `app/schemas/bug_report.py` - Bug report schemas

**Schemas**:
- `BugReportCreate` - Create request validation
- `BugReportUpdate` - Update request validation
- `BugReportResponse` - List response serialization
- `BugReportDetailResponse` - Detail response with audit trail
- `StatusAuditEntryResponse` - Audit entry serialization
- `DashboardStatsResponse` - Dashboard statistics response

**Example Schemas**:
```python
class BugReportCreate(BaseModel):
    title: str = Field(..., min_length=1, max_length=200)
    description: str = Field(..., min_length=1, max_length=5000)
    severity: SeverityEnum
    status: StatusEnum
    assigned_to: str = Field(..., min_length=1, max_length=100)

class BugReportResponse(BaseModel):
    id: int
    title: str
    description: str
    severity: SeverityEnum
    status: StatusEnum
    assigned_to: str
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True

class BugReportDetailResponse(BugReportResponse):
    audit_trail: List[StatusAuditEntryResponse]
```

### Frontend Components

#### 1. HTML Pages

**Files**:
- `static/index.html` - Main bug list page
- `static/create.html` - Bug creation form page
- `static/edit.html` - Bug edit form page
- `static/detail.html` - Bug detail view with audit trail

**Responsibilities**:
- Semantic HTML structure
- Tailwind CSS classes for styling
- Script tags to load JavaScript modules
- Template structure for dynamic content

#### 2. JavaScript Modules

**Files**:
- `static/js/api.js` - API client functions
- `static/js/bugList.js` - Bug list rendering and filtering
- `static/js/bugForm.js` - Form validation and submission
- `static/js/bugDetail.js` - Detail view rendering
- `static/js/dashboard.js` - Dashboard statistics rendering
- `static/js/export.js` - CSV export functionality
- `static/js/utils.js` - Shared utility functions (date formatting, error display)

**Key Responsibilities**:
- DOM manipulation
- Event listeners for user interactions
- API request construction and error handling
- Client-side form validation (complementary to server-side)
- Dynamic content rendering from API responses
- URL query parameter management for filters/search


**Example Interface** (API Client):
```javascript
// static/js/api.js
export const BugAPI = {
    async createBug(bugData) {
        const response = await fetch('/api/bugs', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(bugData)
        });
        if (!response.ok) throw await response.json();
        return await response.json();
    },
    
    async getBugs(params = {}) {
        const queryString = new URLSearchParams(params).toString();
        const response = await fetch(`/api/bugs?${queryString}`);
        if (!response.ok) throw await response.json();
        return await response.json();
    },
    
    async getBug(id) {
        const response = await fetch(`/api/bugs/${id}`);
        if (!response.ok) throw await response.json();
        return await response.json();
    },
    
    async updateBug(id, bugData) {
        const response = await fetch(`/api/bugs/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(bugData)
        });
        if (!response.ok) throw await response.json();
        return await response.json();
    },
    
    async deleteBug(id) {
        const response = await fetch(`/api/bugs/${id}`, {
            method: 'DELETE'
        });
        if (!response.ok) throw await response.json();
    },
    
    async getDashboardStats() {
        const response = await fetch('/api/dashboard/stats');
        if (!response.ok) throw await response.json();
        return await response.json();
    },
    
    async exportCSV(params = {}) {
        const queryString = new URLSearchParams(params).toString();
        window.location.href = `/api/export/csv?${queryString}`;
    }
};
```

### Interface Contracts

#### API Request/Response Formats

**POST /api/bugs** (Create Bug Report)

Request:
```json
{
    "title": "Login button not responding",
    "description": "When clicking the login button on the home page, nothing happens. Expected behavior is to navigate to the dashboard.",
    "severity": "High",
    "status": "Open",
    "assigned_to": "John Doe"
}
```

Response (201 Created):
```json
{
    "id": 1,
    "title": "Login button not responding",
    "description": "When clicking the login button on the home page, nothing happens. Expected behavior is to navigate to the dashboard.",
    "severity": "High",
    "status": "Open",
    "assigned_to": "John Doe",
    "created_at": "2025-01-15T10:30:00Z",
    "updated_at": "2025-01-15T10:30:00Z"
}
```


**GET /api/bugs** (List Bug Reports with Filters)

Request: `GET /api/bugs?severity=High,Critical&status=Open&search=login&sort_by=created_at&sort_order=desc`

Response (200 OK):
```json
[
    {
        "id": 1,
        "title": "Login button not responding",
        "description": "When clicking the login button...",
        "severity": "High",
        "status": "Open",
        "assigned_to": "John Doe",
        "created_at": "2025-01-15T10:30:00Z",
        "updated_at": "2025-01-15T10:30:00Z"
    }
]
```

**GET /api/bugs/{id}** (Get Bug Report Detail)

Response (200 OK):
```json
{
    "id": 1,
    "title": "Login button not responding",
    "description": "When clicking the login button...",
    "severity": "High",
    "status": "In Progress",
    "assigned_to": "John Doe",
    "created_at": "2025-01-15T10:30:00Z",
    "updated_at": "2025-01-15T11:45:00Z",
    "audit_trail": [
        {
            "id": 1,
            "bug_report_id": 1,
            "previous_status": null,
            "new_status": "Open",
            "changed_at": "2025-01-15T10:30:00Z"
        },
        {
            "id": 2,
            "bug_report_id": 1,
            "previous_status": "Open",
            "new_status": "In Progress",
            "changed_at": "2025-01-15T11:45:00Z"
        }
    ]
}
```

**PUT /api/bugs/{id}** (Update Bug Report)

Request:
```json
{
    "title": "Login button not responding",
    "description": "Updated description with more details",
    "severity": "Critical",
    "status": "Resolved",
    "assigned_to": "Jane Smith"
}
```

Response (200 OK): Same as create response

**DELETE /api/bugs/{id}** (Delete Bug Report)

Response: 204 No Content

**GET /api/dashboard/stats** (Dashboard Statistics)

Response (200 OK):
```json
{
    "by_status": {
        "Open": 15,
        "In Progress": 8,
        "Resolved": 42
    },
    "by_severity": {
        "Low": 10,
        "Medium": 25,
        "High": 20,
        "Critical": 10
    }
}
```

**GET /api/export/csv** (CSV Export)

Response: File download with `Content-Disposition: attachment; filename=bug_report_export_20250115_103000.csv`

CSV Content:
```csv
id,title,description,severity,status,assigned_to,created_at
1,"Login button not responding","When clicking the login button...","High","Open","John Doe","2025-01-15T10:30:00Z"
```


#### Error Response Formats

**400 Bad Request** (Validation Error):
```json
{
    "detail": [
        {
            "loc": ["body", "title"],
            "msg": "ensure this value has at most 200 characters",
            "type": "value_error.any_str.max_length"
        }
    ]
}
```

**404 Not Found**:
```json
{
    "detail": "Bug report with id 999 not found"
}
```

**500 Internal Server Error**:
```json
{
    "detail": "An internal server error occurred. Please try again later."
}
```

## Data Models

### Database Schema

#### Table: bug_reports

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | SERIAL | PRIMARY KEY | Auto-incrementing unique identifier |
| title | VARCHAR(200) | NOT NULL | Bug report title |
| description | TEXT | NOT NULL, CHECK(LENGTH(description) <= 5000) | Detailed bug description |
| severity | ENUM('Low','Medium','High','Critical') | NOT NULL | Severity classification |
| status | ENUM('Open','In Progress','Resolved') | NOT NULL | Current status |
| assigned_to | VARCHAR(100) | NOT NULL | Person assigned to the bug |
| created_at | TIMESTAMP WITH TIME ZONE | NOT NULL, DEFAULT CURRENT_TIMESTAMP | Creation timestamp |
| updated_at | TIMESTAMP WITH TIME ZONE | NOT NULL, DEFAULT CURRENT_TIMESTAMP, ON UPDATE CURRENT_TIMESTAMP | Last update timestamp |

**Indexes**:
- PRIMARY KEY on `id`
- INDEX on `severity` (for filtering)
- INDEX on `status` (for filtering)
- INDEX on `created_at DESC` (for default sort)
- GIN INDEX on `title`, `description` using `pg_trgm` (for text search optimization)

#### Table: status_audit_entries

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | SERIAL | PRIMARY KEY | Auto-incrementing unique identifier |
| bug_report_id | INTEGER | NOT NULL, FOREIGN KEY REFERENCES bug_reports(id) ON DELETE CASCADE | Reference to bug report |
| previous_status | ENUM('Open','In Progress','Resolved') | NULL | Previous status value (NULL for initial entry) |
| new_status | ENUM('Open','In Progress','Resolved') | NOT NULL | New status value |
| changed_at | TIMESTAMP WITH TIME ZONE | NOT NULL, DEFAULT CURRENT_TIMESTAMP | Change timestamp |

**Indexes**:
- PRIMARY KEY on `id`
- INDEX on `bug_report_id` (for audit trail queries)
- INDEX on `changed_at` (for chronological ordering)

**Foreign Key Constraint**:
- `bug_report_id` → `bug_reports(id)` with `ON DELETE CASCADE` (ensures audit entries are deleted when bug is deleted)


### SQLAlchemy ORM Models

#### BugReport Model

```python
# app/models/bug_report.py
from sqlalchemy import Column, Integer, String, Text, Enum, DateTime, CheckConstraint
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.models.base import Base
from app.models.enums import SeverityEnum, StatusEnum

class BugReport(Base):
    __tablename__ = "bug_reports"
    
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(200), nullable=False)
    description = Column(Text, nullable=False)
    severity = Column(Enum(SeverityEnum), nullable=False, index=True)
    status = Column(Enum(StatusEnum), nullable=False, index=True)
    assigned_to = Column(String(100), nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False)
    
    # Relationship to audit entries
    audit_trail = relationship(
        "StatusAuditEntry",
        back_populates="bug_report",
        cascade="all, delete-orphan",
        order_by="StatusAuditEntry.changed_at"
    )
    
    # Table constraints
    __table_args__ = (
        CheckConstraint('LENGTH(description) <= 5000', name='check_description_length'),
    )
```

#### StatusAuditEntry Model

```python
# app/models/status_audit.py
from sqlalchemy import Column, Integer, ForeignKey, Enum, DateTime
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.models.base import Base
from app.models.enums import StatusEnum

class StatusAuditEntry(Base):
    __tablename__ = "status_audit_entries"
    
    id = Column(Integer, primary_key=True, index=True)
    bug_report_id = Column(Integer, ForeignKey("bug_reports.id", ondelete="CASCADE"), nullable=False, index=True)
    previous_status = Column(Enum(StatusEnum), nullable=True)
    new_status = Column(Enum(StatusEnum), nullable=False)
    changed_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False, index=True)
    
    # Relationship to bug report
    bug_report = relationship("BugReport", back_populates="audit_trail")
```

#### Enum Definitions

```python
# app/models/enums.py
import enum

class SeverityEnum(str, enum.Enum):
    LOW = "Low"
    MEDIUM = "Medium"
    HIGH = "High"
    CRITICAL = "Critical"

class StatusEnum(str, enum.Enum):
    OPEN = "Open"
    IN_PROGRESS = "In Progress"
    RESOLVED = "Resolved"
```

### Database Migration Strategy

**Tool**: Alembic (SQLAlchemy migration tool)

**Migration Files Location**: `alembic/versions/`

**Initial Migration**: `001_create_bug_reports_and_audit_tables.py`


**Migration Workflow**:
1. Developer modifies ORM models
2. Generate migration: `alembic revision --autogenerate -m "description"`
3. Review generated migration file
4. Apply migration: `alembic upgrade head`
5. Rollback if needed: `alembic downgrade -1`

**Initial Migration Content**:
```python
def upgrade():
    # Create enum types
    op.execute("CREATE TYPE severityenum AS ENUM ('Low', 'Medium', 'High', 'Critical')")
    op.execute("CREATE TYPE statusenum AS ENUM ('Open', 'In Progress', 'Resolved')")
    
    # Create bug_reports table
    op.create_table(
        'bug_reports',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('title', sa.String(length=200), nullable=False),
        sa.Column('description', sa.Text(), nullable=False),
        sa.Column('severity', sa.Enum('Low', 'Medium', 'High', 'Critical', name='severityenum'), nullable=False),
        sa.Column('status', sa.Enum('Open', 'In Progress', 'Resolved', name='statusenum'), nullable=False),
        sa.Column('assigned_to', sa.String(length=100), nullable=False),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.text('now()'), nullable=False),
        sa.Column('updated_at', sa.DateTime(timezone=True), server_default=sa.text('now()'), nullable=False),
        sa.PrimaryKeyConstraint('id'),
        sa.CheckConstraint('LENGTH(description) <= 5000', name='check_description_length')
    )
    op.create_index(op.f('ix_bug_reports_id'), 'bug_reports', ['id'])
    op.create_index(op.f('ix_bug_reports_severity'), 'bug_reports', ['severity'])
    op.create_index(op.f('ix_bug_reports_status'), 'bug_reports', ['status'])
    op.create_index(op.f('ix_bug_reports_created_at'), 'bug_reports', ['created_at'], postgresql_ops={'created_at': 'DESC'})
    
    # Create status_audit_entries table
    op.create_table(
        'status_audit_entries',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('bug_report_id', sa.Integer(), nullable=False),
        sa.Column('previous_status', sa.Enum('Open', 'In Progress', 'Resolved', name='statusenum'), nullable=True),
        sa.Column('new_status', sa.Enum('Open', 'In Progress', 'Resolved', name='statusenum'), nullable=False),
        sa.Column('changed_at', sa.DateTime(timezone=True), server_default=sa.text('now()'), nullable=False),
        sa.ForeignKeyConstraint(['bug_report_id'], ['bug_reports.id'], ondelete='CASCADE'),
        sa.PrimaryKeyConstraint('id')
    )
    op.create_index(op.f('ix_status_audit_entries_id'), 'status_audit_entries', ['id'])
    op.create_index(op.f('ix_status_audit_entries_bug_report_id'), 'status_audit_entries', ['bug_report_id'])
    op.create_index(op.f('ix_status_audit_entries_changed_at'), 'status_audit_entries', ['changed_at'])
    
    # Enable pg_trgm extension for text search
    op.execute("CREATE EXTENSION IF NOT EXISTS pg_trgm")
    
    # Create GIN index for text search
    op.execute("CREATE INDEX ix_bug_reports_text_search ON bug_reports USING GIN (to_tsvector('english', title || ' ' || description))")

def downgrade():
    op.drop_index('ix_bug_reports_text_search', table_name='bug_reports')
    op.drop_table('status_audit_entries')
    op.drop_table('bug_reports')
    op.execute("DROP TYPE statusenum")
    op.execute("DROP TYPE severityenum")
```

