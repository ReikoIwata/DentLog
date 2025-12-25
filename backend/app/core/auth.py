# app/core/auth.py

from firebase_admin import auth
from firebase_admin.exceptions import FirebaseError


class FirebaseAuthError(Exception):
    """Firebase認証関連の独自例外"""
    pass


def verify_firebase_token(id_token: str) -> dict:
    """
    Firebase ID Token を検証して、デコード済みトークンを返す

    :param id_token: Authorizationヘッダから取得したJWT（Bearerを除いたもの）
    :return: decoded token (dict)
    :raises FirebaseAuthError: トークン不正・期限切れなど
    """
    try:
        decoded_token = auth.verify_id_token(id_token)
        return decoded_token

    except ValueError:
        # トークンが空・形式不正
        raise FirebaseAuthError("Invalid Firebase ID token format")

    except auth.ExpiredIdTokenError:
        raise FirebaseAuthError("Firebase ID token has expired")

    except auth.InvalidIdTokenError:
        raise FirebaseAuthError("Invalid Firebase ID token")

    except FirebaseError as e:
        # Firebase SDK 側のエラー
        raise FirebaseAuthError(f"Firebase error: {str(e)}")

    except Exception as e:
        # 想定外
        raise FirebaseAuthError(f"Unexpected auth error: {str(e)}")