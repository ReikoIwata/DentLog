from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text
import asyncpg
import os

from app.core.firebase import initialize_firebase
from app.api.routes import auth as auth_router  # ★ 追加

app = FastAPI()

# =========================
# Startup
# =========================
@app.on_event("startup")
def startup():
    initialize_firebase()

# =========================
# Router
# =========================
app.include_router(
    auth_router.router,
    prefix="/auth",
    tags=["auth"],
)

# =========================
# CORS
# =========================
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DATABASE_URL = os.getenv("DATABASE_URL")

# =========================
# Health
# =========================
@app.get("/")
async def health():
    return {"status": "ok"}

@app.get("/health/db")
async def health_db():
    if not DATABASE_URL:
        raise HTTPException(status_code=500, detail="DATABASE_URL is not set")

    conn = await asyncpg.connect(DATABASE_URL)
    await conn.execute("SELECT 1")
    await conn.close()
    return {"status": "ok"}

@app.get("/db-check")
async def db_check():
    try:
        from app.db.session import async_session
        async with async_session() as session:
            result = await session.execute(text("SELECT 1"))
            return {"db": result.scalar()}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ========================= 
# Calendar API 
# ========================= 
from app.api.routes import calendar_event
app.include_router(calendar_event.router, prefix="/calendar", tags=["events"])

from fastapi.openapi.utils import get_openapi

def custom_openapi():
    if app.openapi_schema:
        return app.openapi_schema

    openapi_schema = get_openapi(
        title="Your API",
        version="1.0.0",
        description="API docs",
        routes=app.routes,
    )

    # 🔐 Bearer 認証を Swagger に登録
    openapi_schema["components"]["securitySchemes"] = {
        "BearerAuth": {
            "type": "http",
            "scheme": "bearer",
            "bearerFormat": "JWT",
        }
    }

    # 🔐 デフォルトで全エンドポイントに Bearer を要求
    openapi_schema["security"] = [{"BearerAuth": []}]

    app.openapi_schema = openapi_schema
    return app.openapi_schema

app.openapi = custom_openapi
