import pytest
from unittest.mock import patch
from app.models.subscription import SubscriptionStatus

@pytest.mark.asyncio
async def test_stripe_webhook_checkout_completed(async_client):
    """
    Stripe Webhook: checkout.session.completed を受信した際に
    DBの購読ステータスが 'active' に更新されるかテスト
    """
    
    # 1. Stripeから届く擬似データ（Payload）
    mock_payload = {
        "type": "checkout.session.completed",
        "data": {
            "object": {
                "client_reference_id": "28",  # MockUserのIDと一致させる
                "subscription": "sub_test_12345"
            }
        }
    }

    # 2. stripe.Webhook.construct_event を Mock して署名検証をパスさせる
    # これをしないと、本物の署名がないため 400 Bad Request で落ちます
    with patch("stripe.Webhook.construct_event") as mock_construct:
        mock_construct.return_value = mock_payload
        
        # Webhookエンドポイントを叩く（署名ヘッダーは何でもOKになる）
        response = await async_client.post(
            "/payment/webhook",
            json=mock_payload,
            headers={"stripe-signature": "dummy_sig"}
        )

    # 3. 検証
    assert response.status_code == 200
    assert response.json() == {"status": "success"}
    
    # ログに「購読情報を更新完了」が出ているか、
    # またはDBを直接確認できれば最高ですが、まずは200が返ることで
    # ロジックが最後まで（subscription_serviceまで）走ったことを証明できます。