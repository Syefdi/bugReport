# Database Setup Guide

## Persiapan Database

### 1. Pastikan PostgreSQL sudah terinstall dan running

```bash
# Cek status PostgreSQL
sudo systemctl status postgresql

# Jika belum running, start PostgreSQL
sudo systemctl start postgresql
```

### 2. Buat database baru

```bash
# Masuk ke PostgreSQL sebagai user postgres
sudo -u postgres psql

# Di dalam psql, jalankan:
CREATE DATABASE bug_report_db;

# Buat user baru (opsional)
CREATE USER your_username WITH PASSWORD 'your_password';

# Berikan akses ke database
GRANT ALL PRIVILEGES ON DATABASE bug_report_db TO your_username;

# Keluar dari psql
\q
```

### 3. Konfigurasi file .env

Pastikan file `.env` Anda memiliki konfigurasi database yang benar:

```env
DATABASE_URL=postgresql://your_username:your_password@localhost:5432/bug_report_db
```

## Menjalankan Migrasi Database

### 1. Aktifkan virtual environment

```bash
source venv/bin/activate
```

### 2. Install dependencies (jika belum)

```bash
pip install -r requirements.txt
```

### 3. Cek status migrasi

```bash
alembic current
```

### 4. Jalankan migrasi ke versi terbaru

```bash
alembic upgrade head
```

### 5. Verifikasi tabel sudah dibuat

```bash
# Masuk ke psql
psql -U your_username -d bug_report_db

# List semua tabel
\dt

# Lihat struktur tabel users
\d users

# Lihat struktur tabel sessions
\d sessions

# Keluar
\q
```

## Troubleshooting

### Problem: Migration tidak jalan / tabel tidak terbuat

**Solusi:**

```bash
# Reset database (HATI-HATI: akan menghapus semua data!)
alembic downgrade base

# Jalankan ulang migrasi
alembic upgrade head
```

### Problem: Error "relation already exists"

**Solusi:**

```bash
# Hapus tabel manual jika ada konflik
psql -U your_username -d bug_report_db

DROP TABLE IF EXISTS sessions CASCADE;
DROP TABLE IF EXISTS users CASCADE;
DROP TABLE IF EXISTS alembic_version;

\q

# Jalankan ulang migrasi
alembic upgrade head
```

### Problem: Register/Login tidak berfungsi

**Checklist:**

1. ✅ Database sudah jalan?
2. ✅ Migrasi sudah dijalankan?
3. ✅ Tabel `users` dan `sessions` sudah ada?
4. ✅ File `.env` sudah benar?
5. ✅ Backend server sudah jalan?

```bash
# Cek apakah backend jalan
curl http://localhost:8000/docs

# Atau cek logs saat register
# Buka terminal dan jalankan backend dengan log:
uvicorn app.main:app --reload --log-level debug
```

### Problem: User terdaftar tapi tidak tersimpan

**Debug:**

```bash
# Cek apakah data masuk ke database
psql -U your_username -d bug_report_db

SELECT * FROM users;

# Jika kosong, coba register lagi dan cek error di logs backend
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

### 3. Verifikasi di Database

```bash
psql -U your_username -d bug_report_db

# Cek user terdaftar
SELECT id, username, created_at FROM users;

# Cek session aktif
SELECT id, user_id, created_at, expires_at FROM sessions;
```

## Menjalankan Aplikasi

```bash
# 1. Aktifkan virtual environment
source venv/bin/activate

# 2. Jalankan backend server
uvicorn app.main:app --reload

# 3. Buka browser
# http://localhost:8000/static/login.html
```

## Common Commands

```bash
# Cek versi migrasi saat ini
alembic current

# Lihat history migrasi
alembic history

# Upgrade ke versi tertentu
alembic upgrade <revision_id>

# Downgrade ke versi sebelumnya
alembic downgrade -1

# Rollback semua migrasi
alembic downgrade base

# Lihat SQL yang akan dijalankan (dry run)
alembic upgrade head --sql
```
