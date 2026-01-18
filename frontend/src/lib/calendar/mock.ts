// React Big Calendar は title を必須 にするライブラリなので
// mockEventsを専用に定義
// CalendarEventにtitleがない
import { CalendarEvent } from "./types";

export const mockEvents: CalendarEvent[] = [
  {
    id: 1,
    user_id: 1,
    type: "定期健診",
    memo: null,
    event_date: "2026-01-05T10:00:00+09:00",
  },
  {
    id: 2,
    user_id: 1,
    type: "治療",
    memo: null,
    event_date: "2026-01-12T15:00:00+09:00",
  },
];
