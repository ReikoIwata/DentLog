import pytest

@pytest.mark.asyncio
async def test_add_family_forbidden_for_free_user(async_client):
    """
    【ガード確認テスト：非プレミアムユーザー】
    期待値: 403 Forbidden
    理由: statusが 'active' 以外のユーザー（canceledなど）は家族追加ができない仕様のため。
    """
    response = await async_client.post(
        "/family/add",
        json={"name": "テスト家族", "relation_type": "その他"}
    )
    
    # 403が返ってくれば、バックエンドのガード(Depends)が正常に機能している証拠
    assert response.status_code == 403
    assert response.json()["detail"] == "Premium subscription required for this feature"

@pytest.mark.asyncio
async def test_add_family_success_for_premium_user(premium_client):
    """
    【ガード確認テスト：有料ユーザー】
    期待値: 403 ではないこと
    理由: statusが 'active' であれば、権限チェックを通過してDB処理まで進めるため。
    """
    response = await premium_client.post(
        "/family/add",
        json={"name": "テストプレミアム家族", "relation_type": "その他"}
    )
    
    # 403（拒否）でなければ、ガードを突破してDB層まで到達していると判断
    assert response.status_code != 403