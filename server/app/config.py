from pathlib import Path

from pydantic_settings import BaseSettings

# Resolve .env relative to this file (server/.env), not the CWD
_ENV_FILE = Path(__file__).resolve().parent.parent / ".env"


class Settings(BaseSettings):
    DATABASE_URL: str = "oracle+oracledb://username:password@localhost:1521/?service_name=XEPDB1"
    SECRET_KEY: str = "change-me-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24  # 1 day
    DEBUG: bool = False
    CORS_ORIGINS: list[str] = ["http://localhost:5173", "http://localhost:5175"]

    class Config:
        env_file = str(_ENV_FILE)


settings = Settings()
