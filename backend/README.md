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

## データベースマイグレーション（Alembic）

本プロジェクトでは Alembic を用いて DB マイグレーションを管理します。

---

### 🚨 重要（チーム開発ルール）

- `alembic revision --autogenerate` を実行するのは **1 人のみ**
- 生成された `alembic/versions/*.py` は **Git 管理対象**
- 他のメンバーは **新規作成を行わず、upgrade のみ実行**してください

---

### 初回（マイグレーション作成者のみ）

```bash
docker compose exec api bash
alembic revision --autogenerate -m "create users table"

チームメンバー（全員共通）
docker compose up -d

docker compose exec api alembic upgrade head (bashを使っている方)
docker compose exec api bash alembic upgrade head (bash以外を使っている方)


DB 状態の確認
docker compose exec db psql -U postgres -d app_db
\dt

例：
public | alembic_version | table
public | users           | table


> 今回の users テーブルのマイグレーションは
> すでに `alembic/versions/5d3dea64cce6_create_users_table.py` を
> Git に入れてあります。
>
> **各自で autogenerate は実行せず、**
> `alembic upgrade head` のみ実行してください 🙏
```
