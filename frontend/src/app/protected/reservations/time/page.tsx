"use client";

import { createCalendarEvent } from "@/lib/api/calendar";
import { useState, } from "react";
import { useSearchParams } from "next/navigation";
import CommonButton from "@/components/ui/CommonButton";
import BottomNav from "@/components/ui/BottomNav";
import CommonInput from "@/components/ui/CommonInput";
import SectionLabel from "@/components/calendar/SectionLabel";
import { AlertModal } from '@/components/calendar/AlertModal';

const CHARACTER_NORMAL = "/tooth_whichi.png";
const CHARACTER_SUCCESS = "/tooth_success.png";
const LIGHT_GREEN = "#7DD3C0";
const BACKGROUND_LIGHT_GREEN = "#E8F7F3";

export default function ReservationTimePage() {
  const params = useSearchParams();
  const date = params.get("date");
  const [title, setTitle] = useState("");
  const [eventType, setEventType] = useState("");
  const [hour, setHour] = useState(10);
  const [minute, setMinute] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [modalState, setModalState] = useState({isOpen: false,message: ''});
  
  // @ts-ignore
  const handleOpenModal = (msg) => { setModalState({ isOpen: true, message: msg }); };
  const handleCloseModal = () => {setModalState({ isOpen: false, message: '' });};


  if (!date) return <p>日付が取得できませんでした</p>;
  const [year, month, day] = date.split("-");
  const dayOfWeek = new Date(date).toLocaleDateString("ja-JP", { weekday: "short" });

  const handleSubmit = async () => {
    // バリデーション
    if (!eventType) { setErrorMessage("治療か健診を選択してください"); return; }
    if (!title.trim()) { setErrorMessage("病院名を入力してください"); return; }

    // 過去時刻チェック
    const selectedDateTime = new Date(`${date}T${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}:00`);
    const now = new Date();

    // 過去の記録バリデート
    if (selectedDateTime < now) {
      handleOpenModal("過去の時間は予約できません。");
      return;
    }
      
    setIsSubmitting(true);
    // エラーメッセージを一旦クリア
    setErrorMessage(""); 
    const eventDateTime = `${date}T${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}:00+09:00`;
    
    try {
      await createCalendarEvent({ type: eventType as any, title, date: eventDateTime });
      setIsSuccess(true);
      // 登録成功時にメッセージを完全に消去
      setErrorMessage(""); 
    } catch (e) {
      setErrorMessage("登録に失敗しました");
    } finally { 
      setIsSubmitting(false); 
    }
  };

  // 時刻▲▼ボタンのサイズ
  const timeAdjustButtonStyle = {
    backgroundColor: LIGHT_GREEN,
    border: "none",
    borderRadius: "8px",
    padding: "4px 20px",
    margin: "2px",
    fontSize: "0.8rem",
    color: "white",
    cursor: "pointer",
    minWidth: "60px"
  };

  return (
    // iPhoneSE向けに高さを固定し、中身を均等配置 (justify-between)
    <main className="reservation-time-page" style={{ 
      display: "flex", 
      flexDirection: "column", 
      height: "100dvh", 
      paddingBottom: "80px", // BottomNavのスペース
      overflow: "hidden",
      backgroundColor: BACKGROUND_LIGHT_GREEN 
    }}>

      {/* キャラクター: サイズを少し抑えてバランス調整 */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: "10px" }}>
        <img
          src={isSuccess ? CHARACTER_SUCCESS : CHARACTER_NORMAL}
          alt="歯のキャラクター"
          style={{ width: 120, marginBottom: "-10px" }}
        />
        
       {/* メッセージエリア */}
        {!isSuccess ? (
          <h1 style={{ textAlign: "center", fontSize: "1rem", margin: "10px 0" }}>
            治療か健診を選んで時間を登録してね🦷
          </h1>
        ) : (

          /* 登録完了時のメッセージ */
          <h1
            style={{
              textAlign: "center",
              fontSize: "1.3rem",
              margin: "10px 0",
              color: "#2f9e44",
              lineHeight: "1.2",
              padding: "0 20px",
            }}
          >
            <div>
            {Number(month)}月{Number(day)}日({dayOfWeek})
            {String(hour).padStart(2, '0')}時{String(minute).padStart(2, '0')}分から
            </div>
            <div>
            「{title}」での
            </div>
            <div>
            {eventType}の予定を登録しました🦷</div>
          </h1>
        )}
      </div>

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-around",
        }}
      ></div>

      {/* 各セクションをflex-1で均等に配置することで、要素間の真ん中配置を実現 */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-around" }}>
        
        {/* 日付ラベル*/}
        {!isSuccess && (
       <div style={{ 
          textAlign: "center", 
          fontSize: "1.2rem", // 1remから20%アップ
          fontWeight: "bold",
          color: "#333" 
        }}>
          {Number(month)}月{Number(day)}日({dayOfWeek})の予定
        </div>
        )}

        {/* 治療・健診ボタン*/}
        {!isSuccess && (
          <section style={{ display: "flex", justifyContent: "center", gap: 20 }}>
            <CircleButton label="治療" color="#ff6b6b" selected={eventType === "治療"} onClick={() => setEventType("治療")} />
            <CircleButton label="健診" color="#4dabf7" selected={eventType === "健診"} onClick={() => setEventType("健診")} />
          </section>
        )}
        
        {/* 時刻表示 */}
        {!isSuccess && (
          <section style={{ textAlign: "center" }}>
            {/* <p style={{ fontSize: "1rem", color: "#666" }}>時間</p> */}
            <div style={{ fontSize: "2.2rem", fontWeight: "bold" }}>
              {String(hour).padStart(2, "0")}:{String(minute).padStart(2, "0")}
            </div>
            <div style={{ display: "flex", justifyContent: "center", gap: "5px" }}>
              <button style={timeAdjustButtonStyle} onClick={() => setHour((h) => (h + 1) % 24)}>▲ 時</button>
              <button style={timeAdjustButtonStyle} onClick={() => setMinute((m) => (m + 5) % 60)}>▲ 分</button>
            </div>
            <div style={{ display: "flex", justifyContent: "center", gap: "5px" }}>
              <button style={timeAdjustButtonStyle} onClick={() => setHour((h) => (h + 23) % 24)}>▼ 時</button>
              <button style={timeAdjustButtonStyle} onClick={() => setMinute((m) => (m + 55) % 60)}>▼ 分</button>
            </div>
          </section>
        )}

        {/* 医院名ラベルと入力欄*/}
        {!isSuccess && (
          <section style={{ 
            fontSize: "0.9rem", 
            color: "#555", 
            fontWeight: "bold",
            display: "flex",
            flexDirection: "column",
            alignItems: "center"
            }}>
              🦷予約している歯科医院名を入力してね🦷
           
            <div style={{ width: "100%", maxWidth: 320 }}>
              <CommonInput
                type="text"
                value={title}
                placeholder="〇〇歯科クリニック"
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            </section>
        )}
      
      {/* 登録ボタン */}
      {!isSuccess && (
        <section style={{ display: "flex", justifyContent: "center", padding: "10px 0" }}>
          <div style={{ width: "100%", maxWidth: 320 }}>
            <CommonButton
              label={isSubmitting ? "登録中…" : "登録OK"}
              onClick={handleSubmit}
              disabled={isSubmitting}
            />
          </div>
        </section>
      )}
      </div>

      {errorMessage && <p style={{ color: "#e03131", textAlign: "center", fontSize: "0.7rem" }}>{errorMessage}</p>}
      
      <BottomNav />

      {/* アラートモーダル */}
      <AlertModal 
        isOpen={modalState.isOpen} 
        onClose={handleCloseModal} 
        message={modalState.message} 
      />
    </main>
  );
}

type CircleButtonProps = {
  label: string;
  color: string;
  selected: boolean;
  onClick: () => void;
};

function CircleButton({ label, color, selected, onClick }: CircleButtonProps) {
  return (
    <button
      onClick={onClick}
      style={{
        width: 85,
        height: 85,
        borderRadius: "50%",
        backgroundColor: selected ? color : "#eee",
        color: selected ? "#fff" : "#999",
        border: "none",
        fontSize: 16,
        fontWeight: "bold",
      }}
    >
      {label}
    </button>
  );
}