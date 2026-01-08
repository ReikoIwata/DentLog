"use client";

import { createCalendarEvent } from "@/lib/api/calendar";
import { useState,useEffect } from "react";
import { useSearchParams} from "next/navigation";
import CommonButton from "@/components/ui/CommonButton";
import BottomNav from "@/components/ui/BottomNav";
import CommonInput from "@/components/ui/CommonInput";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { auth } from "@/lib/infra/firebase";


type EventType = "治療" | "健診" | null;

const CHARACTER_NORMAL = "/tooth_whichi.png";
const CHARACTER_SUCCESS = "/tooth_success.png";
const LIGHT_GREEN = "#7DD3C0";

export default function ReservationTimePage() {
  const params = useSearchParams();


  // ===== URL から日付取得 =====
  const date = params.get("date"); // yyyy-mm-dd
  if (!date) {
    return <p>日付が取得できませんでした</p>;
  }

  // ===== state =====
  const [title, setTitle] = useState("");
  const [eventType, setEventType] = useState<EventType>(null);
  const [hour, setHour] = useState(10);
  const [minute, setMinute] = useState(0);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // ===== 登録処理 =====
  const handleSubmit = async () => {
    if (!eventType) {
      setErrorMessage("治療か健診を選択してください");
      return;
    }
    if (!title.trim()) {
  setErrorMessage("病院名を入力してください");
  return;
}


    setIsSubmitting(true);
    setErrorMessage(null);

      const eventDateTime = `${date}T${String(hour).padStart(2, "0")}:${String(
        minute
      ).padStart(2, "0")}:00+09:00`;

      try {
      await createCalendarEvent({
        type: eventType,
        title, //DBと型を合わせる
        date: eventDateTime,
        // memo: null, FIXME: memo削除
      });

       setIsSuccess(true);
    } catch (e: any) {
      if (e?.message === "unauthorized") {
        setErrorMessage("ログインが必要です");
      } else if (e?.message === "validation") {
        setErrorMessage("入力内容に誤りがあります");
      } else {
        setErrorMessage("登録に失敗しました。もう一度お試しください");
      }
    } finally {
      setIsSubmitting(false);
    }
  };


  // ===== 時刻表示用 =====
  const [year, month, day] = date.split("-");
  const timeAdjustButtonStyle = {
    backgroundColor: LIGHT_GREEN,
    border: "none",
    borderRadius: "8px",
    padding: "12px 24px", // 字のまわりの薄緑の部分を増やす
    margin: "4px",
    fontSize: "1rem",
    cursor: "pointer",
    minWidth: "80px"
  };

  const [events, setEvents] = useState<any[]>([]);

  // 時間フォーマット関数（追加）
  const formatTime = (iso: string) => {
    const d = new Date(iso);
    const hh = d.getHours().toString().padStart(2, "0");
    const mm = d.getMinutes().toString().padStart(2, "0");
    return `${hh}:${mm}`;
  };

  useEffect(() => {
    if (!date) return;

    const fetchEvent = async () => {
      const token = await auth.currentUser?.getIdToken();

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/calendar/events/${date}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        console.error("API error:", res.status);
        return;
      }

      const data = await res.json();
      console.log("event data:", data);
      setEvents(data);
    };

    fetchEvent();
  }, [date]);

  useEffect(() => {
    if (!date) return;

    const fetchEvent = async () => {
      const token = await auth.currentUser?.getIdToken();

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/calendar/events/${date}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        console.error("API error:", res.status);
        return;
      }

      const data = await res.json();
      console.log("event data:", data);
      setEvents(data);
    };

    fetchEvent();
  }, [date]);

  return (
    <main className="reservation-time-page">

    {/* ===== デフォルト歯ちゃん ===== */}
    <div style={{ 
      display: "flex", 
      flexDirection: "column", 
      alignItems: "center", //  中央配置
      position: "relative",
      marginTop: "20px" }}>
        <img
          src={isSuccess ? CHARACTER_SUCCESS : CHARACTER_NORMAL}
          alt="歯のキャラクター"
          style={{ 
          width: 180, 
          position: "relative",
          zIndex: 1,         //  背面に配置
          marginBottom: "-30px" //  下20%をテキストと重ねて隠す
             }}
        />
      </div>
      
     {!isSuccess ? (
        <h1 style={{ textAlign: "center" }}>
          治療か健診を選んで時間を登録してね🦷
        </h1>
      ) : (

      <h1 style={{ textAlign: "center", color: "#2f9e44" }}>
          {Number(month)}月{Number(day)}日 {hour}時{minute}分から「{title}」での
          {eventType}の予定を登録しました🦷
        </h1>
      )}

      <p style={{ textAlign: "center", marginTop: 8 }}>
        {Number(month)}月{Number(day)}日の予定
      </p>

      {/* ===== 治療か健診の選択 ===== */}
      {!isSuccess && (
        <section style={{ display: "flex", justifyContent: "center", gap: 16 }}>
          <CircleButton
            label="治療"
            color="#ff6b6b"
            selected={eventType === "治療"}
            onClick={() => setEventType("治療")}
          />
          <CircleButton
            label="健診"
            color="#4dabf7"
            selected={eventType === "健診"}
            onClick={() => setEventType("健診")}
          />
        </section>
      )}
      
      {/* ===== 時刻選択 ===== */}
       {!isSuccess && (
        <section style={{ textAlign: "center", marginTop: 24 }}>
          <h2>時間</h2>
          <div style={{ fontSize: "2.5rem", marginBottom: 8 }}>
            {String(hour).padStart(2, "0")}:
            {String(minute).padStart(2, "0")}
          </div>

          <div>
            <button style={timeAdjustButtonStyle} onClick={() => setHour((h) => (h + 1) % 24)}>▲ 時</button>
            <button style={timeAdjustButtonStyle} onClick={() => setMinute((m) => (m + 5) % 60)}>▲ 分</button>
          </div>
          <div>
            <button style={timeAdjustButtonStyle} onClick={() => setHour((h) => (h + 23) % 24)}>▼ 時</button>
            <button style={timeAdjustButtonStyle} onClick={() => setMinute((m) => (m + 55) % 60)}>▼ 分</button>
          </div>
        </section>
      )}
      
      {/* ===== 歯科医院名入力 ===== */}
      {!isSuccess && (
        <section style={{ marginTop: 24 }}>
           <p style={{ textAlign: "center", marginBottom: 8 }}>
           🦷予約している歯科医院名を入力してね🦷✨
           </p>
           <div
           style={{
            display: "flex",
            justifyContent: "center", // ← 横中央
            }}
          >
       <div style={{ width: "100%", maxWidth: 320 }}>
       <CommonInput
         type="text"
         value={title}
         placeholder="〇〇歯科クリニック"
         onChange={(e) => setTitle(e.target.value)}
        />
        </div>
        </div>
        </section>
      )}


      {/* === エラー === */}
     {errorMessage && (
        <p style={{ color: "#e03131", textAlign: "center", marginTop: 16 }}>
          {errorMessage}
        </p>
      )}

      {/* ===== 登録ボタン ===== */}
      {!isSuccess && (
        <section style={{ marginTop: 24 }}>
          <CommonButton
            label={isSubmitting ? "登録中…" : "登録OK"}
            onClick={handleSubmit}
            disabled={isSubmitting}
          />
        </section>
      )}
      
      {/* ===== 共通ナビ ===== */}
      <BottomNav />
    </main>
  );
}

/* ===== 丸ボタン ===== */
function CircleButton({
  label,
  color,
  selected,
  onClick,
}: {
  label: string;
  color: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        width: 96,
        height: 96,
        borderRadius: "50%",
        backgroundColor: selected ? color : "#eee",
        color: selected ? "#fff" : "#999",
        border: "none",
        fontSize: 18,
        fontWeight: "bold",
      }}
    >
      {label}
    </button>
  );
}