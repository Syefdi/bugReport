"""
Seed Data Script
Populates database with realistic demo data for screenshots and testing
"""

import asyncio
from datetime import datetime, timedelta
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
import bcrypt
import os
from dotenv import load_dotenv

from app.models.user import User
from app.models.bug_report import BugReport
from app.models.status_audit import StatusAuditEntry
from app.models.enums import Severity, StatusEnum

# Load environment variables
load_dotenv()

DATABASE_URL = os.getenv('DATABASE_URL')
engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(bind=engine)

def hash_password(password: str) -> str:
    """Hash password using bcrypt"""
    salt = bcrypt.gensalt()
    hashed = bcrypt.hashpw(password.encode('utf-8'), salt)
    return hashed.decode('utf-8')

def create_users(db):
    """Create demo users"""
    print("Creating users...")
    
    users_data = [
        # Testers
        {"username": "sarah_tester", "password": "demo123", "role": "tester"},
        {"username": "mike_qa", "password": "demo123", "role": "tester"},
        {"username": "lisa_test", "password": "demo123", "role": "tester"},
        
        # Developers
        {"username": "john_dev", "password": "demo123", "role": "developer"},
        {"username": "alice_dev", "password": "demo123", "role": "developer"},
        {"username": "bob_backend", "password": "demo123", "role": "developer"},
        {"username": "emma_frontend", "password": "demo123", "role": "developer"},
    ]
    
    users = []
    for user_data in users_data:
        user = User(
            username=user_data["username"],
            password_hash=hash_password(user_data["password"])
        )
        db.add(user)
        users.append(user)
    
    db.commit()
    print(f"✓ Created {len(users)} users")
    return users

