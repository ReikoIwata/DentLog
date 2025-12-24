# Backend 開発ガイド

## テスト（pytest）

このプロジェクトでは pytest を **Docker コンテナ内で手動実行**します。

requirements.txt や Dockerfile を変更した場合、  
**Docker イメージの再ビルドが必要**です。

---

### テスト実行手順

```bash
# ① Docker イメージをビルド（依存関係を更新した場合は必須）
docker compose build

# ② コンテナ起動（初回 or 停止中の場合）
docker compose up -d

# ③ pytest 実行
docker compose exec api pytest
```

## Firebase Admin SDK （Backend）

※ サービスアカウント JSON はチームで共有します。
※ Git にはコミットしません。
※ 受け取り方法は Notion に追記します。
