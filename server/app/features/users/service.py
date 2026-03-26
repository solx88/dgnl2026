from uuid import UUID

from app.core.entities.user import Profile, User
from app.core.interfaces.user_repository import IUserRepository
from app.features.users.repository import ProfileRepository


class UserService:
    def __init__(self, user_repo: IUserRepository, profile_repo: ProfileRepository) -> None:
        self._user_repo = user_repo
        self._profile_repo = profile_repo

    async def get_user(self, user_id: UUID) -> User | None:
        return await self._user_repo.get_by_id(user_id)

    async def get_profile(self, user_id: UUID) -> Profile | None:
        return await self._profile_repo.get_by_user_id(user_id)

    async def update_profile(self, user_id: UUID, **kwargs) -> Profile | None:
        profile = await self._profile_repo.get_by_user_id(user_id)
        if not profile:
            return None
        for key, value in kwargs.items():
            if value is not None:
                setattr(profile, key, value)
        return profile
