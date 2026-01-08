//Frame5:カレンダー機能
"use client";
import { auth } from "@/lib/infra/firebase";
import { useState, useEffect } from "react";
import CommonButton from "@/components/ui/CommonButton";
import BottomNav from "@/components/ui/BottomNav";
import { useRouter } from "next/navigation";
import BigCalendar from "@/components/calendar/BigCalendar";
import { CalendarEvent } from "@/lib/calendar/types";
import { RbcEvent } from "@/lib/calendar/types";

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
        date: any;
        id: number;
        user_id: number;
        event_date: string;
        type: "治療" | "健診";
        title: string;
      };

      let allEvents: BackendEvent[] = [];

      for (let day = 1; day <= daysInMonth; day++) {
        const dateStr = `${year}-${String(month).padStart(2, "0")}-${String(
          day
        ).padStart(2, "0")}`;

        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/calendar/events/${dateStr}`,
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
        date: ev.date,
   }));


      setEvents(formatted);
    };

    fetchMonthEvents();
  }, []);

  const rbcEvents: RbcEvent[] = events.map((e) => {
    const start = new Date(e.date);
    const end = new Date(start.getTime() + 30 * 60 * 1000);

    return {
      title: e.title,
      start,
      end,
      resource: e,
    };
  });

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

      </header>

      <div>
        <BigCalendar events={rbcEvents} onSelectDate={handleSelectDate} />
      </div>
      <nav className="premium-cta">
        <CommonButton
          label="家族のアカウントを追加"
          href="/protected/premium"
        />
      </nav>
      <BottomNav />
    </main>
  );
}
