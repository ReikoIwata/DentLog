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
    message: "次回の健診予定はまだありません",
    isLoading: true,
  });

  useEffect(() => {
    const today = new Date();
    const result = getNextCheckupReminder(events, today);

  const messageMap: Record<ReminderMode, string> = {
      normal: result.dateText
      ? `次の健診日は${result.dateText}です`
      : "次回の健診予定はまだありません",
    before7: "健診は1週間後だよ！忘れないでね🦷",
    
    before1: "明日は健診日！！診察券を忘れずに💳",
    today: "今日は健診日、気をつけて行ってらっしゃい✋",
  };

   setState({
      mode: result.mode,
      message: messageMap[result.mode],
      isLoading: false,
    });
  }, [events]);

  return state;
}
