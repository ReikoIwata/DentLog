from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text
import asyncpg
import os

from app.core.firebase import initialize_firebase  # ★ 追加

app = FastAPI()

# =========================
# Startup event
# =========================
@app.on_event("startup")
def startup():
    initialize_firebase()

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

# =========================
# Environment
# =========================
DATABASE_URL = os.getenv("DATABASE_URL")

# =========================
# Health check
# =========================
@app.get("/")
async def health():
    return {"status": "ok"}

# =========================
# DB health check
# =========================
@app.get("/health/db")
async def health_db():
    if not DATABASE_URL:
        raise HTTPException(
            status_code=500,
            detail="DATABASE_URL is not set"
        )

    try:
        conn = await asyncpg.connect(DATABASE_URL)
        await conn.execute("SELECT 1")
        await conn.close()
        return {"status": "ok"}
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"DB connection failed: {str(e)}"
        )

# =========================
# ORM check
# =========================
@app.get("/db-check")
async def db_check():
    try:
        from app.database import async_session
        async with async_session() as session:
            result = await session.execute(text("SELECT 1"))
            return {"db": result.scalar()}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    
# ========================= 
# Calendar API 
# ========================= 
from app.api.routes import calendar 
app.include_router(calendar.router, prefix="/calendar", tags=["events"])