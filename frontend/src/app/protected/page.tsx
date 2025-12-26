//Frame3:ホーム画面
"use client";

import Image from "next/image";
import BottomNav from "@/components/ui/BottomNav";
import ReminderCard from "@/components/ui/ReminderCard";

export default function HomePage() {
  return (
    <main className="relative min-h-screen w-full pb-24 flex flex-col items-center overflow-x-hidden">
      {/*リマインドセクション */}
      <section className="w-full px-6 mt-4 space-y-4">
        <ReminderCard
          iconPath="/information_icon.png"
          title="Next Chk-up"
          description="3か月に一度の定期健診の時期です"
        />
      </section>
      {/*キャラクター表示 */}
      <section>
        <div>
          <Image
            src="/tooth_character.png"
            alt="中央キャラクター"
            width={420}
            height={420}
            style={{ height: "auto" }} // アスペクト比を維持するための指定
            priority
          />
        </div>
      </section>

      <section>
        <div>
          <p>リマインド</p>
        </div>
      </section>
      <nav>
        {/* 共通ナビゲーション */}
        <BottomNav />
      </nav>
    </main>
  );
}
