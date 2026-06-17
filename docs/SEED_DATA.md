# Seed Data Documentation

## Overview

The seed data script populates the database with realistic demo data for screenshots, testing, and demonstrations.

## What's Included

### Users (7 total)

**Testers (3)** - Can create, edit, and delete bug reports:
- `sarah_tester` / `demo123`
- `mike_qa` / `demo123`
- `lisa_test` / `demo123`

**Developers (4)** - Can view bugs and update status:
- `john_dev` / `demo123`
- `alice_dev` / `demo123`
- `bob_backend` / `demo123`
- `emma_frontend` / `demo123`

### Bug Reports (15 total)

**Severity Distribution:**
- Critical: 3 bugs
- High: 4 bugs
- Medium: 5 bugs
- Low: 3 bugs

**Status Distribution:**
- Open: 8 bugs
- In Progress: 5 bugs
- Resolved: 2 bugs

**Realistic Scenarios:**
- Mobile-specific issues
- Performance problems
- UI/UX bugs
- API errors
- File upload issues
- Search/filter bugs
- Memory leaks
- Database query optimization needs

### Audit Trail

Each bug has a complete audit trail showing:
- Initial creation (status: Open)
- Status changes (Open → In Progress → Resolved)
- Timestamps matching the bug creation dates

## Running the Seed Script

### Prerequisites

1. Database must be set up and migrated:
```bash
alembic upgrade head
```

2. Virtual environment activated:
```bash
source venv/bin/activate
```

### Execute Seed

```bash
python seed_data.py
```

### Expected Output

```
==================================================
Starting Database Seeding
==================================================

Creating users...
✓ Created 7 users
Creating bug reports...
✓ Created 15 bug reports
Creating audit trail...
✓ Created 27 audit trail entries

==================================================
Seeding Completed Successfully!
==================================================

Demo Users Created:

Testers (can create/edit/delete bugs):
  • sarah_tester / demo123
  • mike_qa / demo123
  • lisa_test / demo123

Developers (can view and update status):
  • john_dev / demo123
  • alice_dev / demo123
  • bob_backend / demo123
  • emma_frontend / demo123

Bug Reports: 15 bugs with various statuses
  • Critical: 3
  • High: 4
  • Medium: 5
  • Low: 3

Status Distribution:
  • Open: 8 bugs
  • In Progress: 5 bugs
  • Resolved: 2 bugs

✓ Ready for screenshots and demo!
```

## Resetting Data

If you need to clear and reseed:

```bash
python seed_data.py
```

The script will detect existing data and prompt:
```
⚠ Database already contains 7 users
Do you want to clear existing data and reseed? (yes/no):
```

Type `yes` to clear and reseed, or `no` to cancel.

## Data Characteristics

### Time Distribution

Bugs are created over the past 12 days to show realistic timeline:
- Recent bugs (1-3 days old): 5 bugs
- Medium age (4-7 days old): 6 bugs  
- Older bugs (8-12 days old): 4 bugs

### Assignment Distribution

Bugs are distributed across all developers to show balanced workload:
- john_dev: 4 bugs
- alice_dev: 3 bugs
- bob_backend: 4 bugs
- emma_frontend: 4 bugs

### Reporter Distribution

Bugs are reported by different testers to show team collaboration:
- sarah_tester: 5 bugs
- mike_qa: 5 bugs
- lisa_test: 5 bugs

## Use Cases

### For Screenshots

Perfect distribution of bugs for capturing:
1. **Dashboard**: Shows good variety in stats
2. **Bug List**: Multiple statuses, severities, and ages
3. **Filters**: Enough data to demonstrate filtering
4. **Bug Detail**: Complete audit trail visible
5. **User Workflow**: Multiple users for realistic demo

### For Testing

Good coverage of:
- Different bug severities
- Various status transitions
- Multiple assignees and reporters
- Audit trail verification
- Filter and search functionality
- Pagination (if you add more bugs)

### For Demos

Realistic scenarios that tell a story:
- Critical production issues
- In-progress work showing active development
- Resolved bugs showing completion
- Various technical issues developers face daily

## Customization

To modify the seed data, edit `seed_data.py`:

### Add More Users

```python
users_data = [
    {"username": "new_user", "password": "demo123", "role": "tester"},
    # ... more users
]
```

### Add More Bugs

```python
bugs_data = [
    {
        "title": "New bug title",
        "description": "Detailed description...",
        "severity": Severity.HIGH,
        "status": Status.OPEN,
        "reporter_name": "sarah_tester",
        "assigned_to": "john_dev",
        "days_ago": 3
    },
    # ... more bugs
]
```

### Change Password

All demo users use `demo123`. To change:

```python
{"username": "sarah_tester", "password": "newpassword", "role": "tester"}
```

## Safety Notes

⚠️ **Important:**
- This script will DELETE all existing data if you confirm
- Always backup production data before running
- Intended for development and demo environments only
- Do NOT run on production database

## Troubleshooting

### Error: "relation does not exist"

Run migrations first:
```bash
alembic upgrade head
```

### Error: "database connection failed"

Check `.env` file has correct `DATABASE_URL`:
```
DATABASE_URL=postgresql://user:password@localhost:5432/bug_report_db
```

### Error: "bcrypt not installed"

Install dependencies:
```bash
pip install -r requirements.txt
```

## After Seeding

1. **Start server:**
```bash
uvicorn app.main:app --reload
```

2. **Login with any demo user:**
- Testers: Can create/edit bugs
- Developers: Can update status

3. **Ready for:**
- Taking screenshots
- Recording demo videos
- Testing features
- Showing to stakeholders

---

**Last Updated:** 2026-06-13  
**Script Location:** `seed_data.py`
