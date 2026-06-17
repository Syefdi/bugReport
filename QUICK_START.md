# Quick Start Guide

## Setup Database (One-Time Setup)

```bash
# 1. Connect to PostgreSQL
sudo -u postgres psql

# 2. Create database
CREATE DATABASE bug_report_db;
\q

# 3. Update .env file
# Ensure DATABASE_URL is correct

# 4. Run migrations
source venv/bin/activate
alembic upgrade head

# 5. Verify tables are created
psql -U your_username -d bug_report_db -c "\dt"
```

## Running the Application

```bash
# 1. Activate virtual environment
source venv/bin/activate

# 2. (Optional) Populate with demo data for screenshots
python seed_data.py

# 3. Start backend server
uvicorn app.main:app --reload

# 4. Open browser
# http://localhost:8000
```

## Demo Users (after running seed_data.py)

### Testers
- sarah_tester / demo123
- mike_qa / demo123  
- lisa_test / demo123

### Developers
- john_dev / demo123
- alice_dev / demo123
- bob_backend / demo123
- emma_frontend / demo123

See `docs/SEED_DATA.md` for more details.

## Testing Authentication

### Via Browser
1. Open `http://localhost:8000`
2. Will redirect to login page
3. Click "Register" tab
4. Fill in username and password
5. Click "Register"
6. Will redirect to mode selection
7. Choose mode (Tester or Developer)
8. Click "Continue"
9. Enter dashboard

### Via Script
```bash
python test_auth.py
```

## Troubleshooting

### Error: "relation does not exist"
```bash
# Run migrations
alembic upgrade head
```

### Error: "connection refused"
```bash
# Ensure PostgreSQL is running
sudo systemctl start postgresql

# Ensure backend server is running
uvicorn app.main:app --reload
```

### Register not saving data
```bash
# Check if user is saved
psql -U your_username -d bug_report_db
SELECT * FROM users;

# If empty, check backend logs
# Run with debug:
uvicorn app.main:app --reload --log-level debug
```

### Theme selection
- Click on "Light" or "Dark" card to change theme
- Theme preference is saved in localStorage
- Theme persists across browser sessions

## File Structure

```
bugReport/
├── app/
│   ├── api/routers/
│   │   └── auth.py          # Auth endpoints
│   ├── models/
│   │   ├── user.py          # User model
│   │   └── session.py       # Session model
│   ├── services/
│   │   └── auth_service.py  # Auth business logic
│   └── main.py              # FastAPI app
├── static/
│   ├── login.html           # Login and registration page
│   └── js/
│       ├── login.js         # Login and registration logic
│       └── theme.js         # Theme management
├── alembic/
│   └── versions/
│       └── *.py             # Database migration files
├── DATABASE_SETUP.md        # Database setup guide
├── AUTHENTICATION_GUIDE.md  # Authentication documentation
├── test_auth.py             # Authentication testing script
└── QUICK_START.md           # Quick start guide (this file)
```

## Common Commands

```bash
# Start server
uvicorn app.main:app --reload

# Run migrations
alembic upgrade head

# Check migration status
alembic current

# Test authentication
python test_auth.py

# Check database
psql -U your_username -d bug_report_db
\dt                          # List tables
SELECT * FROM users;         # View users
SELECT * FROM sessions;      # View sessions
```

## API Endpoints

- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user
- `GET /docs` - API documentation (Swagger UI)

## Support

If you still have issues:
1. Read `DATABASE_SETUP.md` for detailed troubleshooting
2. Run `python test_auth.py` to test API
3. Check browser console (F12) for JavaScript errors
4. Check backend logs for server errors
