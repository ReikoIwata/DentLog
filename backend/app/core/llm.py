import logging
import random
from openai import AsyncOpenAI #非同期版
from app.config import settings
import time

# loggerの設定
logger = logging.getLogger(__name__)

# OpenAI クライアント
client = AsyncOpenAI(api_key=settings.openai_api_key)

# ===== テーマ定義（topic + よくある誤解） =====
TOPICS = [
    {
        "topic": "歯磨きのタイミング",
        "misconception": "朝だけ磨けば十分と思われがち"
    },
    {
        "topic": "フロスの大切さ",
        "misconception": "歯磨きだけで汚れは全部落ちると思われがち"
    },
    {
        "topic": "間食と虫歯",
        "misconception": "甘い物を少量なら何回食べても大丈夫と思われがち"
    },
    {
        "topic": "寝る前のケア",
        "misconception": "眠い日は歯磨きを省いても問題ないと思われがち"
    },
    {
        "topic": "定期検診の意味",
        "misconception": "痛くなってから歯医者に行けばいいと思われがち"
    },
]

async def generate_ai_advice(request_data) -> str:
    start_time = time.perf_counter() # 計測開始
    logger.info(f"AI生成開始: user={request_data.username}")

    """
    歯科アドバイスを1つ生成する
    - MVPでは単発生成のみ
    - 失敗時は固定メッセージを返す
    """
    logger.info(f"AI生成リクエスト: user={request_data.username}")

    # topic をランダム選択
    selected = random.choice(TOPICS)
    topic = selected["topic"]
    misconception = selected["misconception"]

    try:
        system_prompt = f"""
あなたは予防歯科のキャラクター「歯ちゃん」です。

以下の条件を守って、今日のワンポイント歯科アドバイスを作ってください。

【基本ルール】
・30〜50文字
・やさしく、子どもにも伝わる表現
・説教くさくしない
・語尾は可愛く（〜だね！🦷）
・医学的に正しい内容

【内容ルール】
以下のうち【1つ以上】を自然に含めてください。
・よくある歯科の誤解をやさしく正す
・今日すぐできる予防行動
・放置すると起こりやすい将来リスク

【テーマ】
「{topic}」

【参考（使っても使わなくてもOK）】
よくある誤解例：
「{misconception}」

※毎回少し表現を変え、同じ文にならないよう工夫してください。
"""

        user_prompt = (
            f"{request_data.username}さんに向けて、"
            "今日のワンポイント予防歯科アドバイスを1つ教えてください。"
        )

        response = await client.chat.completions.create(
            model="gpt-4o-mini", #TODO:モデルの変更の可能性
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt},
            ],
            temperature=0.8,
            max_tokens=150 # ストッパーとして追加
        )

        advice_text = response.choices[0].message.content.strip()
        
        end_time = time.perf_counter()
        logger.info(
            f"AI生成成功: ({end_time - start_time:.2f}秒⌛) topic={topic}, content='{advice_text}'"
        )

        return advice_text

    except Exception as e:
        # NOTE: AI API失敗時もUXを落とさない
        logger.error(
            f"AI生成エラー: user={request_data.username}, error={str(e)}",
            exc_info=True
        )
        return "通信エラーかな？でも、寝る前の歯磨きは忘れずにね！🦷"