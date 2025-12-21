from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text
import asyncpg
import os

app = FastAPI()

# 【環境構築】フロントエンド(3000番)からのAPIアクセスを許可する設定
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 環境変数からデータベース接続URLを取得
DATABASE_URL = os.getenv("DATABASE_URL")

@app.get("/")
async def health():
    return {"status": "ok"}

# データベース接続のヘルスチェック（改善版を採用）
@app.get("/health/db")
async def health_db():
    if not DATABASE_URL:
        # 設定されていない場合は500エラーで詳細を返す
        raise HTTPException(
            status_code=500,
            detail="DATABASE_URL is not set"
        )

    try:
        # asyncpgを使って接続テスト
        conn = await asyncpg.connect(DATABASE_URL)
        await conn.execute("SELECT 1")
        await conn.close()
        return {"status": "ok"}
    except Exception as e:
        # 接続失敗時もHTTPExceptionでエラーを通知
        raise HTTPException(
            status_code=500,
            detail=f"DB connection failed: {str(e)}"
        )

# DBスキーマ拡張ブランチで追加された新しいチェック用パス
@app.get("/db-check")
async def db_check():
    # ※もし async_session がインポートエラーになる場合は、
    # 相手のブランチの database.py からの import が必要になる可能性があります。
    try:
        from .database import async_session
        async with async_session() as session:
            result = await session.execute(text("SELECT 1"))
            return {"db": result.scalar()}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))