# 動作確認用テストコードです
from pydantic_settings import BaseSettings


# 値の型は文字列 (str) であることをPydanticがチェックします
class Settings(BaseSettings):
    database_url: str
    firebase_project_id: str | None = None

    class Config:
        env_file = ".env"


settings = Settings()
