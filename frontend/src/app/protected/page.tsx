"use client";
import { useEffect, useState } from "react";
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

  // 🦷 ガイド（レビュー用：毎回5秒表示）
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => {
    setShowGuide(true);
    const timer = setTimeout(() => {
      setShowGuide(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  // 🔐 ログアウト
  const handleLogout = async () => {
    await signOut(auth);
    router.replace("/auth/login");
  };

  const { events, isLoading: isEventsLoading } = useCalendarEvents();
  const { message: reminderMessage, isLoading: isReminderLoading } =
    useNextCheckupReminder(events);

  const isLoading = isEventsLoading || isReminderLoading;

  const [showMessage, setShowMessage] = useState(false);
  const [message, setMessage] = useState("");
  const [isAnimating, setIsAnimating] = useState(false);
  const [loading, setLoading] = useState(false);

  const [characterImage, setCharacterImage] = useState(TOOTH_IMAGES[0]);

  const pickRandomImage = (current: string) => {
    const candidates = TOOTH_IMAGES.filter((img) => img !== current);
    return candidates[Math.floor(Math.random() * candidates.length)];
  };

  const handleCharacterClick = async () => {
    if (loading) return;

    // 👇 歯ちゃんをタップしたらガイドを即消す
    if (showGuide) {
      setShowGuide(false);
    }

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
    <main className="relative h-screen w-full flex flex-col items-center overflow-hidden bg-[url('/image/tooth_bg_sky.png')] bg-cover bg-center">
      {/* ログアウト */}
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
      <section>
        <div
          onClick={!loading ? handleCharacterClick : undefined}
          role="button"
          className={`
            relative w-full h-full max-h-[260px]
            flex items-center justify-center
            transition-all duration-300
            ${
              loading
                ? "pointer-events-none cursor-wait filter brightness-90 saturate-75"
                : "cursor-pointer"
            }
            ${isAnimating ? "scale-95 -translate-y-2" : ""}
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
              ${loading ? "opacity-90" : "opacity-100"}
            `}
          />
        </div>
      </section>

      {/* 🦷 ガイド（四角） */}
      {showGuide && (
        <div className="w-full flex justify-center mt-2">
          <div
            className="
              bg-yellow-100
              border border-yellow-400
              text-yellow-900
              rounded-lg
              px-4 py-3
              text-sm
              shadow-md
            "
          >
            🦷 歯ちゃんをタップしてみてね
            <br />
            ワンポイントアドバイスをお話しするよ
          </div>
        </div>
      )}

      {/* 💬 LLM吹き出し */}
      {showMessage && !showGuide && (
        <div className="w-full flex justify-center mt-2">
          <CharacterBubble message={message} />
        </div>
      )}

      <nav>
        <BottomNav />
      </nav>
    </main>
  );
}
