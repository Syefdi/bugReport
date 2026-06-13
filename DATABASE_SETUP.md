# Database Setup Guide

## Database Preparation

### 1. Ensure PostgreSQL is installed and running

```bash
# Check PostgreSQL status
sudo systemctl status postgresql

# If not running, start PostgreSQL
sudo systemctl start postgresql
```

### 2. Create new database

```bash
# Connect to PostgreSQL as postgres user
sudo -u postgres psql

# Inside psql, run:
CREATE DATABASE bug_report_db;

# Create new user (optional)
CREATE USER your_username WITH PASSWORD 'your_password';

# Grant access to database
GRANT ALL PRIVILEGES ON DATABASE bug_report_db TO your_username;

# Exit psql
\q
```

### 3. Configure .env file

Ensure your `.env` file has the correct database configuration:

```env
DATABASE_URL=postgresql://your_username:your_password@localhost:5432/bug_report_db
```

## Running Database Migrations

### 1. Activate virtual environment

```bash
source venv/bin/activate
```

### 2. Install dependencies (if not already installed)

```bash
pip install -r requirements.txt
```

### 3. Check migration status

```bash
alembic current
```

### 4. Run migrations to latest version

```bash
alembic upgrade head
```

### 5. Verify tables are created

```bash
# Connect to psql
psql -U your_username -d bug_report_db

# List all tables
\dt

# View users table structure
\d users

# View sessions table structure
\d sessions

# Exit
\q
```

## Troubleshooting

### Problem: Migration not running / tables not created

**Solution:**

```bash
# Reset database (CAREFUL: will delete all data!)
alembic downgrade base

# Run migrations again
alembic upgrade head
```

### Problem: Error "relation already exists"

**Solution:**

```bash
# Drop tables manually if there's a conflict
psql -U your_username -d bug_report_db

DROP TABLE IF EXISTS sessions CASCADE;
DROP TABLE IF EXISTS users CASCADE;
DROP TABLE IF EXISTS alembic_version;

\q

# Run migrations again
alembic upgrade head
```

### Problem: Register/Login not working

**Checklist:**

1. ✅ Is database running?
2. ✅ Are migrations applied?
3. ✅ Do `users` and `sessions` tables exist?
4. ✅ Is `.env` file correct?
5. ✅ Is backend server running?

```bash
# Check if backend is running
curl http://localhost:8000/docs

# Or check logs during registration
# Open terminal and run backend with logs:
uvicorn app.main:app --reload --log-level debug
```

### Problem: User registered but not saved

**Debug:**

```bash
# Check if data entered database
psql -U your_username -d bug_report_db

SELECT * FROM users;

# If empty, try registering again and check backend logs
```

## Testing Register & Login

### 1. Manual Testing via Browser

1. Buka `http://localhost:8000/static/login.html`
2. Klik tab "Register"
3. Isi username dan password
4. Klik "Register"
5. Seharusnya redirect ke mode selection

### 2. Testing via API (curl)

```bash
# Test register
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username": "testuser", "password": "test123"}'

# Expected response:
# {"user": {"id": 1, "username": "testuser", "created_at": "..."}, "message": "Registration successful"}

# Test login
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "testuser", "password": "test123"}'

# Expected response:
# {"user": {"id": 1, "username": "testuser", "created_at": "..."}, "message": "Login successful"}
```

### 3. Verify in Database

```bash
psql -U your_username -d bug_report_db

# Check registered users
SELECT id, username, created_at FROM users;

# Check active sessions
SELECT id, user_id, created_at, expires_at FROM sessions;
```

## Running the Application

```bash
# 1. Activate virtual environment
source venv/bin/activate

# 2. Start backend server
uvicorn app.main:app --reload

# 3. Open browser
# http://localhost:8000/static/login.html
```

## Common Commands

```bash
# Check current migration version
alembic current

# View migration history
alembic history

# Upgrade to specific version
alembic upgrade <revision_id>

# Downgrade to previous version
alembic downgrade -1

# Rollback all migrations
alembic downgrade base

# View SQL that will be executed (dry run)
alembic upgrade head --sql
```
