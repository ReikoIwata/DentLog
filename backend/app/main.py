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

# データベース接続のヘルスチェック
@app.get("/health/db")
async def health_db():
    if not DATABASE_URL:
        # 設定されていない場合、500エラーで詳細を返す
        raise HTTPException(
            status_code=500,
            detail="DATABASE_URL is not set"
        )

    try:
        # asyncpgを使っての接続テスト
        conn = await asyncpg.connect(DATABASE_URL)
        await conn.execute("SELECT 1")
        await conn.close()
        return {"status": "ok"}
    except Exception as e:
        # 接続失敗時もHTTPExceptionでエラーを返す
        raise HTTPException(
            status_code=500,
            detail=f"DB connection failed: {str(e)}"
        )

# DBスキーマ拡張ブランチで追加された新しいチェック用パス
@app.get("/db-check")
async def db_check():
    try:
        from .database import async_session
        async with async_session() as session:
            result = await session.execute(text("SELECT 1"))
            return {"db": result.scalar()}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    

import os  # 未使用のインポート (flake8が検知)
import sys

def test_function(arg1,arg2): # カンマの後にスペースがない (blackが修正)
    x = 1
    y = 3
    return x+y # 演算子の前後にスペースがない (blackが修正)

# インポートの順番をバラバラにする (isortが修正)
from datetime import datetime
import json