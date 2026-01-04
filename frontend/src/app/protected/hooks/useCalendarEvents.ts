import { useEffect, useState } from "react";
import { CalendarEvent } from "@/lib/calendar/types";
import { auth } from "@/lib/infra/firebase";

type CalendarEventsState = {
  events: CalendarEvent[];
  isLoading: boolean;
  error: string | null;
};

// JST日付をYYYY-MM-DDにするための補助
function formatJstDate(date: Date) {
  return new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
    .format(date)
    .replaceAll("/", "-");
}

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
        const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL!;
        
        // JSTの「今日」を明示的に作る
        const today = new Date();
        const dates = Array.from({ length: 8 }, (_, i) => {
          const d = new Date(today);
          d.setDate(d.getDate() + i);
          return formatJstDate(d);
        });

        // todayを含む8日分を取得する（8回fetchする）
        const responses = await Promise.all(
          dates.map(async (date) => {
            const res = await fetch(
              `${baseUrl}/calendar/events/${date}`,
              {
                headers: { Authorization: `Bearer ${token}` },
              }
            );
            if (!res.ok) {
              throw new Error(`failed to fetch events: ${date}`);
            }
            return res.json();
          })
        );

         // フラット化
        const flat = responses.flat();

        // 正規化
        const normalized: CalendarEvent[] = flat.map((e: any) => ({
          event_date: e.event_date ?? e.date,
          type: e.type,
          memo: e.memo ?? null,
          id: e.id,
          user_id: e.user_id,
        }));

        // idで重複排除
        const unique = Array.from(
          new Map(normalized.map((e) => [e.id, e])).values()
        );

        setEvents(unique); 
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
