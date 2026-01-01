import { getNextCheckupReminder } from "@/lib/calendar/logic"; 
import { CalendarEvent } from "@/lib/calendar/types";

export function useNextCheckupReminder(events: CalendarEvent[]) {
  const today = new Date();

  const reminder = getNextCheckupReminder(events, today);

  const messageMap = {
    normal: reminder.dateText
      ? `次の健診日は${reminder.dateText}です`
      : "次回の健診予定はまだありません",
    before7: "健診は1週間後だよ！忘れないでね🦷",
    before1: "明日は健診日！！診察券を忘れずに💳",
  };

  return {
    reminder,
    message: messageMap[reminder.mode],
  };
}
