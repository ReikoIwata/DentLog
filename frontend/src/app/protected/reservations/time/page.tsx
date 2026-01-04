//Frame7:カレンダーへの予定登録
"use client";
// import CommonButton from "@/components/ui/CommonButton";
import { useSearchParams } from "next/navigation";
import BottomNav from "@/components/ui/BottomNav";
import "react-big-calendar/lib/css/react-big-calendar.css";
// export default function ReservationTimePage() {
//   return (
//     <main>
//       <h1>Frame7:カレンダーへの予定登録</h1>
//       <h1>治療 or 健診 時間</h1>

//       <section>
//         <p>時間の選択</p>
//         <div>
//           <button>▲</button> <button>▲</button>
//         </div>
//         <div style={{ fontSize: "2rem" }}>0 1 : 0 0</div>
//         <div>
//           <button>▼</button> <button>▼</button>
//         </div>
//       </section>

//       <br />
//       <p>
//         <CommonButton label="予約OK" href="/protected/reservations/calendar" />
//       </p>
//     </main>
//   );
// }
export default function ReservationTimePage() {
  const params = useSearchParams();
  const date = params.get("date");

  return (
     <main className="reservation-time-page">
      <section className="reservation-time-content">
        <h1 className="title">予約時間の選択</h1>

        <p className="date-text">
          {date ? `${date} の予定` : "日付が選択されていません"}
        </p>

        {/* 今後ここに「治療 / 健診」「時間選択UI」をいれる*/}
        <div className="placeholder">
          時間選択 △▽ UI（この後、実装いたします）
        </div>
      </section>

      <BottomNav />
    </main>
  );
}
