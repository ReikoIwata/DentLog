import logging
import sys

def setup_logging():
    # 日本語の文字化けを防ぐため、StreamHandlerにutf-8を指定（環境依存の解消）
    handler = logging.StreamHandler(sys.stdout)

    logging.basicConfig(
        level=logging.WARNING,
        format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
        handlers=[handler],
        force=True
    )
    #  SQLログをWARNING（警告）以上に設定
    logging.getLogger("sqlalchemy.engine").setLevel(logging.WARNING)

    logger = logging.getLogger("app.setup")
    logger.info("🚀 ログシステムを起動しました")
    logger.warning(" 📢ログシステム起動 (WARNINGレベル以上を表示中)")