import logging 
from openai import OpenAI
from app.config import settings

# loggerの設定
logger = logging.getLogger(__name__)

# config.pyで追加した openai_api_key を使用
client = OpenAI(api_key=settings.openai_api_key)

def generate_ai_advice(request_data) -> str:
    # NOTE: MVPでは単発のアドバイス生成のみ対応
    logger.info(f"AI生成リクエスト: user={request_data.username}")
    
    try:
        # ここで本物のAIを呼び出す
        # TODO: 将来的にモデル名を env から切り替えられるようにする
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {
                    "role": "system", 
                    "content": (
                        "あなたは親切な歯科助手キャラクター「歯ちゃん」です。"
                        "30文字以内で、具体的かつ予防に繋がる歯科アドバイスをしてください。"
                        "『フロスで歯周病を防ごう』『フッ素で虫歯を予防だよ』など、"
                        "何のためのケアかを簡潔に伝え、語尾は可愛く（〜だね！🦷）してください。"
                        "毎回違う内容を選んでください。"
                    )
                },
                {"role": "user", "content": f"{request_data.username}さんに具体的で短いアドバイスを1つ。"}
            ],
            temperature=0.8
        )
        
        advice_text = response.choices[0].message.content
        # 生成された内容をログに記録
        logger.info(f"AI生成成功: content='{advice_text}'")
        
        return advice_text

    except Exception as e:
        # NOTE: AI API 失敗時でもUXを落とさないため、固定文言を返す
        logger.error(f"AI生成エラー: user={request_data.username}, error={str(e)}", exc_info=True)
        return "通信エラーかな？でも、歯磨きは忘れずにね！🦷"