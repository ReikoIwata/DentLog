export type ReminderMode =
  | "normal"
  | "before7"
  | "before1"
  | "today";

export type CalendarEvent = {
    id: number;
    user_id: number;
    event_date: string; // ISO文字列, event_date ではなく date
    type: "定期健診" | "治療";
    memo?: string | null;
};

// React Big Calendar 用のイベント型
export type RbcEvent = {
  title: string;
  start: Date;
  end: Date;
  resource: CalendarEvent;
};
