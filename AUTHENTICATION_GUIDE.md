# Authentication System Guide

## Overview

The Bug Report Management Tool now includes a complete username/password authentication system with session-based authentication, replacing the previous manual name entry system.

## Features

### Backend Authentication
- **User Registration**: Create new accounts with username and password
- **Secure Password Storage**: Passwords hashed with bcrypt (never stored in plain text)
- **Session Management**: 7-day session tokens stored in httponly cookies
- **Protected API Endpoints**: All bug report, dashboard, and export endpoints require authentication
- **Database Schema**: New `users` and `sessions` tables

### Frontend Authentication
- **Login/Register Page**: Single page with tab toggle between login and register forms
- **Mode Selection Modal**: Appears after login/register to choose Tester or Developer mode
- **Theme Selection**: Available on login page with live preview
- **Automatic Username**: Reporter name automatically filled from authenticated user
- **Logout Functionality**: Logout button in navbar on all pages
- **Session Persistence**: Automatic redirect to login if session expires

## Database Schema

### Users Table
```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Sessions Table
```sql
CREATE TABLE sessions (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    session_token VARCHAR(255) UNIQUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL
);
```

## API Endpoints

### Authentication Endpoints

#### POST /api/auth/register
Register a new user account.

**Request Body:**
```json
{
  "username": "john_doe",
  "password": "mypassword123"
}
```

**Response (201):**
```json
{
  "user": {
    "id": 1,
    "username": "john_doe",
    "created_at": "2024-01-10T10:00:00Z"
  },
  "message": "Registration successful"
}
```

**Validation:**
- Username: 3-50 characters, alphanumeric and underscore only
- Password: Minimum 6 characters
- Username must be unique

#### POST /api/auth/login
Authenticate user and create session.

**Request Body:**
```json
{
  "username": "john_doe",
  "password": "mypassword123"
}
```

**Response (200):**
```json
{
  "user": {
    "id": 1,
    "username": "john_doe",
    "created_at": "2024-01-10T10:00:00Z"
  },
  "message": "Login successful"
}
```

**Sets Cookie:**
- Name: `session_token`
- HttpOnly: true
- Max-Age: 604800 (7 days)
- SameSite: lax

#### POST /api/auth/logout
Logout user and invalidate session.

**Response (200):**
```json
{
  "message": "Logout successful"
}
```

**Clears session cookie and deletes session from database.**

#### GET /api/auth/me
Get current authenticated user information.

**Response (200):**
```json
{
  "id": 1,
  "username": "john_doe",
  "created_at": "2024-01-10T10:00:00Z"
}
```

**Response (401 if not authenticated):**
```json
{
  "detail": "Not authenticated"
}
```

## Frontend Flow

### 1. Login/Register Page (`/static/login.html`)
- **URL**: Accessible at `/` (redirects to `/static/login.html`)
- **Features**:
  - Tab toggle between Login and Register forms
  - Inline validation for all fields
  - Theme selection with live preview
  - Theme saved to localStorage
- **After Success**: Redirects to Mode Selection page

### 2. Mode Selection Modal (`/static/mode-selection.html`)
- **When Shown**: After successful login/register
- **Features**:
  - Choose between Tester and Developer modes
  - Visual card selection with descriptions
  - Mode saved to localStorage
- **After Selection**: Redirects to main app

### 3. Main Application
- **Authentication Check**: All pages check authentication on load
- **Navbar**: Displays logged-in username instead of manually entered name
- **Logout Button**: Small outlined button in navbar
- **Auto-Redirect**: Redirects to login if session expires

## Security Features

### Password Security
- **Hashing**: bcrypt with auto-generated salt
- **Storage**: Only hashed passwords stored in database
- **Minimum Length**: 6 characters required

### Session Security
- **HttpOnly Cookie**: Prevents JavaScript access to session token
- **SameSite**: Set to "lax" to prevent CSRF attacks
- **Expiration**: Sessions expire after 7 days
- **Cleanup**: Expired sessions can be cleaned up via service method

### API Protection
- All `/api/bugs/*`, `/api/dashboard/*`, and `/api/export/*` endpoints require valid session
- Returns 401 Unauthorized if session is missing or expired
- Session validated on every request

## Migration Instructions

### Running the Migration

```bash
# Apply the authentication migration
alembic upgrade head
```

This creates the `users` and `sessions` tables.

### For Existing Deployments

Since the app now requires authentication:

1. **Run the migration** to create auth tables
2. **Users must register** new accounts
3. **Bug reports** will use authenticated usernames for `reporter_name`
4. **Old data** with `reporter_name` remains intact and accessible

## Code Changes Summary

### Backend Changes

1. **New Models**:
   - `app/models/user.py` - User model
   - `app/models/session.py` - Session model

2. **New Services**:
   - `app/services/auth_service.py` - Authentication logic

3. **New Schemas**:
   - `app/schemas/auth.py` - Auth request/response schemas

4. **New Router**:
   - `app/api/routers/auth.py` - Auth endpoints

5. **New Dependencies**:
   - `app/dependencies.py` - `get_current_user` dependency for protected routes

6. **Updated Files**:
   - `app/main.py` - Added auth router, changed root redirect
   - `app/api/routers/bugs.py` - Added authentication dependency
   - `app/api/routers/dashboard.py` - Added authentication dependency
   - `app/api/routers/export.py` - Added authentication dependency
   - `app/services/bug_service.py` - Accept reporter_username parameter
   - `app/schemas/bug_report.py` - Removed reporter_name from create/update schemas
   - `requirements.txt` - Added bcrypt and python-jose

### Frontend Changes

1. **New Pages**:
   - `static/login.html` - Login/register page
   - `static/mode-selection.html` - Mode selection modal

2. **New Scripts**:
   - `static/js/login.js` - Login/register logic
   - `static/js/mode-selection.js` - Mode selection logic

3. **Updated Files**:
   - `static/js/session.js` - Now uses API-based authentication
   - `static/js/navbar.js` - Added logout functionality
   - `static/js/bugForm.js` - Removed reporter_name field, made async
   - `static/js/bugList.js` - Updated to use getUsername(), made async
   - `static/js/bugDetail.js` - Made session init async
   - `static/index.html` - Added logout button
   - `static/create.html` - Added logout button
   - `static/edit.html` - Added logout button
   - `static/detail.html` - Added logout button
   - `static/css/style.css` - Added btn-outlined style

4. **Removed Page**:
   - Landing page replaced by login page

## Testing

### Manual Testing Checklist

#### Registration
- [ ] Register with valid username and password
- [ ] Try registering with duplicate username (should fail)
- [ ] Try registering with short username (< 3 chars, should fail)
- [ ] Try registering with short password (< 6 chars, should fail)
- [ ] Try registering with invalid username characters (should fail)
- [ ] Verify password mismatch validation

#### Login
- [ ] Login with valid credentials
- [ ] Try login with invalid username (should fail)
- [ ] Try login with invalid password (should fail)
- [ ] Verify automatic redirect to mode selection after login

#### Mode Selection
- [ ] Select Tester mode and verify redirect to main app
- [ ] Select Developer mode and verify redirect to main app
- [ ] Verify mode is saved and persists on page reload

#### Session Management
- [ ] Verify session cookie is set after login
- [ ] Verify username appears in navbar
- [ ] Access main app pages and verify no redirect
- [ ] Clear session cookie and verify redirect to login
- [ ] Logout and verify redirect to login

#### Bug Report Operations
- [ ] Create bug report and verify reporter_name is set to logged-in username
- [ ] Edit bug report and verify reporter_name cannot be changed
- [ ] Verify Tester mode filters by logged-in username
- [ ] Verify Developer mode shows assigned bugs

#### Theme and UI
- [ ] Select theme on login page and verify it applies
- [ ] Switch theme and verify it persists
- [ ] Verify logout button appears on all pages
- [ ] Verify logout confirmation dialog works

## Troubleshooting

### "Not authenticated" error on API calls
- Check if session cookie is set in browser DevTools → Application → Cookies
- Verify session hasn't expired (check `expires_at` in database)
- Ensure credentials include: `credentials: 'include'` in fetch calls

### Login page redirects to itself
- Check browser console for errors
- Verify `/api/auth/me` endpoint is accessible
- Check if mode is set in localStorage

### Cannot create bug reports
- Verify you're logged in (check navbar shows username)
- Check browser console for 401 errors
- Verify session cookie exists

### Database migration fails
- Ensure PostgreSQL is running
- Check DATABASE_URL in `.env` file
- Verify no existing tables conflict with new schema

## Future Enhancements

Potential improvements for the authentication system:

1. **Password Reset**: Email-based password reset flow
2. **Remember Me**: Extended session duration option
3. **User Profiles**: Additional user information and preferences
4. **Role-Based Access**: Explicit roles instead of mode selection
5. **OAuth Integration**: Login with Google, GitHub, etc.
6. **Two-Factor Authentication**: Additional security layer
7. **Session Management UI**: View and revoke active sessions
8. **Account Deletion**: Allow users to delete their accounts

## API Testing with cURL

### Register
```bash
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"password123"}' \
  -c cookies.txt
```

### Login
```bash
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"password123"}' \
  -c cookies.txt
```

### Get Current User
```bash
curl -X GET http://localhost:8000/api/auth/me \
  -b cookies.txt
```

### Create Bug Report (Authenticated)
```bash
curl -X POST http://localhost:8000/api/bugs \
  -H "Content-Type: application/json" \
  -b cookies.txt \
  -d '{
    "title":"Test Bug",
    "description":"Bug description",
    "severity":"High",
    "status":"Open",
    "assigned_to":"developer1"
  }'
```

### Logout
```bash
curl -X POST http://localhost:8000/api/auth/logout \
  -b cookies.txt
```

## Support

For issues or questions about the authentication system, please refer to:
- API Documentation: http://localhost:8000/docs
- Main README: [README.md](README.md)
- Testing Guide: [TESTING_CHECKLIST.md](TESTING_CHECKLIST.md)
