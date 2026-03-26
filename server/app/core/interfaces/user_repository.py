from abc import ABC, abstractmethod
from uuid import UUID

from app.core.entities.user import User


class IUserRepository(ABC):

    @abstractmethod
    async def get_by_id(self, user_id: UUID) -> User | None: ...

    @abstractmethod
    async def get_by_username(self, username: str) -> User | None: ...

    @abstractmethod
    async def create(self, username: str, password_hash: str) -> User: ...

    @abstractmethod
    async def update_password(self, user_id: UUID, new_password_hash: str) -> None: ...
