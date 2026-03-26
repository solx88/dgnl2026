# CLAUDE.md — DGNL 2026

Hướng dẫn kiến trúc và quy ước cho toàn bộ project.

---

## Kiến trúc tổng quan

Project gồm 2 phần độc lập:

| Thư mục | Stack | Mô tả |
|---------|-------|-------|
| `app/`  | React + TypeScript + Vite | Frontend SPA |
| `server/` | Python + FastAPI | Backend REST API |

---

## Backend — Clean Architecture + Feature-based

### Nguyên tắc

- **Clean Architecture**: các layer bên trong không phụ thuộc vào layer bên ngoài.
- **Feature-based**: mỗi tính năng là một module khép kín trong `features/`.
- Dependency chỉ đi **từ ngoài vào trong**: `infrastructure → features → core`.

### Cấu trúc thư mục

```
server/
├── app/
│   ├── core/                        # Layer trong cùng — không import gì từ project
│   │   ├── entities/                # Domain entities (dataclass thuần)
│   │   └── interfaces/              # Abstract repository interfaces (ABC)
│   │
│   ├── features/                    # Mỗi feature là 1 module độc lập
│   │   ├── auth/
│   │   │   ├── router.py            # FastAPI endpoints (presentation)
│   │   │   ├── schemas.py           # Pydantic request/response DTOs
│   │   │   └── service.py           # Use cases / application logic
│   │   └── users/
│   │       ├── router.py
│   │       ├── schemas.py
│   │       ├── service.py
│   │       └── repository.py        # Concrete DB implementation
│   │
│   ├── infrastructure/              # Layer ngoài cùng — chi tiết kỹ thuật
│   │   ├── db.py                    # SQLAlchemy engine + session
│   │   └── orm/
│   │       └── models.py            # ORM models (hậu tố ORM: UserORM, ...)
│   │
│   ├── config.py                    # Settings từ .env (pydantic-settings)
│   └── main.py                      # FastAPI app + router registration
│
├── migrations/                      # SQL scripts chạy thủ công
├── scripts/                         # Utility scripts (seed, keygen, ...)
├── requirements.txt
└── .env                             # Không commit — chỉ dùng local
```

### Quy ước đặt tên

| Loại | Quy ước | Ví dụ |
|------|---------|-------|
| ORM model | `<Name>ORM` | `UserORM`, `ProfileORM` |
| Entity | tên thuần | `User`, `Profile` |
| Interface | `I<Name>Repository` | `IUserRepository` |
| Repository | `<Name>Repository` | `UserRepository` |
| Service | `<Name>Service` | `AuthService`, `UserService` |
| Router | `router.py` trong mỗi feature | — |

### Thêm feature mới

1. Tạo thư mục `app/features/<feature_name>/`
2. Thêm các file: `__init__.py`, `router.py`, `schemas.py`, `service.py`, `repository.py`
3. Định nghĩa entity trong `app/core/entities/`
4. Định nghĩa interface trong `app/core/interfaces/`
5. Đăng ký router trong `app/main.py`

---

## Frontend — Feature-based

```
app/src/
├── app/          # App entry, routing
├── features/     # Mỗi feature là 1 module: components, hooks, services, types
└── shared/       # Utilities dùng chung
```

---

## Database

- **Oracle** (kết nối qua `python-oracledb` thin mode)
- Connection string: `oracle+oracledb://user:pass@host:port/?service_name=<service>`
- Migration: chạy thủ công bằng SQLcl/SQL*Plus từ thư mục `server/migrations/`
- Không dùng Alembic auto-migrate trên production

---

## Môi trường

- Copy `server/.env.example` → `server/.env` và điền thông tin thật
- File `.env` không được commit
