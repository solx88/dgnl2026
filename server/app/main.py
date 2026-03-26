from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.features.auth.router import router as auth_router
from app.features.menus.router import router as menus_router
from app.features.users.router import router as users_router

app = FastAPI(title="DGNL 2026 API", debug=settings.DEBUG)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type", "Accept"],
)

app.include_router(auth_router,  prefix="/api")
app.include_router(users_router, prefix="/api")
app.include_router(menus_router, prefix="/api")


@app.get("/health")
async def health():
    return {"status": "ok"}
