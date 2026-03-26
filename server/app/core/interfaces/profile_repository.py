from abc import ABC, abstractmethod
from uuid import UUID

from app.core.entities.user import Profile


class IProfileRepository(ABC):

    @abstractmethod
    async def get_by_user_id(self, user_id: UUID) -> Profile | None: ...

    @abstractmethod
    async def create(self, user_id: UUID, full_name: str | None = None, role_id: UUID | None = None) -> Profile: ...

    @abstractmethod
    async def update(self, user_id: UUID, **kwargs) -> Profile | None: ...
