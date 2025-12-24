//Frame5:カレンダー機能
import Link from "next/link";
import CommonButton from "@/components/ui/CommonButton";
export default function CalendarPage() {
  return (
    <main>
      <header>
        <h1>Frame:5カレンダー 一覧</h1>
      </header>

      <table border={1}>
        <thead>
          <tr>
            <th>日</th>
            <th>月</th>
            <th>火</th>
            <th>水</th>
            <th>木</th>
            <th>金</th>
            <th>土</th>
          </tr>
        </thead>
        <tbody>
          {/* カレンダーの中身（一部） */}
          <tr>
            <td>12</td>
            <td>
              {/* 13日をクリックすると時間選択へ */}
              <Link href="/protected/reservations/time">
                <button type="button" style={{ color: "red" }}>
                  13 (予約する)
                </button>
              </Link>
            </td>
            <td>14</td>
            <td>15</td>
            <td>16</td>
            <td>17</td>
            <td>18</td>
          </tr>
        </tbody>
      </table>

      <div>
        <p>凡例：🔴治療 🔵健診</p>
      </div>

      <hr />
      <nav>
        <Link href="/protected">
          <button>🏠 ホーム</button>
        </Link>
        <Link href="/protected/reservations/calendar">
          <button>📅 カレンダー</button>
        </Link>
        <p>※プレミアム会員限定機能</p>
        <CommonButton
          label="家族のアカウントを追加"
          href="/protected/premium"
        />
      </nav>
    </main>
  );
}
