from app.core.interfaces.menu_repository import IMenuRepository
from app.features.menus.schemas import MenuGroupResponse, MenuItemResponse


class MenuService:
    def __init__(self, menu_repo: IMenuRepository) -> None:
        self._menu_repo = menu_repo

    async def get_menu(self, role_code: str) -> list[MenuGroupResponse]:
        groups = await self._menu_repo.get_by_role_code(role_code)
        return [
            MenuGroupResponse(
                code=g.code,
                label=g.label,
                items=[
                    MenuItemResponse(
                        code=i.code,
                        label=i.label,
                        path=i.path,
                        icon_name=i.icon_name,
                    )
                    for i in g.items
                ],
            )
            for g in groups
        ]
