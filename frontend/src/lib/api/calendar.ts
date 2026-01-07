import { CalendarEvent } from "@/lib/calendar/types";

export async function fetchCalendarEvents(
  month: string
): Promise<CalendarEvent[]> {
  const res = await fetch(`/api/calendar?month=${month}`, {
    method: "GET",
    credentials: "include",
  });

  if (!res.ok) {
    console.error("Failed to fetch calendar events");
    return [];
  }

  return res.json();
}
