# Backend 開発ガイド

## テスト（pytest）

このプロジェクトでは pytest を **Docker コンテナ内で手動実行**します。

### テスト実行手順

```bash
# コンテナ起動（初回 or 停止中の場合）
docker compose up -d

# pytest 実行
docker compose exec api pytest
```
