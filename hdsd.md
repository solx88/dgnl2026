# Hướng dẫn sử dụng — DGNL 2026

## Yêu cầu

| Công cụ | Phiên bản |
|---------|-----------|
| Python | 3.12+ |
| Node.js | 18+ |
| Oracle DB | 19c+ (kết nối sẵn) |
| SQLcl hoặc SQL*Plus | để chạy migration |

---

## Backend (FastAPI)

### 1. Cài đặt môi trường

```bash
cd server

# Tạo virtual environment (nếu chưa có)
python -m venv venv

# Kích hoạt venv
# Windows
venv\Scripts\activate
# macOS / Linux
source venv/bin/activate

# Cài dependencies
pip install -r requirements.txt
```

### 2. Cấu hình .env

File `.env` đã có sẵn tại `server/.env`. Kiểm tra và cập nhật thông tin kết nối Oracle:

```env
DATABASE_URL=oracle+oracledb://USERNAME:PASSWORD@HOST:1521/?service_name=SERVICE_NAME
SECRET_KEY=change-me-in-production
DEBUG=true
```

> Thông tin hiện tại: host `14.225.32.251`, service `pdb1`, user `DHSX_HTH`

### 3. Chạy migration (lần đầu)

```bash
# Tạo tables
sqlcl DHSX_HTH/password@14.225.32.251:1521/pdb1 @migrations/001_create_tables.sql

# Tạo dữ liệu mẫu (admin + user)
sqlcl DHSX_HTH/password@14.225.32.251:1521/pdb1 @migrations/002_seed_data.sql
```

> Nếu không có SQLcl, dùng SQL\*Plus:
> ```bash
> sqlplus DHSX_HTH/password@14.225.32.251:1521/pdb1 @migrations/001_create_tables.sql
> ```

### 4. Khởi động server

```bash
# Từ thư mục server/, với venv đã kích hoạt
uvicorn app.main:app --reload --port 8000
```

Server chạy tại: **http://localhost:8000**

| URL | Mô tả |
|-----|-------|
| http://localhost:8000/health | Kiểm tra server |
| http://localhost:8000/docs | Swagger UI |
| http://localhost:8000/redoc | ReDoc |

---

## Frontend (React + Vite)

### 1. Cài đặt

```bash
cd app
npm install
```

### 2. Cấu hình .env.local

File `.env.local` đã có sẵn tại `app/.env.local`:

```env
VITE_API_URL=http://localhost:8000
```

### 3. Khởi động

```bash
npm run dev
```

Frontend chạy tại: **http://localhost:5173**

---

## Chạy cả 2 cùng lúc

Mở 2 terminal:

```bash
# Terminal 1 — Backend
cd server && source ./venv/Scripts/activate && uvicorn app.main:app --reload --port 8000

# Terminal 2 — Frontend
cd app && npm run dev
```

---

## Tài khoản mẫu

| Username | Password | Role |
|----------|----------|------|
| `admin@dgnl.vn` | `Admin@2026` | admin |
| `user@dgnl.vn` | `User@2026` | student |

---

## API chính

### Auth

```
POST /api/auth/login
Body: { "username": "...", "password": "..." }
Response: { "access_token": "...", "token_type": "bearer" }

POST /api/auth/register
Body: { "username": "...", "password": "...", "full_name": "..." }
Response: { "access_token": "...", "token_type": "bearer" }

GET /api/auth/me
Header: Authorization: Bearer <token>
Response: { "id": "...", "username": "...", "full_name": "...", "role_code": "..." }
```

### Users

```
GET  /api/users/{id}           — thông tin user (cần token)
GET  /api/users/{id}/profile   — thông tin profile (cần token)
PATCH /api/users/{id}/profile  — cập nhật profile (cần token)
```

---

## Xử lý lỗi thường gặp

| Lỗi | Nguyên nhân | Cách sửa |
|-----|-------------|----------|
| `ModuleNotFoundError` | Chưa cài dependencies | Chạy `pip install -r requirements.txt` |
| `ORA-12541` | Không kết nối được Oracle | Kiểm tra host/port/service_name trong `.env` |
| `ORA-01017` | Sai username/password Oracle | Kiểm tra credentials trong `DATABASE_URL` |
| `401 Unauthorized` | Token hết hạn hoặc sai | Đăng nhập lại |
| `CORS error` | Frontend gọi sai URL | Kiểm tra `VITE_API_URL` trong `app/.env.local` |
