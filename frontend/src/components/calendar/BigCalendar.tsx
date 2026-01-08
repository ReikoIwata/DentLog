"use client";

import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import { format, parse, startOfWeek, getDay } from "date-fns";
import { ja } from "date-fns/locale";
import "react-big-calendar/lib/css/react-big-calendar.css";
import "@/styles/big-calendar.css";
import { RbcEvent } from "@/lib/calendar/types";
import type { EventPropGetter } from "react-big-calendar";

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
  date: Date;
  onNavigate: (date: Date) => void;
  toolbar: boolean;
  components?: any;
};

  const eventStyleGetter: EventPropGetter<RbcEvent> = (event) => {
  const isTreatment = event.resource.type === "治療";
  const isCheckup = event.resource.type === "健診";

  return {
    style: {
      backgroundColor: isTreatment ? "#ff6b6b" : "#4dabf7",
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
  console.log("BigCalendar props events:", events);

  return (
    <Calendar
      localizer={localizer}
      events={events}
      startAccessor="start"
      endAccessor="end"
      titleAccessor="title"
      views={["month"]}
      selectable
      onSelectSlot={(slot) => {
      console.log("selected:", slot.start);
              
        onSelectDate(slot.start)}}
      eventPropGetter={eventStyleGetter}
      style={{ height: "80vh" }}
    />
  );
}
