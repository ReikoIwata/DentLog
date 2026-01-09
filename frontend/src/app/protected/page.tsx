"use client";
import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/infra/firebase";

import BottomNav from "@/components/ui/BottomNav";
import ReminderCard from "@/components/ui/ReminderCard";
import { getAiAdvice } from "@/lib/api/llm";
import { useNextCheckupReminder } from "./hooks/useNextCheckupReminder";
import { useCalendarEvents } from "./hooks/useCalendarEvents";
import CharacterBubble from "@/components/ui/CharacterBubble";

// ✅ 歯ちゃん画像リスト
const TOOTH_IMAGES = [
  "/tooth_character.png",
  "/image/mirror.png",
  "/image/with_mini.png",
  "/image/sleeping.png",
  "/image/note.png",
  "/image/appointment.png",
  "/image/bad.png",
  "/image/floce.png",
  "/image/goot.png",
  "/image/remind.tomorrow.png",
];

export default function HomePage() {
  const router = useRouter();

  // 🔐 ログアウト処理（UI側）
  const handleLogout = async () => {
    await signOut(auth);
    router.replace("/auth/login");
  };

  const { events, isLoading: isEventsLoading } = useCalendarEvents();
  const { message: reminderMessage, isLoading: isReminderLoading } =
    useNextCheckupReminder(events);

  const isLoading = isEventsLoading || isReminderLoading;

  const [showMessage, setShowMessage] = useState(false);
  const [message, setMessage] = useState("SAMPLEメッセージ");
  const [isAnimating, setIsAnimating] = useState(false);
  const [loading, setLoading] = useState(false);

  // ✅ 表示中の歯ちゃん画像
  const [characterImage, setCharacterImage] = useState(TOOTH_IMAGES[0]);

  const pickRandomImage = (current: string) => {
    const candidates = TOOTH_IMAGES.filter((img) => img !== current);
    return candidates[Math.floor(Math.random() * candidates.length)];
  };

  const handleCharacterClick = async () => {
    if (loading) return;
    setLoading(true);

    setShowMessage(true);
    setMessage("歯ちゃんが考え中…🦷💭");

    setCharacterImage((prev) => pickRandomImage(prev));

    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 300);

    try {
      const res = await getAiAdvice();
      setMessage(res.data.message);
    } catch {
      setMessage("今はちょっと考え中みたい…🦷");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      className="
        relative h-screen w-full
        flex flex-col items-center
        overflow-hidden
        bg-[url('/image/tooth_bg_sky.png')]
        bg-cover bg-center bg-no-repeat
      "
    >
      {/* 🔐 ホーム画面専用ログアウトボタン */}
      <button onClick={handleLogout} className="fixed top-2 right-2 z-50 p-2">
        <Image
          src="/icons8-出口-50.png"
          alt="ログアウト"
          width={24}
          height={24}
        />
      </button>

      {/* リマインド */}
      <section className="w-full flex justify-center mt-4 z-10">
        <div className="w-full max-w-md px-14">
          <ReminderCard
            iconPath="/information_icon.png"
            title="Next Check-up"
            description={isLoading ? "読み込み中..." : reminderMessage}
          />
        </div>
      </section>

      {/* キャラクター */}
      <section onClick={handleCharacterClick} role="button">
        <div
          className={`
            relative w-full h-full max-h-[260px]
            flex items-center justify-center
            transition-transform duration-300
            ${isAnimating ? "scale-95 -translate-y-2" : "scale-100 translate-y-0"}
          `}
        >
          <Image
            src={characterImage}
            alt="歯ちゃん"
            width={350}
            height={350}
            priority
            className={`
              transition-opacity duration-300
              ${loading ? "opacity-60" : "opacity-100"}
            `}
          />
        </div>

        {/* セリフ */}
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
        <BottomNav />
      </nav>
    </main>
  );
}
