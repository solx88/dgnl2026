from datetime import datetime, timedelta, timezone

from jose import jwt

from app.config import settings
from app.core.entities.user import User
from app.core.interfaces.user_repository import IUserRepository
from app.features.users.repository import ProfileRepository


def create_access_token(user: User) -> str:
    expire = datetime.now(timezone.utc) + timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    payload = {"sub": str(user.id), "exp": expire}
    return jwt.encode(payload, settings.SECRET_KEY, algorithm=settings.ALGORITHM)


class AuthService:
    def __init__(self, user_repo: IUserRepository, profile_repo: ProfileRepository) -> None:
        self._user_repo = user_repo
        self._profile_repo = profile_repo

    async def login(self, username: str, password: str) -> str | None:
        user = await self._user_repo.get_by_username(username)
        if not user or not user.is_active:
            return None
        if password != user.password_hash:
            return None
        return create_access_token(user)

    async def register(self, username: str, password: str, full_name: str | None = None) -> str | None:
        existing = await self._user_repo.get_by_username(username)
        if existing:
            return None
        user = await self._user_repo.create(username, password)
        await self._profile_repo.create(user.id, full_name=full_name)
        return create_access_token(user)

    async def change_password(self, user_id: str, current_password: str, new_password: str) -> bool:
        from uuid import UUID
        user = await self._user_repo.get_by_id(UUID(user_id))
        if not user or not user.is_active:
            return False
        if current_password != user.password_hash:
            return False
        await self._user_repo.update_password(user.id, new_password)
        return True

    async def get_me(self, user_id: str) -> dict | None:
        from uuid import UUID
        user = await self._user_repo.get_by_id(UUID(user_id))
        if not user:
            return None
        profile = await self._profile_repo.get_by_user_id(user.id)
        return {
            "id": str(user.id),
            "username": user.username,
            "full_name": profile.full_name if profile else None,
            "role_code": profile.role_code if profile else None,
            "role_name": profile.role_name if profile else None,
        }
