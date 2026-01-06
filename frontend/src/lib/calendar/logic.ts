import { CalendarEvent, ReminderMode } from "./types";

export function getNextCheckupReminder(
  events: CalendarEvent[],
  today: Date
): {
  mode: ReminderMode;
  dateText: string | null;
  type: CalendarEvent["type"] | null; // 治療もリマインドする
} {
  const baseDate = new Date(today);
  baseDate.setHours(0, 0, 0, 0);

  const futureEvents = events.filter(
    (e) => new Date(e.event_date).getTime() >= baseDate.getTime()
  );

  if (!futureEvents.length) {
    return { mode: "normal", dateText: null, type: null };
  }

  const sorted = futureEvents.sort(
    (a, b) =>
      new Date(a.event_date).getTime() -
      new Date(b.event_date).getTime()
  );

  const next = sorted[0];
  const eventDate = new Date(next.event_date);
  eventDate.setHours(0, 0, 0, 0);

  const diffDays =
    (eventDate.getTime() - baseDate.getTime()) /
    (1000 * 60 * 60 * 24);

  if (diffDays === 7)
    return { mode: "before7", dateText: null, type: next.type };
  if (diffDays === 1)
    return { mode: "before1", dateText: null, type: next.type };
  if (diffDays === 0)
    return { mode: "today", dateText: null, type: next.type };

  return {
    mode: "normal",
    dateText: `${eventDate.getMonth() + 1}月${eventDate.getDate()}日`,
    type: next.type,
  };
}
