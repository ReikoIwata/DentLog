//Frame5:カレンダー機能
"use client";
import { auth } from "@/lib/infra/firebase";
import { useState, useEffect } from "react";
import CommonButton from "@/components/ui/CommonButton";
import BottomNav from "@/components/ui/BottomNav";
import { useRouter } from "next/navigation";
import BigCalendar from "@/components/calendar/BigCalendar";
import { CalendarEvent, RbcEvent } from "@/lib/calendar/types";
import { isValidSelectionDate } from "@/lib/calendar/validation";

export default function ReservationCalendarPage() {
  const router = useRouter();

  const [currentDate, setCurrentDate] = useState(new Date(2026, 0, 1));
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [selectedType, setSelectedType] = useState<string | null>(null);

  useEffect(() => {
    const fetchMonthEvents = async () => {
      const token = await auth.currentUser?.getIdToken();
      if (!token) return;

      const year = currentDate.getFullYear();
      const month = currentDate.getMonth() + 1;
      const daysInMonth = new Date(year, month, 0).getDate();
      
      const fetchPromises = [];
      for (let day = 1; day <= daysInMonth; day++) {
        const dateStr = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
        const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/calendar/events/${dateStr}`;
        
        fetchPromises.push(
          fetch(url, { headers: { Authorization: `Bearer ${token}` } })
            .then(res => res.ok ? res.json() : [])
            .catch(() => [])
        );
      }

      const results = await Promise.all(fetchPromises);
      const allEvents = results.flat();

      const formatted = allEvents.map((ev: any) => ({
        id: ev.id,
        user_id: ev.user_id,
        type: ev.type,
        title: ev.title ?? ev.type,
        date: ev.date,
      }));
      setEvents(formatted);
    };
    fetchMonthEvents();
  }, [currentDate]);

  const filteredEvents = selectedType 
    ? events.filter(e => e.type === selectedType)
    : events;

  const rbcEvents: RbcEvent[] = filteredEvents.map((e) => {
    const start = new Date(e.date);
    const end = new Date(start.getTime() + 30 * 60 * 1000);
    return { title: e.title, start, end, resource: e };
  });

  const handleSelectDate = (date: Date) => {
    if (!isValidSelectionDate(date)) return;
    const ymd = [
      date.getFullYear(), 
      String(date.getMonth() + 1).padStart(2, "0"), 
      String(date.getDate()).padStart(2, "0")
    ].join("-");
    router.push(`/protected/reservations/time?date=${ymd}`);
  };

  return (
    <main style={{ height: "100dvh", display: "flex", flexDirection: "column", backgroundColor: "#fff", overflow: "hidden" }}>
      {/* ヘッダー部分 */}
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 12px", borderBottom: "1px solid #eee", flexShrink: 0 }}>
        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          <button 
            onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() - 1)))}
            style={{ padding: "4px 8px", border: "1px solid #ddd" }}
          >＜</button>
          <button 
            onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() + 1)))}
            style={{ padding: "4px 8px", border: "1px solid #ddd" }}
          >＞</button>
          <span style={{ fontSize: "14px", fontWeight: "bold" }}>
            {currentDate.getFullYear()}/{currentDate.getMonth() + 1}
          </span>
        </div>
        <div style={{ display: "flex", gap: "16px" }}>
          <div onClick={() => setSelectedType(selectedType === "治療" ? null : "治療")} style={{ display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}>
            <div style={{ width: "20px", height: "20px", borderRadius: "50%", border: "2px solid #ff6b6b", backgroundColor: selectedType === "治療" ? "#ff6b6b" : "#eee" }} />
            <span style={{ fontSize: "22px", fontWeight: "bold", color: selectedType === "治療" ? "#ff6b6b" : "#999" }}>治療</span>
          </div>
          <div onClick={() => setSelectedType(selectedType === "健診" ? null : "健診")} style={{ display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}>
            <div style={{ width: "20px", height: "20px", borderRadius: "50%", border: "2px solid #4dabf7", backgroundColor: selectedType === "健診" ? "#4dabf7" : "#eee" }} />
            <span style={{ fontSize: "22px", fontWeight: "bold", color: selectedType === "健診" ? "#4dabf7" : "#999" }}>健診</span>
          </div>
        </div>
      </header>

      {/* コンテンツエリア：justifyContent を space-between に変更 */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", alignItems: "center", width: "100%", padding: "5px 0 80px" }}>
        
        {/* カレンダー：高さを最大でも画面の60%程度に制限 */}
        <div style={{ width: "95%", maxWidth: "380px", maxHeight: "60vh", flex: 1 }}>
          <BigCalendar 
            events={rbcEvents} 
            onSelectDate={handleSelectDate} 
            date={currentDate}
            onNavigate={setCurrentDate} 
            toolbar={false}
            components={{
              event: ({ event }: any) => (
                <div style={{
                  backgroundColor: event.resource.type === "治療" ? "#ff6b6b" : "#4dabf7",
                  color: "#fff",
                  fontSize: "10px",
                  padding: "1px 2px",
                  borderRadius: "2px",
                  overflow: "hidden"
                }}>
                  {event.title}
                </div>
              )
            }}
          />
        </div>

        {/* 登録ボタン：必ずカレンダーの下に配置される */}
        <div style={{ width: "70%", maxWidth: "280px", display: "flex", justifyContent: "center", paddingBottom: "10px" }}>
          <CommonButton label="家族のアカウントを追加" href="/protected/premium" />
        </div>
      </div>
      
      <BottomNav />
    </main>
  );
}