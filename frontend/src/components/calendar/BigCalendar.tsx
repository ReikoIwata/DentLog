"use client";
import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import { format, parse, startOfWeek, getDay } from "date-fns";
import { ja } from "date-fns/locale";
import "react-big-calendar/lib/css/react-big-calendar.css";
import "@/styles/big-calendar.css";
import { RbcEvent } from "@/lib/calendar/types";

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: () => startOfWeek(new Date(), { weekStartsOn: 0 }),
  getDay,
  locales: { ja },
});

type Props = {
  events: RbcEvent[];
  onSelectDate: (date: Date) => void;
  date: Date; // UI調整用
  onNavigate: (date: Date) => void;
  toolbar: boolean;
};

export default function BigCalendar({ events, onSelectDate, date, toolbar }: Props) {
  return (
    <div style={{ height: "100%", width: "100%" }}>
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        views={["month"]}
        selectable
        onSelectSlot={(slot) => onSelectDate(slot.start)}
        style={{ height: "100%" }}
        date={date}
        toolbar={toolbar}
        culture="ja"
        // カレンダーのtitle;5文字表示のスタイル
        components={{
          event: ({ event }: any) => (
            <div style={{
              backgroundColor: event.resource.type === "治療" ? "#ff6b6b" : "#4dabf7",
              borderRadius: "4px",
              color: "#fff",
              padding: "1px 2px",
              fontSize: "9px",
              whiteSpace: "nowrap",
              overflow: "hidden",
              lineHeight: "1.2"
            }}>
              {event.title}
            </div>
          )
        }}
      />
    </div>
  );
}