# Quick Start Guide

## Setup Database (Sekali Saja)

```bash
# 1. Masuk ke PostgreSQL
sudo -u postgres psql

# 2. Buat database
CREATE DATABASE bug_report_db;
\q

# 3. Update file .env
# Pastikan DATABASE_URL sudah benar

# 4. Jalankan migrasi
source venv/bin/activate
alembic upgrade head

# 5. Verifikasi tabel sudah dibuat
psql -U your_username -d bug_report_db -c "\dt"
```

## Menjalankan Aplikasi

```bash
# 1. Aktifkan virtual environment
source venv/bin/activate

# 2. Jalankan backend server
uvicorn app.main:app --reload

# 3. Buka browser
# http://localhost:8000
```

## Testing Authentication

### Via Browser
1. Buka `http://localhost:8000`
2. Akan redirect ke login page
3. Klik tab "Register"
4. Isi username dan password
5. Klik "Register"
6. Akan redirect ke mode selection
7. Pilih mode (Tester atau Developer)
8. Klik "Continue"
9. Masuk ke dashboard

### Via Script
```bash
python test_auth.py
```

## Troubleshooting Cepat

### Error: "relation does not exist"
```bash
# Jalankan migrasi
alembic upgrade head
```

### Error: "connection refused"
```bash
# Pastikan PostgreSQL running
sudo systemctl start postgresql

# Pastikan backend server running
uvicorn app.main:app --reload
```

### Register tidak menyimpan data
```bash
# Cek apakah user tersimpan
psql -U your_username -d bug_report_db
SELECT * FROM users;

# Jika kosong, cek logs backend
# Jalankan dengan debug:
uvicorn app.main:app --reload --log-level debug
```

### Theme switcher tidak berfungsi
- Sudah diperbaiki! Sekarang hanya ada theme cards di bawah form
- Klik pada card "Light" atau "Dark" untuk mengganti theme
- Theme akan tersimpan di localStorage

## What's Fixed

✅ **Theme Switcher:**
- Hapus button duplikat di pojok kanan atas
- Theme cards di bawah form sekarang berfungsi dengan baik
- Theme tersimpan dan persistent

✅ **Register:**
- Data tersimpan ke database
- Otomatis login setelah register
- Redirect ke mode selection

✅ **Login:**
- Session cookie di-set dengan benar
- Redirect ke mode selection
- Username tersimpan di localStorage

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
│   ├── login.html           # ✅ Fixed: theme switcher
│   └── js/
│       ├── login.js         # ✅ Fixed: register/login
│       └── theme.js         # ✅ Fixed: theme functions
├── alembic/
│   └── versions/
│       └── a1b2c3d4e5f6_*.py # User & Session tables
├── DATABASE_SETUP.md        # ✅ New: Setup guide
├── FIXES_APPLIED.md         # ✅ New: Documentation
├── test_auth.py             # ✅ New: Testing script
└── QUICK_START.md           # ✅ New: This file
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

Jika masih ada masalah:
1. Baca `DATABASE_SETUP.md` untuk troubleshooting detail
2. Jalankan `python test_auth.py` untuk test API
3. Cek browser console (F12) untuk JavaScript errors
4. Cek backend logs untuk server errors
