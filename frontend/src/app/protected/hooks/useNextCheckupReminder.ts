import { useEffect, useState } from "react";
import { getNextCheckupReminder } from "@/lib/calendar/logic"; 
import { CalendarEvent, ReminderMode } from "@/lib/calendar/types";

type ReminderState = {
  mode: ReminderMode;
  message: string;
  isLoading: boolean;
};

export function useNextCheckupReminder(events: CalendarEvent[]) {
const [state, setState] = useState<ReminderState>({
    mode: "normal",
    message: "次回の予定はまだありません",
    isLoading: true,
  });

  useEffect(() => {
    const today = new Date();
    const result = getNextCheckupReminder(events, today);

  const messageMap: Record<
  ReminderMode,
  (type: CalendarEvent["type"] | null, dateText?: string | null) => string
> = {
  normal: (type, dateText) =>
    dateText
      ? `次の${type ?? "予定"}は${dateText}です`
      : "予定がありません⭐健診を受けに行きましょう🦷",

  before7: (type) =>
    `${type}は1週間後だよ！忘れないでね🦷`,

  before1: (type) =>
    `明日は${type}の日！！診察券を忘れずに💳`,

  today: (type) =>
    `今日は${type}だよ✨\n歯を磨いていこう🦷`,
};

   setState({
      mode: result.mode,
      message: messageMap[result.mode](result.type, result.dateText),
      isLoading: false,
    });
  }, [events]);

  return state;
}
