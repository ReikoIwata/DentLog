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

const LIGHT_GREEN_BG = "#F0F9F7";
const LIGHT_GREEN = "#7DD3C0";


export default function ReservationCalendarPage() {
  const router = useRouter();
  const [currentDate, setCurrentDate] = useState(new Date(2026, 0, 1));
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [selectedType, setSelectedType] = useState<"治療" | "健診" | null>(null);

  // 並列フェッチロジック：読み込みを速くする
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
        fetchPromises.push(
          fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/calendar/events/${dateStr}`, 
            { headers: { Authorization: `Bearer ${token}` } })
            .then(res => res.ok ? res.json() : [])
            .catch(() => [])
        );
      }
      const results = await Promise.all(fetchPromises);
      setEvents(results.flat().map((ev: any) => ({
        id: ev.id, user_id: ev.user_id, type: ev.type,
        title: ev.title ?? ev.type, date: ev.date,
      })));
    };
    fetchMonthEvents();
  }, [currentDate]);

  const rbcEvents: RbcEvent[] = events
    .filter(e => !selectedType || e.type === selectedType)
    .map((e) => ({
      title: e.title,
      start: new Date(e.date),
      end: new Date(new Date(e.date).getTime() + 30 * 60 * 1000),
      resource: e
    }));

  const handleSelectDate = (date: Date) => {
    if (!isValidSelectionDate(date)) return;
    const ymd = [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
    router.push(`/protected/reservations/time?date=${ymd}`);
  };

  return (
    <main style={{ height: "100dvh", display: "flex", flexDirection: "column", backgroundColor: "#fff", overflow: "hidden" }}>
      {/* ヘッダー */}
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 12px", borderBottom: "1px solid #eee", flexShrink: 0 }}>
        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          <button style={navBtnStyle} onClick={() => {
            const d = new Date(currentDate);
            d.setMonth(d.getMonth() - 1);
            setCurrentDate(d);
          }}>＜</button>
          <button style={navBtnStyle} onClick={() => {
            const d = new Date(currentDate);
            d.setMonth(d.getMonth() + 1);
            setCurrentDate(d);
          }}>＞</button>
          <span style={{ fontSize: "14px", fontWeight: "bold" }}>
            {currentDate.getFullYear()}/{currentDate.getMonth() + 1}
          </span>
        </div>

        
  </header>

      {/* メインエリア */}
      <div style={{ 
        flex: 1, 
        display: "flex", 
        flexDirection: "column", 
        alignItems: "center", 
        overflowY: "auto", 
        paddingBottom: "2px" }}>
        
      {/* カレンダーとボタンをまとめる */}
      <div style={{ 
        marginTop:"5px",
        display: "flex", 
        flexDirection: "column", 
        alignItems: "center", 
        width: "100%" 
      }}>
      </div>

      {/*治療歯ちゃんの場所の指定*/}
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "2px" }}>
            {/* 左側：治療歯ちゃん */}
            <img src="/image/chiryo.png" alt="治療キャラ" style={{ width: "70px", height: "auto" }} />

      {/* 赤青丸ボタン*/}
        <div style={{ display: "flex", gap: "16px" }}>
          <LegendItem 
            label="治療" 
            color="#ff6b6b" 
            active={true} 
            onClick={() => {}} 
          />
          <LegendItem 
            label="健診" 
            color="#4dabf7" 
            active={true} 
            onClick={() => {}} 
          />
        </div>

            {/* 右側：健診歯ちゃん */}
            <img src="/image/kensin.png" alt="健診キャラ" style={{ width: "80px", height: "auto" }} />
            </div>

            {/*カレンダー登録の説明*/}
          <div style={{ 
            fontSize: "14px", 
            color: "#444", 
            fontWeight: "bold", 
            marginBottom: "0.3px",
            textAlign: "center" 
          }}>
            次の予定を日付から登録できるよ
          </div>
        
        {/* カレンダーを正方形で固定 */}
        <div style={{ width: "95%", maxWidth: "380px", aspectRatio: "1/1", marginTop: "10px", flexShrink: 0 }}>
          <BigCalendar 
            events={rbcEvents} 
            onSelectDate={handleSelectDate} 
            date={currentDate}
            onNavigate={(newDate) => setCurrentDate(newDate)} 
            toolbar={false}
            components={{
              event: ({ event }: any) => (
                <div style={{ backgroundColor: event.resource.type === "治療" ? "#ff6b6b" : "#4dabf7", color: "#fff", fontSize: "10px", padding: "1px", borderRadius: "2px" }}>
                  {event.title}
                </div>
              )
            }}
          />
        </div>

        {/* ボタン */}
        <div style={{ 
          marginTop:"7px",
          width: "80%", 
          maxWidth: "300px",
          flexShrink: 0
           }}>
          <CommonButton label="家族のアカウントを追加" href="/protected/premium" />
        </div>
      </div>
      
      <BottomNav />
    </main>
  );
}


const navBtnStyle = {
  padding: "4px 8px",
  borderRadius: "4px",
  border: "1px solid #ddd",
  backgroundColor: "#fff",
  fontSize: "14px",
  fontWeight: "bold" as const
};

// 丸ボタンコンポーネント
function LegendItem({ label, color, active, onClick }: any) {
  return (
    <div onClick={onClick} style={{ display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}>
      <div style={{
        width: "20px", 
        height: "20px", 
        borderRadius: "50%",
        backgroundColor: active ? color : "#eee",
        border: `2px solid ${color}`
      }} />
      <span style={{ 
        fontSize: "22px", 
        color: active ? color : "#999", 
        fontWeight: "bold" 
      }}>{label}</span>
    </div>
  );
}