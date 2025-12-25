# app/config.py から設定を取得
from app.config import settings

from logging.config import fileConfig

from sqlalchemy import engine_from_config
from sqlalchemy import pool

from alembic import context

# ★ 追加①：Base を import
from app.db.base import Base

# ★ 追加②：モデルを import（超重要）
from app.models import user  # users テーブルを認識させるため


config = context.config

if config.config_file_name is not None:
    fileConfig(config.config_file_name)

# ★ 修正③：metadata を指定
target_metadata = Base.metadata


def run_migrations_offline() -> None:
    url = config.get_main_option("sqlalchemy.url")

    context.configure(
        url=url,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
    )

    with context.begin_transaction():
        context.run_migrations()


def run_migrations_online() -> None:
    # ★ settings.database_url を使うのはとても良い（そのままでOK）
    config.set_main_option(
        "sqlalchemy.url",
        settings.database_url_sync,  # ← async じゃない方！
    )

    connectable = engine_from_config(
        config.get_section(config.config_ini_section, {}),
        prefix="sqlalchemy.",
        poolclass=pool.NullPool,
    )

    with connectable.connect() as connection:
        context.configure(
            connection=connection,
            target_metadata=target_metadata,
        )

        with context.begin_transaction():
            context.run_migrations()


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()