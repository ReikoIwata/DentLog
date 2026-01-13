'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { auth } from "@/lib/infra/firebase";
import CommonButton from '@/components/ui/CommonButton';
import BottomNav from "@/components/ui/BottomNav";

export default function ReservationDetailPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // URLパラメータ (?id=...&date=...) を取得
  const eventId = searchParams.get("id");
  const eventDate = searchParams.get("date");

  const [event, setEvent] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [toastStatus, setToastStatus] = useState<'confirm' | 'success' | null>(null);

  // データのフェッチ処理
  useEffect(() => {
    const fetchDetail = async () => {
      const token = await auth.currentUser?.getIdToken();
      if (!token || !eventId || !eventDate) {
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/calendar/events/${eventDate}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        if (res.ok) {
          const events = await res.json();
          // リストの中からURLのIDと一致するものを探す
          const target = events.find((e: any) => String(e.id) === String(eventId));
          setEvent(target);
        }
      } catch (err) {
        console.error("データ取得失敗", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [eventId, eventDate]);

  //  削除処理
  const executeDelete = async () => {
    const token = await auth.currentUser?.getIdToken();
    if (!token || !eventId) return;

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/calendar/events/${eventId}`,
        {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (res.ok) {
        setToastStatus('success');
        setTimeout(() => {
          setToastStatus(null);
          router.push('/protected/reservations/calendar');
        }, 2000);
      }
    } catch (err) {
      console.error("削除失敗", err);
    }
  };

  // 日付と時間の表示用フォーマット
  const formatDisplay = (dateStr: string) => {
    const d = new Date(dateStr);
    const dayOfWeek = d.toLocaleDateString("ja-JP", { weekday: "short" });
    return {
      dateText: `${d.getMonth() + 1}月${d.getDate()}日(${dayOfWeek})`,
      timeText: `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")} 〜`
    };
  };

  if (loading) return <div style={styles.outerWrapper}>読み込み中...</div>;
  if (!event) return <div style={styles.outerWrapper}>予約情報が見つかりませんでした</div>;

  const { dateText, timeText } = formatDisplay(event.date);

  // 健診かどうかの判定
  const isCheckup = event.type === "checkup" || event.type === "健診";
  // バッジの背景色
  const badgeBackgroundColor = isCheckup ? '#81d4fa' : '#ff8a80'; 

  return (
    <main style={styles.outerWrapper}>
      <div style={styles.container}>
        <div style={styles.header}>
          <h3 style={styles.headerTitle}>予定の詳細</h3>
        </div>

        <div style={styles.mainContent}>
          <div style={styles.infoWrapper}>
            <div style={styles.textGroup}>
              <div style={styles.primaryText}>{dateText}</div>
              <div style={styles.primaryText}>{timeText}</div>
              <div style={styles.primaryText}>『{event.title || "きりん病院"}』で</div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '15px' }}>
                <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#333' }}></span>
                <div style={{ ...styles.detailBadge, backgroundColor: badgeBackgroundColor, marginTop: 0 }}>
                  {isCheckup ? "健診" : "治療"}
                </div>
                <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#333' }}></span>
              </div>
            </div>
            
            <div style={styles.imageRightContainer}>
              <Image 
                src="/image/apointment.png" 
                alt="apointment" 
                width={128} 
                height={128}
                priority
                style={{ objectFit: 'contain' }}
              />
            </div>
          </div>

          <div style={styles.messageBox}>
            <p style={styles.messageText}>の予定が入っています✨</p>
            <p style={{ ...styles.messageText, fontSize: '14px', marginTop: '30px', opacity: 0.8 }}>大切な予約です🦷</p>
          </div>

          {/* 削除アクション部分は変更なし */}
          <div style={styles.bottomSection}>
            <div style={styles.deleteActionArea}>
              <div style={styles.overlayImage}>
                <Image 
                  src="/image/delete.png" 
                  alt="delete" 
                  width={110} 
                  height={110} 
                  style={{ objectFit: 'contain' }}
                />
              </div>

              <div style={styles.buttonWrapper}>
                <CommonButton
                  label="✖ 削除する"
                  customColor="#ff7675"
                  onClick={() => setToastStatus('confirm')}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <BottomNav />

      {/* トースト */}
      {toastStatus === 'confirm' && (
        <div style={styles.toastContainer}>
          <p style={{ margin: '0 0 12px 0' }}>本当に削除しますか？🦷</p>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
            <button onClick={executeDelete} style={styles.toastBtnConfirm}>はい</button>
            <button onClick={() => setToastStatus(null)} style={styles.toastBtnCancel}>いいえ</button>
          </div>
        </div>
      )}

      {toastStatus === 'success' && (
        <div style={styles.toastContainer}>
          予約を削除しました！✨
        </div>
      )}
    </main>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  outerWrapper: {
    backgroundColor: '#e0f2f1',
    height: '90dvh', 
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    position: 'relative'
  },
  container: {
    flex: 1,
    width: '85%',
    maxWidth: '375px',
    margin: '35px auto', 
    backgroundColor: '#fff',
    borderRadius: '30px',
    padding: '20px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden'
  },
  header: {
    display: 'flex',
    justifyContent: 'center',
    paddingBottom: '10px',
    flexShrink: 0
  },
  headerTitle: {
    margin: '10px 0',
    fontSize: '24px',
    fontWeight: 'bold'
  },
  mainContent: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    overflowY: 'auto' 
  },
  infoWrapper: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '20px',
    marginTop: '10px',
    position: 'relative',
    minHeight: '160px' 
  },
  textGroup: {
    flex: 1,
    zIndex: 1 
  },
  primaryText: {
    fontSize: '22px', 
    fontWeight: 'bold',
    color: '#333',
    lineHeight: '1.4'
  },
  imageRightContainer: {
    position: 'absolute', 
    right: '0px',
    top: '50%',
    transform: 'translateY(-50%)',
    zIndex: 120,
    pointerEvents: 'none' 
  },
  detailBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#81d4fa',
    color: 'white',
    padding: '8px 20px',
    borderRadius: '30px',
    fontSize: '18px',
    fontWeight: 'bold',
    marginTop: '15px'
  },
  messageBox: {
    textAlign: 'center',
    marginTop: 'auto',
    marginBottom: '20px'
  },
  messageText: {
    margin: 0, 
    fontSize: '20px', 
    color: '#555', 
    fontWeight: 'bold'
  },
  bottomSection: {
    paddingTop: '20px',
    borderTop: '1px solid #f0f0f0',
    flexShrink: 0
  },
  deleteActionArea: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    position: 'relative',
    height: '100px',
    width: '100%'
  },
  overlayImage: {
    position: 'absolute',
    left: '0px',
    top: '50%',
    transform: 'translateY(-50%)',
    pointerEvents: 'none',
    zIndex: 10
  },
  buttonWrapper: {
    width: '170px',
    display: 'flex',
    justifyContent: 'center'
  },
  toastContainer: {
    position: 'fixed',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    backgroundColor: '#00796B',
    color: '#FFFFFF',
    padding: '20px 30px',
    borderRadius: '20px',
    fontSize: '1rem',
    fontWeight: 600,
    boxShadow: '0 12px 30px rgba(0,0,0,0.3)',
    zIndex: 1000,
    textAlign: 'center',
    minWidth: '260px'
  },
  toastBtnConfirm: {
    padding: '8px 20px',
    borderRadius: '8px',
    border: 'none',
    cursor: 'pointer',
    fontWeight: 'bold',
    backgroundColor: '#fff',
    color: '#00796B'
  },
  toastBtnCancel: {
    padding: '8px 20px',
    borderRadius: '8px',
    border: '1px solid #fff',
    cursor: 'pointer',
    fontWeight: 'bold',
    backgroundColor: 'transparent',
    color: '#fff'
  }
};