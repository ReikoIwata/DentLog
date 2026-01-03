export type ReminderMode =
  | "normal"
  | "before7"
  | "before1"
  | "today";

export type CalendarEvent = {
  event_date: string; // ISO文字列
};

