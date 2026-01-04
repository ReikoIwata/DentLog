import { useEffect, useState } from "react";
import { CalendarEvent } from "@/lib/calendar/types";
import { auth } from "@/lib/infra/firebase";

type CalendarEventsState = {
  events: CalendarEvent[];
  isLoading: boolean;
  error: string | null;
};

export function useCalendarEvents(): CalendarEventsState {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const user = auth.currentUser;
        if (!user) return;

        const token = await user.getIdToken();

        const today = new Date().toISOString().slice(0, 10);

        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/calendar/events/${today}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!res.ok) {
          throw new Error("failed to fetch calendar events");
        }

        const data = await res.json();
        console.log("calendar events:", data);

        const normalizedEvents: CalendarEvent[] = data.map((e: any) => ({
          event_date: e.date, 
          type: e.type,
          memo: e.memo,
          id: e.id,
          user_id: e.user_id,
        }));

        setEvents(normalizedEvents); 
      } catch (e) {
        setError("カレンダー取得に失敗しました");
      } finally {
        setIsLoading(false);
      }
    };

    fetchEvents();
  }, []);

  return { events, isLoading, error };
}
