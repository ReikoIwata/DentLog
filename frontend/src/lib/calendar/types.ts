export type ReminderMode = "normal" | "before7" | "before1" | "today";

export const typeLabel = {
  治療: "治療",
<<<<<<< HEAD
  健診: "健診",
=======
  定期健診: "定期健診",
>>>>>>> develop
} as const;

export type CalendarEvent = {
  id: number;
  user_id: number;
<<<<<<< HEAD
  date: string; // ISO文字列, event_date ではなく date
  type: "治療" | "健診";
  title: string;
=======
  event_date: string; // ISO文字列, event_date ではなく date
  type: "治療" | "定期健診";
  title: string;
  memo?: string | null;
>>>>>>> develop
};

// React Big Calendar 用のイベント型
export type RbcEvent = {
  title: string;
  start: Date;
  end: Date;
  resource: CalendarEvent;
};
