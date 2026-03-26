from dataclasses import dataclass
from datetime import datetime
from uuid import UUID


@dataclass
class User:
    id: UUID
    username: str
    password_hash: str
    is_active: bool
    created_at: datetime
    updated_at: datetime


@dataclass
class Profile:
    id: UUID          # same as user.id
    full_name: str | None
    avatar_url: str | None
    role_id: UUID | None
    role_code: str | None
    role_name: str | None
    created_at: datetime
    updated_at: datetime


@dataclass
class Role:
    id: UUID
    code: str
    name: str
