import pytest
import pytest_asyncio
from httpx import AsyncClient, ASGITransport
from app.main import app
from app.api.deps import get_current_user

# 辞書をドット記法(.idなど)で扱えるようにするクラス
class MockUser:
    def __init__(self, data):
        for key, value in data.items():
            setattr(self, key, value)

# 2. 認証の Mock 
async def mock_get_current_user():
    #  "canceled" を使用
    return MockUser({"id": 28, "stripe_status": "canceled"})

async def mock_get_premium_user():
    # プレミアムは "active"
    return MockUser({"id": 28, "stripe_status": "active"})

@pytest_asyncio.fixture
async def async_client():
    """
    【無料ユーザー用クライアント】
    通常の認証依存関係を「無料ユーザー」のモックに差し替え
    """
    # get_current_userを呼び出したとき、本物のFirebase認証ではなくmock_get_current_userを返すように設定
    app.dependency_overrides[get_current_user] = mock_get_current_user

    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as ac:
        yield ac
   # テストが終わったら、他のテストに影響が出ないよう「差し替え」を全てリセット
    app.dependency_overrides.clear()

@pytest_asyncio.fixture
async def premium_client():
    """
    【有料ユーザー用クライアント】
    通常の認証およびプレミアム判定依存関係を「有料ユーザー」のモックに差し替え
    """
    from app.api.deps import get_current_premium_user

    # 2段階の検問所（ログインチェック・課金チェック）の両方をプレミアムユーザーで上書き
    app.dependency_overrides[get_current_user] = mock_get_premium_user
    app.dependency_overrides[get_current_premium_user] = mock_get_premium_user

    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as ac:
        yield ac
    app.dependency_overrides.clear()