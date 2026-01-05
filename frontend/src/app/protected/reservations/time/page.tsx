//Frame7:カレンダーへの予定登録
"use client";
import { useState } from "react";
import CommonButton from "@/components/ui/CommonButton";
import { useSearchParams, useRouter } from "next/navigation";
import BottomNav from "@/components/ui/BottomNav";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { createCalendarEvent } from "@/lib/api/calendar";

type EventType = "治療" | "定期健診" | null;

export default function ReservationTimePage() {
  const params = useSearchParams();
  const router = useRouter();

  //  URL から日付取得
  const date = params.get("date"); // yyyy-mm-dd
  if (!date) {
    return <p>日付が取得できませんでした</p>;
  }

  // state
  const [eventType, setEventType] = useState<EventType>(null);
  const [hour, setHour] = useState(10);
  const [minute, setMinute] = useState(0);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // 登録処理
  const handleSubmit = async () => {
    if (!eventType) {
      setErrorMessage("治療か健診を選択してください");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const eventDateTime = `${date}T${String(hour).padStart(2, "0")}:${String(
        minute
      ).padStart(2, "0")}:00+09:00`;

      await createCalendarEvent({
        type: eventType,
        date: eventDateTime,
        memo: null,
      });

      setSuccessMessage(
        `${date} ${hour}時${minute}分から${eventType}の予定を登録しました🦷`
      );

      // 成功後に confirm へ進めたい場合はここ
      // router.push("/protected/reservations/confirm");
    } catch (e) {
      if (e instanceof Error) {
      if (e.message === "unauthorized") {
        setErrorMessage("ログインが必要です");
      } else if (e.message === "validation") {
        setErrorMessage("入力内容に誤りがあります");
      } else {
        setErrorMessage("登録に失敗しました。もう一度お試しください");
      }
    } else {
      setErrorMessage("登録に失敗しました。もう一度お試しください");
    }
  } finally {
    setIsSubmitting(false);
  }
};


  // 表示用
  const [year, month, day] = date.split("-");

  return (
    <main className="reservation-time-page">
      <h1>治療か健診を選んで時間を登録してね🦷</h1>

      <p>
        {Number(month)}月{Number(day)}日の予定
      </p>

      {/* ===== 種別選択 ===== */}
      <section>
        <button
          onClick={() => setEventType("治療")}
          style={{
            backgroundColor: eventType === "治療" ? "#ff6b6b" : "#eee",
            color: eventType === "治療" ? "#fff" : "#999",
            marginRight: 8,
          }}
        >
          治療
        </button>

        <button
          onClick={() => setEventType("定期健診")}
          style={{
            backgroundColor: eventType === "定期健診" ? "#4dabf7" : "#eee",
            color: eventType === "定期健診" ? "#fff" : "#999",
          }}
        >
          健診
        </button>
      </section>

      {/* ===== 時刻選択 ===== */}
      <section style={{ marginTop: 24 }}>
        <h2>時間</h2>
        <div style={{ fontSize: "2rem" }}>
          {String(hour).padStart(2, "0")}:
          {String(minute).padStart(2, "0")}
        </div>

        <div>
          <button onClick={() => setHour((h) => (h + 1) % 24)}>▲ 時</button>
          <button onClick={() => setMinute((m) => (m + 5) % 60)}>
            ▲ 分
          </button>
        </div>

        <div>
          <button onClick={() => setHour((h) => (h + 23) % 24)}>▼ 時</button>
          <button onClick={() => setMinute((m) => (m + 55) % 60)}>
            ▼ 分
          </button>
        </div>
      </section>

      {/* ===== メッセージ ===== */}
      {successMessage && (
        <p style={{ color: "#2f9e44", marginTop: 16 }}>{successMessage}</p>
      )}
      {errorMessage && (
        <p style={{ color: "#e03131", marginTop: 16 }}>{errorMessage}</p>
      )}

      {/* ===== 登録ボタン ===== */}
      <section style={{ marginTop: 24 }}>
        <CommonButton
          label={isSubmitting ? "登録中…" : "予約する"}
          onClick={handleSubmit}
          disabled={isSubmitting}
        />
      </section>

      {/* ===== 共通ナビ ===== */}
      <BottomNav />
    </main>
  );
}
