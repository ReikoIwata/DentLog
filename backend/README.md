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

### 🚨 重要（Alembic / DB マイグレーション運用ルール）

このプロジェクトでは、**Alembic の autogenerate は原則 1 人のみが実行**します。

#### 基本ルール

- `alembic revision --autogenerate` を実行するのは **作業担当者 1 名のみ**
- 生成された `alembic/versions/*.py` は **必ず Git 管理対象**
- **他のメンバーは autogenerate を実行しない**
- 他のメンバーは **`alembic upgrade head` のみ実行**してください

---

### 🧑‍💻 マイグレーション作成者（担当者のみ）

```bash
docker compose exec api bash
alembic revision --autogenerate -m "update models"

- 生成された migration ファイルの内容を確認し、
- 意図しない差分（既存テーブルの変更など）が含まれていないか
- 不要な変更があれば 手動で修正
- 修正後、migration ファイルを Git にコミットしてください

⸻

👥 チームメンバー（全員共通）
docker compose up -d
docker compose exec api alembic upgrade head

※ alembic revision --autogenerate は実行しないでください

⸻

🔍 DB 状態の確認（任意）
docker compose exec db psql -U postgres -d app_db
\dt

例：
public | alembic_version | table
public | users           | table
public | examinations    | table
public | family_members  | table
public | subscriptions   | table

📌 補足
- 現在の最新 migration は
alembic/versions/639c9f784a19_update_models.py です
- 本ファイルは develop 環境で alembic upgrade head 実行済み です
- 各自のローカル DB では、upgrade を実行することで同じ状態になります

🙏 不明点や差分が出た場合は、勝手に autogenerate せず相談してください

```

## LLM (AI アドバイス機能)

本プロジェクトでは OpenAI API を利用し、キャラクター（歯ちゃん）による口腔ケアのアドバイスを生成します。

### 必要な設定 (.env)

AI 機能を利用するには、以下の環境変数の設定が必要です。

- `OPENAI_API_KEY`: Notion 共有のキーを設定してください。

### API のテスト方法 (Swagger UI)

認証が必要なエンドポイント（`/advice/ai` など）をテストする手順です。

1. **トークンの取得**: フロントエンドのコンソール等から `accessToken` をコピーします。
2. **Swagger での認証**: `http://localhost:8000/docs` 右上の **[Authorize]** ボタンをクリックし、コピーしたトークンを貼り付けます。
3. **実行**: 鍵マークが閉まった状態になれば、各 API の `Execute` が可能になります。

---

## ログの確認とデバッグ

構造化ログ（時刻・レベル・ファイル名付き）を導入しました。開発時の動作確認やエラー調査に活用してください。

```bash
# バックエンドのログをリアルタイムで表示
docker compose logs -f api
```
