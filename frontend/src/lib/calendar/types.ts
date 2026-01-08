export type ReminderMode = "normal" | "before7" | "before1" | "today";

export const typeLabel = {
  治療: "治療",
  健診: "健診",
} as const;

export type CalendarEvent = {
  id: number;
  user_id: number;
  date: string; // ISO文字列, event_date ではなく date
  type: "治療" | "健診";
  title: string;
};

// React Big Calendar 用のイベント型
export type RbcEvent = {
  title: string;
  start: Date;
  end: Date;
  resource: CalendarEvent;
};
