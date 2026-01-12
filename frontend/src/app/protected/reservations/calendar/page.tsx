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
import { useSearchParams } from "next/navigation";
import Toast from "@/components/ui/Toast";

const LIGHT_GREEN_BG = "#F0F9F7";
const LIGHT_GREEN = "#7DD3C0";
const PREMIUM_GOLD = "#D4AF37"; // 有料会員用のゴールド

export default function ReservationCalendarPage() {
  const router = useRouter();
  const [currentDate, setCurrentDate] = useState(new Date(2026, 0, 1));
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [selectedType, setSelectedType] = useState<"治療" | "健診" | null>(
    null
  );
  const searchParams = useSearchParams();
  const [isPremium, setIsPremium] = useState(false);
  const [showToast, setShowToast] = useState(false); // トースト表示管理

  // 誰が選択されているかを管理する箱（初期値は自分 'me'）
  const [selectedMember, setSelectedMember] = useState<string | number>("me");
  // 家族リストを保存するための箱
  const [familyMembers, setFamilyMembers] = useState<
    { id: number; name: string }[]
  >([]);
  // 自分のDB上のIDを保持
  const [myUserId, setMyUserId] = useState<string | number | null>(null);

  // URLのパラメータ (?success=true) を監視してトーストを出す
  useEffect(() => {
    if (searchParams.get("success") === "true") {
      setShowToast(true);

      // 3秒後に自動で消す
      const timer = setTimeout(() => {
        setShowToast(false);
        // URLからパラメータを削除して、リロードしてもトーストが出ないようにする
        router.replace("/protected/reservations/calendar");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [searchParams, router]);

  // ページを開いた時に家族リストをDBから持ってくる
  useEffect(() => {
    const fetchInitialData = async () => {
      const token = await auth.currentUser?.getIdToken();
      if (!token) return;
      try {
        // 1. 自分のステータスを確認
        const userRes = await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/family/me`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        if (userRes.ok) {
          const userData = await userRes.json();
          // Stripeのステータスが 'active' ならプレミアムと判定
          console.log("取得したユーザーデータ:", userData);
          setIsPremium(userData.stripe_status === "active");
          setMyUserId(userData.id);
        }

        // 2. 家族リストを取得（既存の処理）
        const familyRes = await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/family/list`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        if (familyRes.ok) {
          const data = await familyRes.json();
          setFamilyMembers(data);
        }
      } catch (err) {
        console.error("データ取得失敗", err);
      }
    };
    fetchInitialData();
  }, []);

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
          fetch(
            `${process.env.NEXT_PUBLIC_API_BASE_URL}/calendar/events/${dateStr}`,
            { headers: { Authorization: `Bearer ${token}` } }
          )
            .then((res) => (res.ok ? res.json() : []))
            .catch(() => [])
        );
      }
      const results = await Promise.all(fetchPromises);
      setEvents(
        results.flat().map((ev: any) => ({
          id: ev.id,
          user_id: ev.user_id,
          type: ev.type,
          title: ev.title ?? ev.type,
          date: ev.date,
        }))
      );
    };
    fetchMonthEvents();
  }, [currentDate]);

  const rbcEvents: RbcEvent[] = events
    .filter((e) => {
      // 1. 誰のデータか判定
      let isMemberMatch = false;

      if (selectedMember === "me") {
        // 「自分」選択時: イベントのuser_idが、取得した自分のID(myUserId)と一致するか
        isMemberMatch = String(e.user_id) === String(myUserId);
      } else {
        // 「家族」選択時
        isMemberMatch = String(e.user_id) === String(selectedMember);
      }
      return isMemberMatch;
    })
    .map((e) => ({
      title: e.title,
      start: new Date(e.date),
      end: new Date(new Date(e.date).getTime() + 30 * 60 * 1000),
      resource: e,
    }));

  // calendar/page.tsx 内
