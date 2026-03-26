from pydantic import BaseModel


class LoginRequest(BaseModel):
    username: str
    password: str


class RegisterRequest(BaseModel):
    username: str
    password: str
    full_name: str | None = None


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


class MeResponse(BaseModel):
    id: str
    username: str
    full_name: str | None
    role_code: str | None
    role_name: str | None


class ChangePasswordRequest(BaseModel):
    current_password: str
    new_password: str