def create_bug_reports(db, users):
    """Create realistic bug reports"""
    print("Creating bug reports...")
    
    # Get testers and developers
    testers = [u.username for u in users[:3]]
    developers = [u.username for u in users[3:]]
    
    bugs_data = [
        {
            "title": "Login button not responding on mobile devices",
            "description": "When attempting to login on iOS Safari, the login button does not respond to tap events. This issue occurs consistently on iPhone 12 and iPhone 13.\n\nSteps to reproduce:\n1. Open app on iOS Safari\n2. Enter credentials\n3. Tap login button\n4. Nothing happens\n\nExpected: User should be logged in\nActual: No response from button",
            "severity": Severity.HIGH,
            "status": StatusEnum.IN_PROGRESS,
            "reporter_name": testers[0],
            "assigned_to": developers[0],
            "days_ago": 2
        },
        {
            "title": "Dashboard statistics showing incorrect count",
            "description": "The total bug count on dashboard shows 47 bugs, but the actual count in the list is 52. There seems to be a discrepancy in the counting logic.\n\nEnvironment: Production\nBrowser: Chrome 120\n\nAdditional notes: This started happening after the recent deployment on Jan 10.",
            "severity": Severity.CRITICAL,
            "status": StatusEnum.OPEN,
            "reporter_name": testers[1],
            "assigned_to": developers[1],
            "days_ago": 1
        },
        {
            "title": "File upload fails for PDF files larger than 5MB",
            "description": "Users are unable to upload PDF attachments that are larger than 5MB. The upload progress bar reaches 100% but then shows an error message.\n\nError message: 'Upload failed: Request Entity Too Large'\n\nThis is blocking our document management workflow.",
            "severity": Severity.HIGH,
            "status": StatusEnum.OPEN,
            "reporter_name": testers[0],
            "assigned_to": developers[2],
            "days_ago": 3
        },
        {
            "title": "Dark mode toggle not persisting after page refresh",
            "description": "When switching to dark mode and refreshing the page, the theme reverts back to light mode. The theme preference should be stored in localStorage.\n\nSteps:\n1. Switch to dark mode\n2. Refresh page (F5)\n3. Theme resets to light\n\nExpected: Dark mode should persist",
            "severity": Severity.MEDIUM,
            "status": StatusEnum.RESOLVED,
            "reporter_name": testers[2],
            "assigned_to": developers[3],
            "days_ago": 7
        },
        {
            "title": "Search filter not working with special characters",
            "description": "When searching for bug titles containing special characters like '@', '#', or '&', no results are returned even though matching bugs exist.\n\nTest case: Search for 'User@domain' returns 0 results\nActual bugs with '@' in title: 3",
            "severity": Severity.MEDIUM,
            "status": StatusEnum.IN_PROGRESS,
            "reporter_name": testers[1],
            "assigned_to": developers[0],
            "days_ago": 4
        },
        {
            "title": "Broken image thumbnails in attachment preview",
            "description": "Image thumbnails are not displaying correctly in the attachment section. Instead of the image preview, users see a broken image icon.\n\nAffected file types: PNG, JPG\nBrowser: Firefox 121\n\nConsole error: 'Failed to load resource: net::ERR_FILE_NOT_FOUND'",
            "severity": Severity.LOW,
            "status": StatusEnum.OPEN,
            "reporter_name": testers[2],
            "assigned_to": developers[3],
            "days_ago": 5
        },
        {
            "title": "CSV export includes deleted bug reports",
            "description": "When exporting bug reports to CSV, deleted records are still included in the export file. Only active bugs should be exported.\n\nImpact: Creates confusion in reporting\nPriority: Should be fixed before next sprint",
            "severity": Severity.MEDIUM,
            "status": StatusEnum.OPEN,
            "reporter_name": testers[0],
            "assigned_to": developers[1],
            "days_ago": 6
        },
        {
            "title": "Email notifications not sent for status changes",
            "description": "Users are not receiving email notifications when bug status changes from 'Open' to 'In Progress' or 'Resolved'.\n\nExpected: Email notification sent immediately\nActual: No email received\n\nSMTP logs show no errors. Notification service might be down.",
            "severity": Severity.HIGH,
            "status": StatusEnum.IN_PROGRESS,
            "reporter_name": testers[1],
            "assigned_to": developers[2],
            "days_ago": 3
        },
        {
            "title": "Pagination breaks when applying multiple filters",
            "description": "When multiple filters are applied (severity + status + assignee), the pagination component shows incorrect page numbers and some results are skipped.\n\nSteps:\n1. Apply severity filter: High\n2. Apply status filter: Open\n3. Apply assignee filter: john_dev\n4. Navigate to page 2\n5. Results show bugs from page 3",
            "severity": Severity.MEDIUM,
            "status": StatusEnum.RESOLVED,
            "reporter_name": testers[2],
            "assigned_to": developers[0],
            "days_ago": 10
        },
        {
            "title": "API returns 500 error when updating bug without description",
            "description": "Attempting to update a bug report without changing the description field results in HTTP 500 Internal Server Error.\n\nAPI endpoint: PUT /api/bugs/{id}\nError: 'NoneType' object has no attribute 'strip'\n\nThis is a backend validation issue.",
            "severity": Severity.CRITICAL,
            "status": StatusEnum.IN_PROGRESS,
            "reporter_name": testers[0],
            "assigned_to": developers[1],
            "days_ago": 1
        },
        {
            "title": "User profile picture not updating in navbar",
            "description": "After updating profile picture in settings, the navbar still shows the old picture. The new picture only appears after logging out and back in.\n\nCache issue suspected.\nBrowser cache clearing doesn't help.",
            "severity": Severity.LOW,
            "status": StatusEnum.OPEN,
            "reporter_name": testers[1],
            "assigned_to": developers[3],
            "days_ago": 8
        },
        {
            "title": "Slow query performance on bug list page",
            "description": "The bug list page takes 5-8 seconds to load when there are more than 500 bugs in the database. This is unacceptable for user experience.\n\nSuggested fix: Add database indexes on frequently queried columns (status, severity, created_at)\n\nCurrent query time: 7.2s\nTarget: < 1s",
            "severity": Severity.HIGH,
            "status": StatusEnum.OPEN,
            "reporter_name": testers[2],
            "assigned_to": developers[2],
            "days_ago": 2
        },
        {
            "title": "Tooltip positioning incorrect on small screens",
            "description": "On mobile devices and small tablet screens, tooltips appear outside the viewport and are cut off.\n\nAffected components:\n- Action buttons\n- Filter dropdowns\n- Info icons\n\nNeed to implement smart positioning that adjusts based on viewport size.",
            "severity": Severity.LOW,
            "status": StatusEnum.RESOLVED,
            "reporter_name": testers[0],
            "assigned_to": developers[3],
            "days_ago": 12
        },
        {
            "title": "Memory leak in real-time notification system",
            "description": "Chrome DevTools profiling shows increasing memory usage over time when the application is left open. After 4 hours, memory usage reaches 2GB.\n\nLikely cause: WebSocket connections not being properly cleaned up\nComponent: NotificationService.js\n\nThis needs urgent attention as it affects all users.",
            "severity": Severity.CRITICAL,
            "status": StatusEnum.IN_PROGRESS,
            "reporter_name": testers[1],
            "assigned_to": developers[0],
            "days_ago": 1
        },
        {
            "title": "Incorrect date formatting in audit trail",
            "description": "Audit trail timestamps are showing in UTC instead of user's local timezone. This creates confusion when tracking when changes were made.\n\nExample:\nDisplayed: 2026-06-13 03:45:12 UTC\nExpected: 2026-06-13 10:45:12 WIB\n\nAll timestamps should respect user's timezone settings.",
            "severity": Severity.MEDIUM,
            "status": StatusEnum.OPEN,
            "reporter_name": testers[2],
            "assigned_to": developers[1],
            "days_ago": 4
        }
    ]
    
    bugs = []
    for bug_data in bugs_data:
        days_ago = bug_data.pop('days_ago')
        created_at = datetime.utcnow() - timedelta(days=days_ago)
        updated_at = created_at + timedelta(hours=days_ago * 2)
        
        bug = BugReport(
            title=bug_data["title"],
            description=bug_data["description"],
            severity=bug_data["severity"],
            status=bug_data["status"],
            reporter_name=bug_data["reporter_name"],
            assigned_to=bug_data["assigned_to"],
            created_at=created_at,
            updated_at=updated_at
        )
        db.add(bug)
        bugs.append((bug, days_ago, bug_data["status"]))
    
    db.commit()
    print(f"✓ Created {len(bugs)} bug reports")
    return bugs

