# 動作確認用テストコードです
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import asyncpg
import os

app = FastAPI()

# local:3000からのAPIアクセスを許可する
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 環境変数からデータベース接続URLを取得
DATABASE_URL = os.getenv("DATABASE_URL")


# ルートパスに対するGETリクエストの定義
@app.get("/")
async def health():
    return {"status": "ok"}


# /health/dbパスに対するGETリクエストを定義
@app.get("/health/db")
async def health_db():
    if not DATABASE_URL:
        return {"status": "ng", "error": "DATABASE_URL is not set"}

    try:
        # データベースに非同期で接続を試みる
        conn = await asyncpg.connect(DATABASE_URL)

        # 接続が成功したら（SELECT 1）を実行
        await conn.execute("SELECT 1")
        await conn.close()

        # 接続とクエリ実行が成功したら正常応答を返す
        return {"status": "ok"}
    # 接続またはクエリ実行中にエラーが発生した場合エラーを返す
    except Exception as e:
        return {"status": "ng", "error": str(e)}
