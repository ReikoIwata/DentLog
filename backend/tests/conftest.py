# backend/tests/conftest.py
import pytest_asyncio
from httpx import AsyncClient, ASGITransport
from app.main import app
from app.api.deps import get_current_user, get_current_premium_user


# Subscription の簡易モック
class MockSubscription:
    def __init__(self, status: str):
        self.status = status


# User ORM と同じ形を持つモック
class MockUser:
    def __init__(self, subscription_status: str):
        self.id = 28
        self.uid = "mock-firebase-uid"
        self.email = "test@example.com"
        self.name = "テストユーザー"
        self.stripe_customer_id = "cus_test_123"

        # relationship を再現
        self.subscriptions = [MockSubscription(subscription_status)]


# ===== 認証モック =====

async def mock_get_current_user_free():
    return MockUser(subscription_status="canceled")


async def mock_get_current_user_premium():
    return MockUser(subscription_status="active")


# ===== fixtures =====

@pytest_asyncio.fixture
async def async_client():
    app.dependency_overrides[get_current_user] = mock_get_current_user_free

    async with AsyncClient(
        transport=ASGITransport(app=app),
        base_url="http://test"
    ) as client:
        yield client

    app.dependency_overrides.clear()


@pytest_asyncio.fixture
async def premium_client():
    app.dependency_overrides[get_current_user] = mock_get_current_user_premium
    app.dependency_overrides[get_current_premium_user] = mock_get_current_user_premium

    async with AsyncClient(
        transport=ASGITransport(app=app),
        base_url="http://test"
    ) as client:
        yield client

    app.dependency_overrides.clear()