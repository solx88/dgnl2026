from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.features.auth.dependencies import get_current_user_id
from app.features.menus.repository import MenuRepository
from app.features.menus.schemas import MenuGroupResponse
from app.features.menus.service import MenuService
from app.features.users.repository import ProfileRepository
from app.infrastructure.db import get_db

router = APIRouter(prefix="/menus", tags=["menus"])


def get_menu_service(db: AsyncSession = Depends(get_db)) -> MenuService:
    return MenuService(menu_repo=MenuRepository(db))


@router.get("", response_model=list[MenuGroupResponse])
async def get_menu(
    user_id: str = Depends(get_current_user_id),
    service: MenuService = Depends(get_menu_service),
    db: AsyncSession = Depends(get_db),
):
    """Return grouped menu for the currently authenticated user based on their role."""
    profile = await ProfileRepository(db).get_by_user_id(user_id)  # type: ignore[arg-type]
    if not profile:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Profile not found")
    role_code = profile.role_code or "student"
    return await service.get_menu(role_code)
