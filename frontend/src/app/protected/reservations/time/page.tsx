//Frame7:カレンダーへの予定登録
import CommonButton from "@/components/ui/CommonButton";

export default function ReservationTimePage() {
  return (
    <main>
      <h1>Frame7:カレンダーへの予定登録</h1>
      <h1>治療 or 健診 時間</h1>

      <section>
        <p>時間の選択</p>
        <div>
          <button>▲</button> <button>▲</button>
        </div>
        <div style={{ fontSize: "2rem" }}>0 1 : 0 0</div>
        <div>
          <button>▼</button> <button>▼</button>
        </div>
      </section>

      <br />
      <p>
        <CommonButton label="予約OK" href="/protected/reservations/calendar" />
      </p>
    </main>
  );
}
