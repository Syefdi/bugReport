# Bug Report Management Tool

A modern web-based CRUD application for managing software bug reports with comprehensive filtering, search, audit trail capabilities, and a beautiful glassmorphism UI with dark/light theme support.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Python](https://img.shields.io/badge/python-3.8+-blue.svg)
![FastAPI](https://img.shields.io/badge/FastAPI-0.104+-green.svg)
![License](https://img.shields.io/badge/license-Proprietary-red.svg)

## 📸 Screenshots

### Glassmorphism UI Design

<div align="center">

#### Dashboard - Dark Theme
![Dashboard Dark](docs/images/dashboard-dark.png)
*Modern glassmorphism design with frosted glass effect and smooth animations*

#### Dashboard - Light Theme
![Dashboard Light](docs/images/dashboard-light.png)
*Seamless theme switching with consistent design language*

#### Bug List with Filters
![Bug List](docs/images/bug-list.png)
*Real-time filtering and search with glassmorphism cards*

#### Create Bug Report
![Create Bug](docs/images/create-bug.png)
*Clean form design with file attachment support*

#### Bug Detail View
![Bug Detail](docs/images/bug-detail.png)
*Detailed view with audit trail and attachment preview*

#### File Attachment Upload
![File Upload](docs/images/file-upload.png)
*Drag-and-drop file upload with image preview*

#### Image Viewer Modal
![Image Viewer](docs/images/image-viewer.png)
*Full-size image viewer with copy and download features*

#### Authentication Flow
![Login](docs/images/login.png)
*Secure login with theme selection and mode switching*

</div>

### 🎬 Demo

> **Note:** Add GIF or video demo here to showcase the application in action

**Key Features to Capture:**
- Theme switching animation
- Drag-and-drop file upload
- Real-time filtering and search
- Status update with audit trail
- Image viewer with copy functionality

**Recommended Tools:**
- **GIF Recording:** [ScreenToGif](https://www.screentogif.com/) (Windows), [Kap](https://getkap.co/) (Mac)
- **Video Recording:** [OBS Studio](https://obsproject.com/) (All platforms)
- **Screenshot:** Windows Snipping Tool, macOS Screenshot (Cmd+Shift+4)

## ✨ Features

### Core Functionality
- **User Authentication**: Secure username/password authentication with session management
- **Modern UI**: Glassmorphism design with smooth animations and hover effects
- **Dark/Light Theme**: Seamless theme switching with live preview
- **Dual Mode System**: Tester and Developer modes with role-specific views
- **File Attachments**: Upload images, documents, and files to bug reports
  - Multiple file upload with drag-and-drop support
  - Image preview with thumbnails
  - Max 10MB per file
  - Support for images, PDF, documents, archives, videos
  - Secure storage and download
- **Real-time Filtering**: Search and filter bugs by severity, status, reporter, and assignee
- **Audit Trail**: Complete history of status changes with timestamps
- **CSV Export**: Export filtered bug reports for analysis
- **Responsive Design**: Works beautifully on desktop and mobile

### Security Features
- **Password Hashing**: Bcrypt encryption for secure password storage
- **Session Management**: HttpOnly cookies with 7-day expiration
- **Protected Routes**: All API endpoints require authentication
- **Input Validation**: Client and server-side validation

## Technology Stack

### Backend
- **Framework**: FastAPI (modern, high-performance Python web framework)
- **Database**: PostgreSQL
- **ORM**: SQLAlchemy 2.0+
- **Migrations**: Alembic
- **Authentication**: Bcrypt for password hashing, session-based auth
- **Validation**: Pydantic 2.0+

### Frontend
- **HTML5**: Semantic markup
- **CSS3**: Glassmorphism design with CSS variables for theming
- **JavaScript**: Vanilla JS (ES6+) with modular architecture
- **UI/UX**: Apple-inspired minimal design with smooth animations

### Development
- **Python**: 3.8+
- **ASGI Server**: Uvicorn
- **Environment**: WSL2 (Windows Subsystem for Linux)

## Project Structure

```
bugReport/
├── app/
│   ├── api/routers/         # API endpoint routers
│   │   ├── auth.py         # Authentication endpoints
│   │   ├── bugs.py         # Bug report CRUD operations
│   │   ├── dashboard.py    # Statistics endpoints
│   │   ├── export.py       # CSV export
│   │   └── attachments.py  # File upload/download
│   ├── models/             # SQLAlchemy ORM models
│   │   ├── user.py         # User model
│   │   ├── session.py      # Session model
│   │   ├── bug_report.py   # Bug report model
│   │   ├── attachment.py   # File attachment model
│   │   └── status_audit.py # Audit trail model
│   ├── schemas/            # Pydantic validation schemas
│   ├── services/           # Business logic layer
│   │   ├── auth_service.py # Authentication logic
│   │   ├── bug_service.py  # Bug report operations
│   │   └── attachment_service.py # File handling
│   ├── repositories/       # Data access layer
│   ├── database.py         # Database connection
│   ├── dependencies.py     # FastAPI dependencies
│   ├── config.py          # Application configuration
│   └── main.py            # FastAPI application entry
├── static/
│   ├── css/
│   │   └── style.css      # Glassmorphism design with theme support
│   ├── js/
│   │   ├── api.js         # API client module
│   │   ├── session.js     # Session management
│   │   ├── theme.js       # Theme switching
│   │   ├── login.js       # Authentication UI
│   │   ├── bugForm.js     # Bug creation/editing
│   │   ├── bugList.js     # Bug listing with filters
│   │   ├── bugDetail.js   # Bug detail view
│   │   ├── attachmentUpload.js # File upload handling
│   │   └── ...            # Other frontend modules
│   └── *.html             # HTML pages
├── alembic/
│   ├── versions/          # Database migration files
│   └── env.py            # Alembic environment
├── uploads/              # File attachment storage (gitignored)
│   └── bug_attachments/  # Bug report attachments
├── requirements.txt      # Python dependencies
├── alembic.ini          # Alembic configuration
├── .env.example         # Environment variables template
└── README.md            # This file
```

## 🎨 UI Features

### Glassmorphism Design
- Semi-transparent frosted glass effect on all cards
- Backdrop blur for depth and visual hierarchy
- Smooth transitions and animations

### Dark/Light Theme
- **Theme Toggle**: Quick switch between themes via navbar button
- **Live Preview**: See theme changes immediately on landing page
- **Persistence**: Your theme preference is saved across sessions
- **Seamless**: No flash of unstyled content on page load

### Interactive Elements
- **Hover Effects**: Smooth 150ms transitions on all interactive elements
- **Lift Effects**: Cards slightly elevate on hover for tactile feedback
- **Color Transitions**: Buttons and links smoothly change colors

### Landing Page
- **Authentication First**: Secure login/register page as entry point
- **Theme Selection**: Choose light or dark theme on login page
- **Mode Selection**: Select Tester or Developer mode after login
- **Session Persistence**: Stay logged in for 7 days

## Quick Start

**For Demo/Screenshots:** See `docs/SEED_DATA.md` for populating database with realistic demo data.

```bash
# Clone and setup
git clone <repository-url>
cd bugReport
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# Setup database
cp .env.example .env
# Edit .env with your PostgreSQL credentials
alembic upgrade head

# (Optional) Populate demo data
python seed_data.py

# Run application
uvicorn app.main:app --reload

# Visit http://localhost:8000
```

**Demo Users:** See `docs/SEED_DATA.md` for login credentials.

See `README_ATTACHMENT.md` for setting up the file attachment feature.

## Setup Instructions

### 1. Install Dependencies

```bash
# Create virtual environment (recommended)
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install Python packages
pip install -r requirements.txt
```

### 2. Configure Database

```bash
# Copy environment template
cp .env.example .env

# Edit .env file with your PostgreSQL credentials
# Example:
# DATABASE_URL=postgresql://your_username:your_password@localhost:5432/bug_report_db
```

### 3. Create Database

```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE bug_report_db;
\q
```

### 4. Run Database Migrations

```bash
# Apply all migrations (including file attachments)
alembic upgrade head

# Verify migration status
alembic current
```

### 5. Setup File Attachments

```bash
# Create upload directories
mkdir -p uploads/bug_attachments
touch uploads/.gitkeep uploads/bug_attachments/.gitkeep

# Or use automated setup script
bash setup_attachment.sh
```

### 6. Run Application

```bash
# Start FastAPI development server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The application will be available at:
- Frontend: http://localhost:8000
- API Documentation: http://localhost:8000/docs
- Health Check: http://localhost:8000/health

## Development Workflow

### Creating Database Migrations

After modifying ORM models in `app/models/`:

```bash
# Generate migration file
alembic revision --autogenerate -m "description of changes"

# Review generated migration in alembic/versions/

# Apply migration
alembic upgrade head
```

### Running in Production

For production deployment, use a production-grade ASGI server:

```bash
uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 4
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user info
- `GET /api/auth/users` - List all users (for assignment)

### Bug Reports
- `POST /api/bugs` - Create bug report
- `GET /api/bugs` - List bug reports (with filters)
- `GET /api/bugs/{id}` - Get bug report details with audit trail
- `PUT /api/bugs/{id}` - Update bug report
- `DELETE /api/bugs/{id}` - Delete bug report

### Attachments
- `POST /api/attachments/upload/{bug_id}` - Upload file to bug report
- `GET /api/attachments/download/{attachment_id}` - Download file
- `GET /api/attachments/bug/{bug_id}` - List bug attachments
- `DELETE /api/attachments/{attachment_id}` - Delete attachment

### Dashboard
- `GET /api/dashboard/stats` - Get aggregate statistics

### Export
- `GET /api/export/csv` - Export bug reports to CSV

## 🎯 User Modes

### Tester Mode
- Create new bug reports with file attachments
  - Upload multiple files via drag-and-drop or file picker
  - Preview images before submitting
  - Supported: Images, PDF, DOC, TXT, ZIP, MP4 (max 10MB each)
- Edit own bug reports
- Delete own bug reports
- View all bugs in the system
- Filter bugs by reporter name (shows own bugs)

### Developer Mode
- View bugs assigned to them
- Update bug status (Open → In Progress → Resolved)
- View audit trail of all status changes
- Filter bugs by assigned developer
- Download attachments from bug reports
  - View image thumbnails
  - Download all file types
- Cannot create or delete bug reports

## 📸 Key Features

### Authentication System
- Secure user registration and login
- Session-based authentication with httponly cookies
- Password hashing with bcrypt
- Automatic session expiration after 7 days

### File Attachments
- Upload images, documents, PDFs, videos
- Drag and drop support
- File preview (images show thumbnails)
- Maximum 10MB per file
- Download attachments from detail view

### Bug Management
- Create, read, update, delete operations
- Rich filtering by severity, status, reporter, assignee
- Full-text search in title and description
- Sort by any column (ascending/descending)

### Audit Trail
- Automatic tracking of all status changes
- Shows previous status → new status
- Timestamp for each change
- Visible in bug detail view

### User Interface
- Clean, minimal Apple-inspired design
- Glassmorphism cards with frosted glass effect
- Smooth animations and hover effects
- Dark and light theme support
- Responsive layout for all screen sizes
- Real-time validation on forms

## 🚀 Quick Start

```bash
# Clone the repository
git clone <repository-url>
cd bugReport

# Create virtual environment
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Setup database (edit .env first)
cp .env.example .env
alembic upgrade head

# Run the application
uvicorn app.main:app --reload

# Visit http://localhost:8000
```

## 📚 Documentation

- [File Attachment Setup](README_ATTACHMENT.md) - Quick setup for file attachments (NEW)
- [Attachment Feature Guide](SETUP_FILE_ATTACHMENT.md) - Detailed attachment feature documentation
- [Authentication Guide](AUTHENTICATION_GUIDE.md) - Complete authentication system documentation
- [Database Setup Guide](DATABASE_SETUP.md) - Database configuration and troubleshooting
- [Quick Start Guide](QUICK_START.md) - Fast setup instructions
- [API Documentation](http://localhost:8000/docs) - Interactive API docs (when running)

## License

Proprietary - Bug Report Management Tool
