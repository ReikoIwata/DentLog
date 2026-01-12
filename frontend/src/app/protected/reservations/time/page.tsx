"use client";

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { auth } from "@/lib/infra/firebase";
import CommonButton from '@/components/ui/CommonButton';
import BottomNav from "@/components/ui/BottomNav";

// スタイル定数（ReservationTimePageの雰囲気に合わせる場合はここを調整）
const LIGHT_GREEN_BG = "#E8F7F3";

export default function ReservationDetailPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // URLからIDと日付を取得
  const eventId = searchParams.get("id");
  const eventDate = searchParams.get("date");

  const [event, setEvent] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [toastStatus, setToastStatus] = useState<'confirm' | 'success' | null>(null);

  // 1. データのフェッチ処理（カレンダーページの成功例に準拠）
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
          // リストから対象のIDを探す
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

  // 2. 削除処理（バックエンドのDELETEエンドポイントへ）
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
      console.error("削除に失敗しました", err);
    }
  };

  // 3. 日付フォーマットのヘルパー
  const formatDisplayDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const dayOfWeek = date.toLocaleDateString("ja-JP", { weekday: "short" });
    return {
      dateText: `${date.getMonth() + 1}月${date.getDate()}日(${dayOfWeek})`,
      timeText: `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")} 〜`
    };
  };

  if (loading) return <div style={styles.wrapper}>読み込み中...</div>;
  if (!event) return <div style={styles.wrapper}>予約情報が見つかりませんでした</div>;

  const { dateText, timeText } = formatDisplayDate(event.date);

  return (
    <div style={styles.wrapper}>
      <div style={styles.container}>
        {/* ヘッダー */}
        <div style={styles.header}>
          <h3 style={styles.headerTitle}>予定の詳細</h3>
        </div>

        {/* メイン：予約情報表示 */}
        <div style={styles.mainContent}>
          <div style={styles.infoWrapper}>
            <div style={styles.textGroup}>
              <div style={styles.primaryText}>{event.title}</div>
              <div style={styles.primaryText}>{dateText}</div>
              <div style={styles.primaryText}>{timeText}</div>
              
              {/* バッジ：スキーマのtypeに合わせて表示を切り替え */}
              <div style={styles.detailBadge}>
                {event.type === "checkup" || event.type === "健診" ? "健診" : "治療"}
              </div>
            </div>
            
            {/* 右側：apointment.png（大きく表示） */}
            <div style={styles.imageRightContainer}>
              <Image 
                src="/image/apointment.png" 
                alt="apointment" 
                width={170} 
                height={170} 
                priority
                style={{ objectFit: 'contain' }}
              />
            </div>
          </div>

          <div style={styles.messageBox}>
            <p style={styles.messageText}>大切な予約データです🦷</p>
          </div>
        </div>

        {/* 下部：削除アクション */}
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

      <BottomNav />

      {/* 削除確認トースト */}
      {toastStatus === 'confirm' && (
        <div style={styles.toastContainer}>
          <p style={{ margin: '0 0 12px 0' }}>本当に削除しますか？🦷</p>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
            <button onClick={executeDelete} style={styles.toastBtnConfirm}>はい</button>
            <button onClick={() => setToastStatus(null)} style={styles.toastBtnCancel}>いいえ</button>
          </div>
        </div>
      )}

      {/* 削除成功トースト */}
      {toastStatus === 'success' && (
        <div style={styles.toastContainer}>
          予約を削除しました！✨
        </div>
      )}
    </div>
  );
}

// デザインを維持するためのスタイル定義
const styles: { [key: string]: React.CSSProperties } = {
  wrapper: {
    backgroundColor: '#e0f2f1',
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px',
    paddingBottom: '80px', // BottomNav用
  },
  container: {
    width: '100%',
    maxWidth: '375px',
    height: '80vh', 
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
    paddingBottom: '10px'
  },
  headerTitle: {
    margin: 0,
    fontSize: '28px',
    fontWeight: 'bold'
  },
  mainContent: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column'
  },
  infoWrapper: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '30px',
    marginTop: '20px',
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
    right: '-20px',
    top: '50%',
    transform: 'translateY(-50%)',
    zIndex: 100,
    pointerEvents: 'none'
  },
  detailBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#81d4fa',
    color: 'white',
    padding: '8px 24px',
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
    fontSize: '16px', 
    color: '#555', 
    fontWeight: 'bold'
  },
  bottomSection: {
    paddingTop: '10px',
    borderTop: '1px solid #f0f0f0'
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
    left: '10px',
    top: '50%',
    transform: 'translateY(-50%)',
    pointerEvents: 'none',
    zIndex: 10
  },
  buttonWrapper: {
    width: '150px',
    zIndex: 5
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
    backgroundColor: '#fff',
    color: '#00796B',
    fontWeight: 'bold',
    cursor: 'pointer'
  },
  toastBtnCancel: {
    padding: '8px 20px',
    borderRadius: '8px',
    border: '1px solid #fff',
    backgroundColor: 'transparent',
    color: '#fff',
    fontWeight: 'bold',
    cursor: 'pointer'
  }
};