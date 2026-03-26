from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.features.auth.dependencies import get_current_user_id
from app.features.users.repository import ProfileRepository, UserRepository
from app.features.users.schemas import ProfileResponse, ProfileUpdateRequest, UserResponse
from app.features.users.service import UserService
from app.infrastructure.db import get_db

router = APIRouter(prefix="/users", tags=["users"])


def get_user_service(db: AsyncSession = Depends(get_db)) -> UserService:
    return UserService(
        user_repo=UserRepository(db),
        profile_repo=ProfileRepository(db),
    )


@router.get("/{user_id}", response_model=UserResponse)
async def get_user(
    user_id: UUID,
    service: UserService = Depends(get_user_service),
    _: str = Depends(get_current_user_id),
):
    user = await service.get_user(user_id)
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    return UserResponse(id=user.id, username=user.username, is_active=user.is_active)


@router.get("/{user_id}/profile", response_model=ProfileResponse)
async def get_profile(
    user_id: UUID,
    service: UserService = Depends(get_user_service),
    _: str = Depends(get_current_user_id),
):
    profile = await service.get_profile(user_id)
    if not profile:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Profile not found")
    return ProfileResponse(
        id=profile.id,
        full_name=profile.full_name,
        avatar_url=profile.avatar_url,
        role_code=profile.role_code,
    )


@router.patch("/{user_id}/profile", response_model=ProfileResponse)
async def update_profile(
    user_id: UUID,
    body: ProfileUpdateRequest,
    service: UserService = Depends(get_user_service),
    _: str = Depends(get_current_user_id),
):
    profile = await service.update_profile(user_id, **body.model_dump(exclude_none=True))
    if not profile:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Profile not found")
    return ProfileResponse(
        id=profile.id,
        full_name=profile.full_name,
        avatar_url=profile.avatar_url,
        role_code=profile.role_code,
    )
