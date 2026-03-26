from sqlalchemy import text
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.entities.menu import MenuGroup, MenuItem
from app.core.interfaces.menu_repository import IMenuRepository


class MenuRepository(IMenuRepository):
    def __init__(self, db: AsyncSession) -> None:
        self._db = db

    async def get_by_role_code(self, role_code: str) -> list[MenuGroup]:
        result = await self._db.execute(
            text("""
                SELECT
                    mg.code       AS group_code,
                    mg.label      AS group_label,
                    mg.sort_order AS group_order,
                    mi.code       AS item_code,
                    mi.label      AS item_label,
                    mi.path       AS item_path,
                    mi.icon_name  AS icon_name,
                    mi.sort_order AS item_order
                FROM menu_groups mg
                JOIN menu_items mi  ON LOWER(mi.group_id)   = LOWER(mg.id)
                JOIN role_menus rm  ON LOWER(rm.menu_item_id) = LOWER(mi.id)
                JOIN roles r        ON LOWER(r.id)           = LOWER(rm.role_id)
                WHERE r.code = :role_code
                ORDER BY mg.sort_order, mi.sort_order
            """),
            {"role_code": role_code},
        )
        rows = result.fetchall()
        return self._build_groups(rows)

    @staticmethod
    def _build_groups(rows: list) -> list[MenuGroup]:
        groups: dict[str, MenuGroup] = {}
        for row in rows:
            group_code = row.group_code
            if group_code not in groups:
                groups[group_code] = MenuGroup(
                    code=group_code,
                    label=row.group_label,
                    sort_order=row.group_order,
                    items=[],
                )
            groups[group_code].items.append(
                MenuItem(
                    code=row.item_code,
                    label=row.item_label,
                    path=row.item_path,
                    icon_name=row.icon_name,
                    sort_order=row.item_order,
                )
            )
        return list(groups.values())
