# main.py
import logging
import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text
import asyncpg

from app.config import settings
from app.core.logging import setup_logging
from app.core.firebase import initialize_firebase

from app.api.routes import advice as advice_router
from app.api.routes import auth as auth_router
from app.api.routes import calendar_event
from app.api.routes import examinations
from app.api.routes import payment
from app.api.routes import family

# 1. ログ設定
setup_logging()
logger = logging.getLogger(__name__)

# 2. FastAPI インスタンス生成
app = FastAPI(title="Tooth AI API")

# =========================
# Startup
# =========================
@app.on_event("startup")
def startup():
    try:
        logger.info("Firebaseを初期化中...🔥")
        initialize_firebase()
        logger.info("Firebase 初期化完了✨")
    except Exception as e:
        logger.error("Firebase 初期化失敗", exc_info=e)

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
app.include_router(family.router, prefix="/family", tags=["family"])
app.include_router(examinations.router, prefix="/examinations", tags=["examinations"])
app.include_router(payment.router, prefix="/payment", tags=["payment"])

# =========================
# Health / DB Checks
# =========================
@app.get("/")
async def health():
    return {"status": "ok"}