from uuid import UUID

from pydantic import BaseModel


class UserResponse(BaseModel):
    id: UUID
    username: str
    is_active: bool


class ProfileResponse(BaseModel):
    id: UUID
    full_name: str | None
    avatar_url: str | None
    role_code: str | None


class ProfileUpdateRequest(BaseModel):
    full_name: str | None = None
    avatar_url: str | None = None
