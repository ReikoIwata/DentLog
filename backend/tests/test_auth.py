# backend/tests/test_auth.py
import pytest

# ============
# get_current_user
# ============

@pytest.mark.asyncio
async def test_auth_required_without_token(async_client):
    """
    Authorization ヘッダなし → 401
    """
    res = await async_client.get("/auth/me")
    assert res.status_code == 401


@pytest.mark.asyncio
async def test_auth_success_with_mock(async_client):
    """
    conftest.py で override された mock_get_current_user が使われる
    （Authorization ヘッダは形式だけ必要）
    """
    res = await async_client.get(
        "/auth/me",
        headers={"Authorization": "Bearer dummy-token"}
    )

    assert res.status_code == 200

    body = res.json()
    assert body["id"] == 28


# ============
# get_current_premium_user
# ============

@pytest.mark.asyncio
async def test_premium_denied_for_free_user(async_client):
    """
    無料ユーザー（canceled） → 403
    """
    res = await async_client.post(
        "/advice/ai",
        headers={"Authorization": "Bearer dummy-token"},
        json={"text": "test message"}
    )

    assert res.status_code == 403


@pytest.mark.asyncio
async def test_premium_allowed_for_active_user(premium_client):
    """
    有料ユーザー（active） → 200
    """
    res = await premium_client.post(
        "/advice/ai",
        headers={"Authorization": "Bearer dummy-token"},
        json={"text": "test message"}
    )

    assert res.status_code == 200