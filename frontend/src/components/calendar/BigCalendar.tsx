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

// ★ ここに date, onNavigate, toolbar, components を追加
type Props = {
  events: RbcEvent[];
  onSelectDate: (date: Date) => void;
  date: Date;
  onNavigate: (date: Date) => void;
  toolbar: boolean;
  components?: any;
};

export default function BigCalendar({ 
  events, 
  onSelectDate, 
  date, 
  onNavigate, 
  toolbar, 
  components 
}: Props) {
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
        onNavigate={onNavigate}
        toolbar={toolbar}
        culture="ja"
        components={components}
        eventPropGetter={() => ({
          style: { backgroundColor: "transparent", border: "none", padding: "0" }
        })}
      />
    </div>
  );
}