const handleSelectDate = (date: Date) => {
  if (!isValidSelectionDate(date)) return;

  const ymd = [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");

  // デバッグ用：クリックした日付と現在の全イベントを表示
  console.log("クリックした日付:", ymd);
  console.log("取得済みイベント一覧:", events);

  const existingEvent = events.find((e) => {
    // APIのdateが "2026-01-23T10:00:00Z" のような場合を考慮
    const eventYmd = e.date.split('T')[0]; 
    return String(e.user_id) === String(myUserId) && eventYmd === ymd;
  });

  if (selectedMember === "me") {
    if (existingEvent) {
      // 予約あり：詳細へ
      console.log("予約あり：詳細へ遷移", ymd);
      router.push(`/protected/reservations/detail?id=${existingEvent.id}&date=${ymd}`);
    } else {
      // 予約なし：登録画面へ
      console.log("予約なし：登録へ遷移", ymd);
      router.push(`/protected/reservations/time?date=${ymd}`);
    }
  }
};
  return (
    <main
      style={{
        height: "100dvh",
        display: "flex",
        flexDirection: "column",
        backgroundColor: isPremium ? "#FFFDF0" : "#fff",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* トースト表示コンポーネント */}
      <Toast
        message="家族を追加しました！"
        isVisible={showToast}
        isPremium={isPremium}
      />
      {/* ヘッダー */}
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "8px 12px",
          borderBottom: isPremium
            ? `2px solid ${PREMIUM_GOLD}`
            : "1px solid #eee",
          flexShrink: 0,
        }}
      >
        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          <button
            style={navBtnStyle}
            onClick={() => {
              const d = new Date(currentDate);
              d.setMonth(d.getMonth() - 1);
              setCurrentDate(d);
            }}
          >
            ＜
          </button>
          <button
            style={navBtnStyle}
            onClick={() => {
              const d = new Date(currentDate);
              d.setMonth(d.getMonth() + 1);
              setCurrentDate(d);
            }}
          >
            ＞
          </button>
          <span style={{ fontSize: "14px", fontWeight: "bold" }}>
            {currentDate.getFullYear()}/{currentDate.getMonth() + 1}
          </span>
        </div>
        {/* 家族の名前を横に並べて表示するエリア */}
        <div
          style={{
            display: "flex",
            gap: "3px",
            marginTop: "2px",
            overflowX: "auto",
            paddingBottom: "2px",
          }}
        >
          {/* 固定の「自分」TODO：DBの修正が必要 */}
          <div
            style={familyChipStyle(selectedMember === "me", isPremium)}
            onClick={() => setSelectedMember("me")}
          >
            あや
          </div>
          {/* 家族リストを表示 */}
          {familyMembers.map((member) => (
            <div
              key={member.id}
              style={familyChipStyle(selectedMember === member.id, isPremium)}
              onClick={() => setSelectedMember(member.id)}
            >
              {member.name}
            </div>
          ))}{" "}
        </div>{" "}
      </header>

      {/* メインエリア */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          overflowY: "auto",
          paddingBottom: "2px",
        }}
      >
        {/* カレンダーとボタンをまとめる */}
        <div
          style={{
            marginTop: "5px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: "100%",
          }}
        ></div>

        {/*治療歯ちゃんの場所の指定*/}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "2px",
          }}
        >
          {/* 左側：治療歯ちゃん */}
          <img
            src="/image/chiryo.png"
            alt="治療キャラ"
            style={{ width: "70px", height: "auto" }}
          />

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
          <img
            src="/image/kensin.png"
            alt="健診キャラ"
            style={{ width: "80px", height: "auto" }}
          />
        </div>

        {/*カレンダー登録の説明*/}
        <div
          style={{
            fontSize: "14px",
            color: "#444",
            fontWeight: "bold",
            marginBottom: "0.3px",
            textAlign: "center",
          }}
        >
          次の予定を日付から登録できるよ
        </div>

        {/* カレンダーを正方形で固定 */}
        <div
          style={{
            width: "95%",
            maxWidth: "380px",
            aspectRatio: "1/1",
            marginTop: "10px",
            flexShrink: 0,
            border: isPremium ? `4px solid ${PREMIUM_GOLD}` : "none",
            borderRadius: isPremium ? "12px" : "0",
            boxShadow: isPremium ? "0 4px 15px rgba(212,175,55,0.3)" : "none",
            overflow: "hidden",
          }}
        >
          <BigCalendar
            events={rbcEvents}
            onSelectDate={handleSelectDate}
            date={currentDate}
            onNavigate={(newDate) => setCurrentDate(newDate)}
            toolbar={false}
            components={{
              event: ({ event }: any) => (
                <div
                  style={{
                    backgroundColor:
                      event.resource.type === "治療" ? "#ff6b6b" : "#4dabf7",
                    color: "#fff",
                    fontSize: "10px",
                    padding: "1px",
                    borderRadius: "2px",
                  }}
                >
                  {event.title}
                </div>
              ),
            }}
          />
        </div>

        {/* ボタン */}
        <div
          style={{
            marginTop: "7px",
            width: "fit-content",
            maxWidth: "200px",
            flexShrink: 0,
          }}
        >
          <CommonButton
            label="家族の予定を管理する"
            href="/protected/premium"
            customColor={PREMIUM_GOLD}
          />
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
  fontWeight: "bold" as const,
};

// 丸ボタンコンポーネント
function LegendItem({ label, color, active, onClick }: any) {
  return (
    <div
      onClick={onClick}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "6px",
        cursor: "pointer",
      }}
    >
      <div
        style={{
          width: "20px",
          height: "20px",
          borderRadius: "50%",
          backgroundColor: active ? color : "#eee",
          border: `2px solid ${color}`,
        }}
      />
      <span
        style={{
          fontSize: "22px",
          color: active ? color : "#999",
          fontWeight: "bold",
        }}
      >
        {label}
      </span>
    </div>
  );
}
// 家族名のラベル（チップ）のデザインを決める関数
const familyChipStyle = (isActive: boolean, isPremium: boolean) => ({
  padding: "4px 12px",
  borderRadius: "16px",
  backgroundColor: isActive
    ? isPremium
      ? PREMIUM_GOLD
      : "#7DD3C0"
    : "#f0f0f0", // 選択中は緑、そうでない時はグレー
  color: isActive ? "white" : "#848181ff",
  fontSize: "12px",
  fontWeight: "bold" as const,
  whiteSpace: "nowrap" as const,
  border: isActive ? "none" : "1px solid #ddd",
  flexShrink: 0,
});
