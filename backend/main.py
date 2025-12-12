# 動作確認用テストコードです
from fastapi import FastAPI

app = FastAPI()

# GETメソッドに対応するルーティング:サーバー稼働の確認
@app.get("/")
def health():
    return {"status": "ok"}
