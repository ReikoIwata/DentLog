//Frame5:カレンダー機能
"use client";
// import Link from "next/link";
import { auth } from "@/lib/infra/firebase";
import { useState, useEffect } from "react";
import CommonButton from "@/components/ui/CommonButton";
import BottomNav from "@/components/ui/BottomNav";
import { useRouter } from "next/navigation";
import BigCalendar from "@/components/calendar/BigCalendar";
import { CalendarEvent } from "@/lib/calendar/types";
import { RbcEvent } from "@/lib/calendar/types";
//import { mockEvents } from "@/lib/calendar/mock";

export default function ReservationCalendarPage() {
  const router = useRouter();

  const [events, setEvents] = useState<CalendarEvent[]>([]);

  useEffect(() => {
    const fetchMonthEvents = async () => {
      const token = await auth.currentUser?.getIdToken();

      const year = 2026;
      const month = 1; // 1月

      const daysInMonth = new Date(year, month, 0).getDate();
      type BackendEvent = {
        id: number;
        user_id: number;
        event_date: string;
        type: "治療" | "定期健診";
        title: string;
      };

      let allEvents: BackendEvent[] = [];

      for (let day = 1; day <= daysInMonth; day++) {
        const dateStr = `${year}-${String(month).padStart(2, "0")}-${String(
          day
        ).padStart(2, "0")}`;

        const res = await fetch(
          `http://localhost:8000/calendar/events/${dateStr}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        if (!res.ok) continue;

        const data = await res.json();
        allEvents = [...allEvents, ...data];
      }

      const formatted = allEvents.map((ev) => ({
        id: ev.id,
        user_id: ev.user_id,
        type: ev.type,
        title: ev.title ?? ev.type,
        event_date: ev.event_date, // ← ISO文字列のまま渡す
      }));

      setEvents(formatted);
    };

    fetchMonthEvents();
  }, []);

  const rbcEvents: RbcEvent[] = events.map((e) => {
    const start = new Date(e.event_date);
    const end = new Date(start.getTime() + 30 * 60 * 1000);

    return {
      title: e.title,
      start,
      end,
      resource: e,
    };
  });

  console.log("親で作った rbcEvents:", rbcEvents);

  const handleSelectDate = (date: Date) => {
    const ymd = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0"),
    ].join("-");

    router.push(`/protected/reservations/time?date=${ymd}`);
  };

  return (
    <main>
      <header>
        <h1>カレンダー</h1>
      </header>

      <div>
        <BigCalendar events={rbcEvents} onSelectDate={handleSelectDate} />
      </div>
      <nav className="premium-cta">
        <p>※プレミアム会員限定機能</p>
        <CommonButton
          label="家族のアカウントを追加"
          href="/protected/premium"
        />
      </nav>
      <BottomNav />
    </main>
  );
}