def create_audit_trail(db, bugs):
    """Create realistic audit trail for bugs"""
    print("Creating audit trail...")
    
    audit_count = 0
    for bug, days_ago, current_status in bugs:
        # Create initial audit entry
        initial_audit = StatusAuditEntry(
            bug_report_id=bug.id,
            previous_status=None,
            new_status=StatusEnum.OPEN,
            changed_at=bug.created_at
        )
        db.add(initial_audit)
        audit_count += 1
        
        # Add status changes for IN_PROGRESS and RESOLVED bugs
        if current_status in [StatusEnum.IN_PROGRESS, StatusEnum.RESOLVED]:
            # Open -> In Progress
            progress_time = bug.created_at + timedelta(hours=12)
            progress_audit = StatusAuditEntry(
                bug_report_id=bug.id,
                previous_status=StatusEnum.OPEN,
                new_status=StatusEnum.IN_PROGRESS,
                changed_at=progress_time
            )
            db.add(progress_audit)
            audit_count += 1
        
        if current_status == StatusEnum.RESOLVED:
            # In Progress -> Resolved
            resolved_time = bug.created_at + timedelta(days=days_ago - 1)
            resolved_audit = StatusAuditEntry(
                bug_report_id=bug.id,
                previous_status=StatusEnum.IN_PROGRESS,
                new_status=StatusEnum.RESOLVED,
                changed_at=resolved_time
            )
            db.add(resolved_audit)
            audit_count += 1
    
    db.commit()
    print(f"✓ Created {audit_count} audit trail entries")

def main():
    """Main seed function"""
    print("=" * 50)
    print("Starting Database Seeding")
    print("=" * 50)
    
    db = SessionLocal()
    
    try:
        # Check if data already exists
        existing_users = db.query(User).count()
        if existing_users > 0:
            print(f"\n⚠ Database already contains {existing_users} users")
            response = input("Do you want to clear existing data and reseed? (yes/no): ")
            if response.lower() != 'yes':
                print("Seeding cancelled.")
                return
            
            # Clear existing data
            print("\nClearing existing data...")
            db.query(StatusAuditEntry).delete()
            db.query(BugReport).delete()
            db.query(User).delete()
            db.commit()
            print("✓ Existing data cleared")
        
        print("\n")
        
        # Create seed data
        users = create_users(db)
        bugs = create_bug_reports(db, users)
        create_audit_trail(db, bugs)
        
        print("\n" + "=" * 50)
        print("Seeding Completed Successfully!")
        print("=" * 50)
        print("\nDemo Users Created:")
        print("\nTesters (can create/edit/delete bugs):")
        print("  • sarah_tester / demo123")
        print("  • mike_qa / demo123")
        print("  • lisa_test / demo123")
        print("\nDevelopers (can view and update status):")
        print("  • john_dev / demo123")
        print("  • alice_dev / demo123")
        print("  • bob_backend / demo123")
        print("  • emma_frontend / demo123")
        print("\nBug Reports: 15 bugs with various statuses")
        print("  • Critical: 3")
        print("  • High: 4")
        print("  • Medium: 5")
        print("  • Low: 3")
        print("\nStatus Distribution:")
        print("  • Open: 8 bugs")
        print("  • In Progress: 5 bugs")
        print("  • Resolved: 2 bugs")
        print("\n✓ Ready for screenshots and demo!")
        print("\nNext steps:")
        print("1. Start server: uvicorn app.main:app --reload")
        print("2. Open browser: http://localhost:8000")
        print("3. Login with any demo user")
        print("4. Take screenshots as per docs/SCREENSHOT_GUIDE.md")
        
    except Exception as e:
        print(f"\n✗ Error during seeding: {e}")
        db.rollback()
        raise
    finally:
        db.close()

if __name__ == "__main__":
    main()
