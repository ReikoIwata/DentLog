# 接続確認のためのテストコードです
from fastapi import FastAPI, HTTPException
from sqlalchemy import text
import asyncpg
import os

app = FastAPI()

# 環境変数からデータベースの接続URLを取得
DATABASE_URL = os.getenv("DATABASE_URL")

# アプリケーションが動作していることを示す
@app.get("/")
async def health():
    return {"status": "ok"}

# データベース接続のヘルスチェック
@app.get("/health/db")
async def health_db():
    if not DATABASE_URL:
        # 設定されていない場合は、500エラー
        raise HTTPException(
            status_code=500,
            detail="DATABASE_URL is not set"
        )

    try:
        # asyncpgを使ってデータベースに接続を試みる
        conn = await asyncpg.connect(DATABASE_URL)
        #（SELECT 1）を実行し、接続とクエリ実行が可能か確認
        await conn.execute("SELECT 1")
        await conn.close()
        return {"status": "ok"}
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"DB connection failed: {str(e)}"
        )

@app.get("/db-check")
async def db_check():
    async with async_session() as session:
        result = await session.execute(text("SELECT 1"))
        return {"db": result.scalar()}