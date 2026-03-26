from uuid import UUID, uuid4

from sqlalchemy import func, select, update
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.entities.user import Profile, User
from app.core.interfaces.user_repository import IUserRepository
from app.infrastructure.orm.models import ProfileORM, RoleORM, UserORM


class UserRepository(IUserRepository):
    def __init__(self, db: AsyncSession) -> None:
        self._db = db

    async def get_by_id(self, user_id: UUID) -> User | None:
        result = await self._db.execute(
            select(UserORM).where(func.lower(UserORM.id) == str(user_id).lower())
        )
        row = result.scalar_one_or_none()
        return self._to_entity(row) if row else None

    async def get_by_username(self, username: str) -> User | None:
        result = await self._db.execute(select(UserORM).where(UserORM.username == username))
        row = result.scalar_one_or_none()
        return self._to_entity(row) if row else None

    async def create(self, username: str, password_hash: str) -> User:
        row = UserORM(id=uuid4(), username=username, password_hash=password_hash)
        self._db.add(row)
        await self._db.flush()
        return self._to_entity(row)

    async def update_password(self, user_id: UUID, new_password_hash: str) -> None:
        await self._db.execute(
            update(UserORM)
            .where(func.lower(UserORM.id) == str(user_id).lower())
            .values(password_hash=new_password_hash)
        )
        await self._db.flush()

    @staticmethod
    def _to_entity(row: UserORM) -> User:
        return User(
            id=row.id,
            username=row.username,
            password_hash=row.password_hash,
            is_active=row.is_active,
            created_at=row.created_at,
            updated_at=row.updated_at,
        )


class ProfileRepository:
    def __init__(self, db: AsyncSession) -> None:
        self._db = db

    async def get_by_user_id(self, user_id: UUID) -> Profile | None:
        result = await self._db.execute(
            select(ProfileORM, RoleORM)
            .outerjoin(RoleORM, func.lower(RoleORM.id) == func.lower(ProfileORM.role_id))
            .where(func.lower(ProfileORM.id) == str(user_id).lower())
        )
        row = result.first()
        if not row:
            return None
        profile_row, role_row = row
        return Profile(
            id=profile_row.id,
            full_name=profile_row.full_name,
            avatar_url=profile_row.avatar_url,
            role_id=profile_row.role_id,
            role_code=role_row.code if role_row else None,
            role_name=role_row.name if role_row else None,
            created_at=profile_row.created_at,
            updated_at=profile_row.updated_at,
        )

    async def create(self, user_id: UUID, full_name: str | None = None, role_id: UUID | None = None) -> Profile:
        row = ProfileORM(id=user_id, full_name=full_name, role_id=role_id)
        self._db.add(row)
        await self._db.flush()
        return Profile(
            id=row.id,
            full_name=row.full_name,
            avatar_url=row.avatar_url,
            role_id=row.role_id,
            role_code=None,
            role_name=None,
            created_at=row.created_at,
            updated_at=row.updated_at,
        )
