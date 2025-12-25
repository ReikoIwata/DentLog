import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <main>
      <header>
        <h1>Frame3：LLM画面</h1>
      </header>

      <section>
        <p>Today</p>
        <div>
          <Image
            src="/tooth_character.jpg"
            alt="中央キャラクター"
            width={200}
            height={200}
            style={{ height: "auto" }} // アスペクト比を維持するための指定
          />
        </div>
      </section>

      <section>
        <div>
          <p>リマインド</p>
        </div>
      </section>

      <hr />
      <nav>
        <Link href="/protected">
          <button type="button">🏠 ホーム</button>
        </Link>
        <Link href="/protected/reservations/calendar">
          <button type="button">📅 カレンダー</button>
        </Link>
        <Link href="/protected/documents">
          <button type="button">📷 記録</button>
        </Link>
      </nav>
    </main>
  );
}
