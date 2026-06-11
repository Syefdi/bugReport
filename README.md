# Bug Report Management Tool

A modern web-based CRUD application for managing software bug reports with comprehensive filtering, search, audit trail capabilities, and a beautiful glassmorphism UI with dark/light theme support.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Python](https://img.shields.io/badge/python-3.8+-blue.svg)
![FastAPI](https://img.shields.io/badge/FastAPI-0.104+-green.svg)
![License](https://img.shields.io/badge/license-Proprietary-red.svg)

## ✨ Features

- **Modern UI**: Glassmorphism design with smooth animations and hover effects
- **Dark/Light Theme**: Seamless theme switching with live preview
- **Dual Mode System**: Tester and Developer modes with role-specific views
- **Real-time Filtering**: Search and filter bugs by severity, status, and more
- **Audit Trail**: Complete history of status changes
- **CSV Export**: Export bug reports for analysis
- **Responsive Design**: Works beautifully on desktop and mobile

## Technology Stack

- **Backend**: Python with FastAPI
- **Database**: PostgreSQL (local installation on WSL)
- **ORM**: SQLAlchemy
- **Migrations**: Alembic
- **Frontend**: HTML, CSS (with Glassmorphism), Vanilla JavaScript
- **UI/UX**: Apple-inspired minimal design with dark/light theme support

## Project Structure

```
bugReport/
├── app/
│   ├── api/
│   │   └── routers/         # API endpoint routers
│   ├── models/              # SQLAlchemy ORM models
│   ├── schemas/             # Pydantic validation schemas
│   ├── services/            # Business logic layer
│   ├── repositories/        # Data access layer
│   ├── database.py          # Database connection and session management
│   └── main.py             # FastAPI application entry point
├── static/
│   ├── css/
│   │   └── style.css       # Glassmorphism design with theme support
│   ├── js/
│   │   ├── theme.js        # Theme management module
│   │   ├── session.js      # Session and user preferences
│   │   ├── landing.js      # Landing page with theme selection
│   │   └── ...             # Other frontend modules
│   └── *.html              # HTML pages
├── alembic/
│   ├── versions/            # Database migration files
│   └── env.py              # Alembic environment configuration
├── requirements.txt         # Python dependencies
├── alembic.ini             # Alembic configuration
├── .env.example            # Environment variables template
├── UI_REDESIGN_SUMMARY.md  # UI redesign documentation
└── TESTING_CHECKLIST.md    # Testing guidelines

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
- **Three-Step Onboarding**: Name → Mode → Theme selection
- **Visual Theme Preview**: See mini previews of light and dark themes
- **Smart Submit**: Button disabled until all fields are complete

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
# Initialize Alembic (if needed)
alembic revision --autogenerate -m "Initial migration"

# Apply migrations
alembic upgrade head
```

### 5. Run Application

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

### Bug Reports
- `POST /api/bugs` - Create bug report
- `GET /api/bugs` - List bug reports (with filters)
- `GET /api/bugs/{id}` - Get bug report details
- `PUT /api/bugs/{id}` - Update bug report
- `DELETE /api/bugs/{id}` - Delete bug report

### Dashboard
- `GET /api/dashboard/stats` - Get aggregate statistics

### Export
- `GET /api/export/csv` - Export bug reports to CSV

## 🎯 User Modes

### Tester Mode
- Create new bug reports
- Edit own bug reports
- Delete own bug reports
- View all bugs

### Developer Mode
- View bugs assigned to them
- Update bug status
- View audit trail of changes

## 📸 Screenshots

The application features:
- Clean, minimal Apple-inspired design
- Glassmorphism cards with frosted glass effect
- Smooth animations and hover effects
- Dark and light theme support
- Responsive layout for all screen sizes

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

- [UI Redesign Summary](UI_REDESIGN_SUMMARY.md) - Complete UI features documentation
- [Testing Checklist](TESTING_CHECKLIST.md) - Comprehensive testing guide
- [API Documentation](http://localhost:8000/docs) - Interactive API docs (when running)

## License

Proprietary - Bug Report Management Tool
