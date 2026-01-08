//Frame3:ホーム画面
"use client";
import { useState } from "react";
import Image from "next/image";
import BottomNav from "@/components/ui/BottomNav";
import ReminderCard from "@/components/ui/ReminderCard";
import { getAiAdvice } from "@/lib/api/llm";
import { useNextCheckupReminder } from "./hooks/useNextCheckupReminder";
import { useCalendarEvents } from "./hooks/useCalendarEvents";
import CharacterBubble from "@/components/ui/CharacterBubble";

export default function HomePage() {
  // リマインド
  const { events, isLoading: isEventsLoading } = useCalendarEvents();
  const { message: reminderMessage, isLoading: isReminderLoading } =
    useNextCheckupReminder(events);

  const isLoading = isEventsLoading || isReminderLoading;

  // カードを表示するかどうかのフラグ
  const [showMessage, setShowMessage] = useState(false);
  // LLMからの返答を想定したメッセージ
  const [message, setMessage] = useState("SAMPLEメッセージ");
  const [isAnimating, setIsAnimating] = useState(false);
  const [loading, setLoading] = useState(false);
  const handleCharacterClick = async () => {
    if (loading) return; // ← 連打防止
    setLoading(true);
    // 表示は必ずON（トグルしない）
    setShowMessage(true);

    // 先にローディング文言を入れる
    setMessage("歯ちゃんが考え中…🦷💭");

    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 300);

    try {
      const res = await getAiAdvice();
      setMessage(res.data.message);
    } catch (error) {
      setMessage("今はちょっと考え中みたい…🦷");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      className="relative min-h-screen w-full flex flex-col items-center overflow-hidden
  bg-[url('/kirag21.png')] bg-cover bg-center bg-no-repeat"
    >
      {/*リマインドセクション */}
      <section className="w-full flex justify-center mt-4 z-10">
        <div className="w-full max-w-md px-14">
          <ReminderCard
            iconPath="/information_icon.png"
            title="Next Check-up"
            description={isLoading ? "読み込み中..." : reminderMessage}
          />
        </div>
      </section>
      {/*キャラクター表示 */}
      <section onClick={handleCharacterClick} role="button">
        <div
          className={`
      relative w-full h-full max-h-[240px]
      flex items-center justify-center
      transition-transform duration-300
      ${isAnimating ? "scale-95 -translate-y-2" : "scale-100 translate-y-0"}
    `}
        >
          <Image
            src="/tooth_character.png"
            alt="中央キャラクター"
            width={350}
            height={350}
            priority
            className={`
              transition-opacity duration-300
              ${loading ? "opacity-60" : "opacity-100"}
            `}
          />
        </div>

        {/* 歯ちゃんセリフセクション*/}

        {showMessage && (
          <div className="w-full flex justify-center animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="w-full max-w-md px-6">
              <CharacterBubble
                title="歯ちゃんからのメッセージ"
                message={message}
              />
            </div>
          </div>
        )}
      </section>

      <nav>
        {/* 共通ナビゲーション */}
        <BottomNav />
      </nav>
    </main>
  );
}
