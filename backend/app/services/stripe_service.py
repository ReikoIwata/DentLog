import stripe
import logging
from app.config import settings

logger = logging.getLogger(__name__)

# システム全体で共通の認証情報（Stripeのシークレットキー）を設定
stripe.api_key = settings.STRIPE_SECRET_KEY

def create_checkout_session(user_id: str, email: str): 
    """
    Stripeホストの決済ページURLを発行する。 
    単なるURL発行だけでなく、決済完了後のWebhook処理で
    「誰の決済か」を特定するための識別子を仕込む役割を持つ。
    """
    try:
        # ユーザーをStripeの決済画面へリダイレクトさせるためのセッションの作成
        checkout_session = stripe.checkout.Session.create(
            payment_method_types=['card'],
            line_items=[
                {
                    'price': settings.STRIPE_PRICE_ID,
                    'quantity': 1,
                },
            ],
            mode='subscription',
            success_url=settings.STRIPE_SUCCESS_URL,
            cancel_url=settings.STRIPE_CANCEL_URL,
            customer_email=email, 
            #Webhookイベント受信時にDBのユーザーと紐付けるための唯一の鍵
            client_reference_id=user_id,
        )
        #ユーザーをStripe決済ページへ誘導するURLを返す
        return checkout_session.url
    
    except Exception as e:
        logger.error(f"❌ Stripeセッション作成失敗 (User: {user_id}): {str(e)}")
        return None