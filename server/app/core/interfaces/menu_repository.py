from abc import ABC, abstractmethod

from app.core.entities.menu import MenuGroup


class IMenuRepository(ABC):

    @abstractmethod
    async def get_by_role_code(self, role_code: str) -> list[MenuGroup]:
        """Return grouped menu items accessible by the given role code."""
        ...
