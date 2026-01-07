"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { auth } from "@/lib/infra/firebase";
import BottomNav from "@/components/ui/BottomNav";

export default function ReservationTimePage() {
  const params = useSearchParams();
  const date = params.get("date");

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

      const res = await fetch(`http://localhost:8000/calendar/events/${date}`, {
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
      <section className="reservation-time-content">
        <h1 className="title">予約時間の選択</h1>

        <p className="date-text">
          {date ? `${date} の予定` : "日付が選択されていません"}
        </p>

        <div>
          <h2>この日の予約一覧</h2>
          {events.length === 0 && <p>予約はありません</p>}
          {events.map((ev, index) => (
            <p key={index}>
              {ev.type}（{formatTime(ev.event_date)}）
            </p>
          ))}
        </div>

        <div className="placeholder">
          時間選択 △▽ UI（この後、実装いたします）
        </div>
      </section>

      <BottomNav />
    </main>
  );
}
