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

本プロジェクトでは **Alembic を用いて DB マイグレーションを管理**します。  
マイグレーション操作は **Docker コンテナ内（api）で実行**します。

### 前提

- Docker コンテナが起動していること
- モデル（SQLAlchemy）が定義されていること

```bash
docker compose up -d

マイグレーションファイルの作成（autogenerate）

SQLAlchemy の models 定義を元に、マイグレーションファイルを自動生成します。

docker compose exec api bash
alembic revision --autogenerate -m "create users table"

成功すると、以下のようなファイルが生成されます：

backend/alembic/versions/xxxxxxxxxxxx_create_users_table.py

※ alembic/versions ディレクトリは コンテナ内で生成されるため、
Finder で見えない場合がありますが、Git 管理対象です。

⸻

マイグレーションの適用（upgrade）

作成したマイグレーションを DB に反映します。

docker compose exec api bash
alembic upgrade head

DB 状態の確認（PostgreSQL）

DB に接続して、テーブルが作成されたか確認できます。

docker compose exec db psql -U postgres -d app_db
\dt

例：
public | alembic_version | table
public | users           | table

注意事項（チーム開発）
	•	alembic/versions/*.py は 必ず Git にコミットしてください
	•	alembic revision を実行するのは 1つのブランチで1人
	•	他メンバーは alembic upgrade head のみ実行します

トラブルシューティング

Can't locate revision identified by XXXXX が出る場合
	•	DB に記録されている revision と
	•	alembic/versions 内のファイルが ズレている可能性があります

初期開発段階で まだデータが不要な場合は、以下で初期化できます：

docker compose down -v
docker compose up -d
docker compose exec api bash
alembic upgrade head
```
