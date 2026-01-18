# Backend 開発ガイド

## テスト（pytest）

このプロジェクトでは pytest を **Docker コンテナ内で手動実行**します。

requirements.txt や Dockerfile を変更した場合、  
**Docker イメージの再ビルドが必要**です。

---

### 認証・課金テストについて

本プロジェクトでは、Firebase 認証および Stripe 課金判定を含む API を
pytest による自動テストで検証しています。

テスト環境では、外部サービス（Firebase / Stripe）に依存しないよう、
FastAPI の `dependency_overrides` 機能を用いて認証・課金判定をモックしています。

- `get_current_user`：ログイン済みユーザーを返すモック
- `get_current_premium_user`：課金ステータス（active / canceled）を制御するモック

Authorization ヘッダは実運用時と同じ形式（`Bearer xxx`）で付与しますが、
テストでは実際のトークン検証は行いません。

これにより、

- 認証・課金ガードのロジックのみを独立して検証できる
- 外部 API に依存せず、安定したテスト実行が可能
  となっています。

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

## Stripe 連携の開発手順（チーム共通）

本プロジェクトでは Stripe 決済および Webhook を利用しています。チームメンバーは以下の手順でローカル環境を構築してください。

### 1. 共有 API キーの設定 (.env)

Notion 等で共有されている以下のキーを `.env` に設定してください。

- STRIPE_SECRET_KEY: Stripe ダッシュボードから取得したシークレットキー。
- STRIPE_SUCCESS_URL: 決済完了後の戻り先（例: http://localhost:3000/protected/reservations/calendar）。
- STRIPE_CANCEL_URL: 決済キャンセル時の戻り先。
- STRIPE_WEBHOOK_SECRET: 次の手順で取得する値を設定します。

### 2. Webhook のローカル転送設定（重要）

決済成功通知（Webhook）をローカル環境で受け取り、DB を更新するために Stripe CLI を使用します。

1. **Stripe へのログイン**
   `docker compose exec stripe-cli stripe login`
   表示された URL をブラウザで開き、承認してください。
2. **Webhook 待機の開始**
   `docker compose exec stripe-cli stripe listen --forward-to api:8000/payment/webhook`
3. **ローカル専用シークレットの設定**
   実行後、ターミナルに表示される Your webhook signing secret is whsec\_... をコピーし、.env の STRIPE_WEBHOOK_SECRET に貼り付けてください

   💡 設定後は `docker compose up -d api` でバックエンドを再起動してください。

4. 動作確認と DB 状態のチェック
   フロントエンドの「プレミアムに申し込む」ボタンから決済を行い、完了後に DB に正しく反映されているか確認します。

Bash

### DB 内の購読情報を確認

`docker compose exec db psql -U postgres -d app_db -c "SELECT user_id, status, current_period_end FROM subscriptions;"`
status が active になっていれば、Webhook による同期が成功しています。

---

## ログの確認とデバッグ

構造化ログ（時刻・レベル・ファイル名付き）を導入しました。開発時の動作確認やエラー調査に活用してください。

```bash
# バックエンドのログをリアルタイムで表示
docker compose logs -f api
```
