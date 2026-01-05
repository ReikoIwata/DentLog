"use client";

import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import { format, parse, startOfWeek, getDay } from "date-fns";
import { ja } from "date-fns/locale";
import "react-big-calendar/lib/css/react-big-calendar.css";
import "@/styles/big-calendar.css";
import { CalendarEvent } from "@/lib/calendar/types";
import type { EventPropGetter } from "react-big-calendar";

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: () => startOfWeek(new Date(), { weekStartsOn: 0 }),
  getDay,
  locales: { ja },
});

type Props = {
  events: CalendarEvent[];
  onSelectDate: (date: Date) => void;
};

const eventStyleGetter: EventPropGetter<any> = (event) => {
  const isTreatment = event.resource?.type === "治療";
  const isCheckup = event.resource?.type === "定期健診";

  let backgroundColor = "#ccc";
  if (isTreatment) backgroundColor = "#ff6b6b"; // 赤
  if (isCheckup) backgroundColor = "#4dabf7"; // 青

  return {
    style: {
      backgroundColor,
      borderRadius: "999px",
      color: "#fff",
      border: "none",
      padding: "2px 6px",
      fontSize: "12px",
      textAlign: "center",
    },
  };
};

export default function BigCalendar({ events, onSelectDate }: Props) {
  const toLocalDate = (iso: string) => {
    const date = new Date(iso);
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  };

  const rbcEvents = events.map((e) => ({
    title: e.type,
    start: toLocalDate(e.event_date),
    end: toLocalDate(e.event_date),
    resource: e,
  }));

  return (
    <Calendar
      localizer={localizer}
      events={rbcEvents}
      startAccessor="start"
      endAccessor="end"
      views={["month"]}
      selectable
      onSelectSlot={(slot) => {
        const date = slot.start; // ← RBC が返すのは UTC
        const jstDate = new Date(date.getTime() + 9 * 60 * 60 * 1000); // ← JST に補正
        onSelectDate(jstDate); // ← CalendarPage に渡す
      }}
      eventPropGetter={eventStyleGetter}
      style={{ height: "80vh" }}
    />
  );
}
