import firebase_admin
from firebase_admin import credentials, auth
from app.config import settings


def initialize_firebase() -> None:
    """
    Firebase Admin SDK を初期化する
    - 二重初期化を防止
    - GOOGLE_APPLICATION_CREDENTIALS を使用
    """
    if firebase_admin._apps:
        return
    
    # 環境変数 GOOGLE_APPLICATION_CREDENTIALS に書いてあるJSONを読みに行く
    cred = credentials.ApplicationDefault()

    firebase_admin.initialize_app(
        cred,
        {
            "projectId": settings.firebase_project_id,
        },
    )


def verify_firebase_token(id_token: str) -> dict:
    """
    Firebase ID Token を検証する

    :param id_token: Authorization ヘッダから取得した JWT
    :return: デコード済みトークン（uid, email などを含む）
    :raises: firebase_admin.auth.InvalidIdTokenError など
    """
    # JWT を分解.発行元が 同じ Firebase プロジェクトか確認
    decoded_token = auth.verify_id_token(id_token)
    return decoded_token