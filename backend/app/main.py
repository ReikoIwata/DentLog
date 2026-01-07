import logging
import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text
import asyncpg

# 設定と初期化のインポート
from app.config import settings
from app.core.logging import setup_logging
from app.core.firebase import initialize_firebase

# ルーターのインポート
from app.api.routes import advice as advice_router
from app.api.routes import auth as auth_router
from app.api.routes import calendar_event
from app.api.routes import payment

# 1. 最初にログを設定
setup_logging()
logger = logging.getLogger(__name__)

# 2. アプリのインスタンス化
app = FastAPI(title="Tooth AI API")

# =========================
# Startup
# =========================
@app.on_event("startup")
def startup():
    logger.info("Firebaseを初期化中...🔥")
    initialize_firebase()
    logger.info("アプリケーションが正常に起動しました✨")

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
# Router 登録
# =========================
app.include_router(auth_router.router, prefix="/auth", tags=["auth"])
app.include_router(advice_router.router, prefix="/advice", tags=["advice"])
app.include_router(calendar_event.router)
app.include_router(payment.router, prefix="/payment", tags=["payment"])

# =========================
# Health / DB Checks
# =========================
DATABASE_URL = os.getenv("DATABASE_URL")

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
        logger.error(f"DB接続チェック失敗: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))