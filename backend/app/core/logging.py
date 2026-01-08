import logging
import sys

def setup_logging():
    # 日本語の文字化けを防ぐため、StreamHandlerにutf-8を指定（環境依存の解消）
    handler = logging.StreamHandler(sys.stdout)
    logging.basicConfig(
        level=logging.INFO,
        format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
        handlers=[handler],
        force=True
    )
    logger = logging.getLogger("app.setup")
    logger.info("🚀 ログシステムを起動しました")