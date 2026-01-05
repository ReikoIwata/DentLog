"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import BigCalendar from "@/components/calendar/BigCalendar";
import { CalendarEvent } from "@/lib/calendar/types";

export default function CalendarPage() {
  const router = useRouter();
  const [events, setEvents] = useState<CalendarEvent[]>([]);

  const fetchEvents = async () => {
    const res = await fetch("/api/calendar_events", {
      credentials: "include",
    });
    const data = await res.json();
    setEvents(data);
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleSelectDate = (date: Date) => {
    // UTC → JST に補正
    const jstDate = new Date(date.getTime() + 9 * 60 * 60 * 1000);

    const y = jstDate.getFullYear();
    const m = String(jstDate.getMonth() + 1).padStart(2, "0");
    const d = String(jstDate.getDate()).padStart(2, "0");

    console.log("raw:", date.toISOString());
    console.log("jst:", jstDate.toISOString());
    console.log("formatted:", `${y}-${m}-${d}`);

    router.push(`/protected/reservations/time?date=${y}-${m}-${d}`);
  };

  return <BigCalendar events={events} onSelectDate={handleSelectDate} />;
}
