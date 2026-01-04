export type ReminderMode =
  | "normal"
  | "before7"
  | "before1"
  | "today";

export type CalendarEvent = {
    // id: number;
    // user_id: string;
    event_date: string; // ISO文字列, event_date ではなく date
    // type: string;
    // memo?: string | null;
};

