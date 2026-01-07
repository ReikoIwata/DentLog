"use client";

import { useEffect, useState } from "react";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import { fetchCalendarEventsByDate, deleteCalendarEvent } from "@/lib/api/calendar";
import { CalendarEvent } from "@/lib/calendar/types";
import CommonButton from "@/components/ui/CommonButton";
import BottomNav from "@/components/ui/BottomNav";

export default function ReservationDetailPage() {
  const { id } = useParams<{ id: string }>();
  const params = useSearchParams();
  const router = useRouter();

  const date = params.get("date"); // yyyy-mm-dd
  const [event, setEvent] = useState<CalendarEvent | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!date) return;

    const load = async () => {
      try {
        const events = await fetchCalendarEventsByDate(date);
        const found = events.find((e) => e.id === Number(id));

        if (!found) {
          setError("予定が見つかりません");
          return;
        }

        setEvent(found);
      } catch {
        setError("取得に失敗しました");
      }
    };

    load();
  }, [id, date]);

  const handleDelete = async () => {
    if (!event) return;

    await deleteCalendarEvent(event.id);
    router.push("/protected/reservations/calendar");
  };

  if (error) return <p>{error}</p>;
  if (!event) return <p>読み込み中…</p>;

  return (
    <main style={{ padding: 24 }}>
      <h1>予約詳細</h1>

      <p>種別：{event.type}</p>
      <p>歯科医院：{event.memo ?? "未登録"}</p>
      <p>日時：{new Date(event.event_date).toLocaleString()}</p>

      <CommonButton label="この予定を削除" onClick={handleDelete} />

      <BottomNav />
    </main>
  );
}
