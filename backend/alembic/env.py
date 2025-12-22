# アプリ共通の設定（DB接続URLなど）を取得
from app.config import settings

# 標準ライブラリ：ロギング設定を設定ファイルから読み込むための機能
from logging.config import fileConfig

# SQLAlchemy：設定情報から Engine を生成する関数と、接続プール設定
from sqlalchemy import engine_from_config
from sqlalchemy import pool

# Alembic：マイグレーション実行時のコンテキスト制御用
from alembic import context


# alembic.ini の内容を保持する設定オブジェクト
config = context.config

# alembic.ini にロギング設定があれば、それを Python の logging に反映
if config.config_file_name is not None:
    fileConfig(config.config_file_name)

# autogenerate（差分自動生成）機能で参照される SQLAlchemy の metadata
# ※ 現時点ではまだモデルが無いため None
target_metadata = None


# ------------------------------------------------------------
# オフラインモード用マイグレーション
# ------------------------------------------------------------
def run_migrations_offline() -> None:
    """
    オフラインモードでマイグレーションを実行する。

    - 実際に DB へ接続せず
    - SQL 文だけを生成・出力するモード
    """

    # alembic.ini などに設定された DB 接続 URL を取得
    url = config.get_main_option("sqlalchemy.url")

    # Alembic の実行コンテキストを設定
    context.configure(
        url=url,  # データベース接続URL
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
    )

    # トランザクションを開始し、マイグレーションを実行
    with context.begin_transaction():
        context.run_migrations()


# ------------------------------------------------------------
# オンラインモード用マイグレーション
# ------------------------------------------------------------
def run_migrations_online() -> None:
    """
    オンラインモードでマイグレーションを実行する。

    - 実際に DB に接続
    - Engine / Connection を作成して実行する
    """

    # config.py で管理している DB URL を Alembic に注入
    # → アプリと Alembic の DB 接続先を完全に一致させる
    config.set_main_option(
        "sqlalchemy.url",
        settings.database_url,
    )

    # alembic.ini の設定を元に SQLAlchemy Engine を生成
    connectable = engine_from_config(
        config.get_section(config.config_ini_section, {}),
        prefix="sqlalchemy.",
        poolclass=pool.NullPool,
    )

    # Engine から DB 接続（Connection）を取得
    with connectable.connect() as connection:
        # Alembic の実行コンテキストに Connection を設定
        context.configure(
            connection=connection,
            target_metadata=target_metadata,
        )

        # トランザクションを開始し、マイグレーションを実行
        with context.begin_transaction():
            context.run_migrations()


# ------------------------------------------------------------
# 実行モード判定
# ------------------------------------------------------------
# Alembic がオフラインモードで実行されているかどうかを判定
if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()
