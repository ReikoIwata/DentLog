

# <p align="center">🦷 DentLog</p>

<p align="center">
  <strong>「次の検診、いつだっけ？」をなくして、一生モノの歯を。</strong><br>
  予約の管理から、AIによるお口のアドバイスまでサポートする健診ログアプリ。
</p>


https://github.com/user-attachments/assets/6fbfd73d-d95b-4b4b-abf6-d63e646af76a


https://github.com/user-attachments/assets/236a638e-4c21-4c60-84fa-dc3ad83191b4


✨ 主な機能

🪥 歯ちゃんからのアドバイス (LLM): あなたの症状や状況に合わせて、かわいい「歯ちゃん」がAIで的確なケアアドバイスをくれます。

📅 予約管理カレンダー: 歯科医院の予約を直感的に管理。家族の予定も一目でわかります。

🔔 手厚いリマインド機能: 「1週間前・6〜2日前・前日・当日」と、忘れがちな健診日をホーム画面でお知らせします。

📸 健診データ写真保管: 紙でもらう検診結果を大切に保管できます。

💎 プレミアムプラン (Stripe決済): Stripe連携による安心の決済システム。

🛠 技術スタック

<p align="center">
  <img src="frontend/public/tech-stack.png" width="100%" alt="Tech Stack">
</p>
Frontend: Next.js, TypeScript, Tailwind CSS

Backend: FastAPI (Python), SQLAlchemy, Alembic

AI/LLM: ChatGPT (OpenAI API)

Infrastructure: Docker, PostgreSQL

Payment: Stripe API

🚀 開発者のみなさまへ
.env.example を参考に、ローカル環境用の .env を作成してください。

cp .env.example .env
docker compose up --build
