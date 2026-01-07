import stripe
from app.config import settings

# Stripeのシークレットキーを設定
stripe.api_key = settings.STRIPE_SECRET_KEY

# 引数名を「email」に変更
def create_checkout_session(user_id: str, email: str): 
    try:
        # 決済セッションの作成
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
            customer_email=email, # ここも修正した変数名に合わせる
            client_reference_id=user_id,
        )
        return checkout_session.url
    except Exception as e:
        print(f"Stripe Error: {e}")
        return None