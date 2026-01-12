'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import CommonButton from '@/components/ui/CommonButton';
// フッターコンポーネントをインポート
import BottomNav from "@/components/ui/BottomNav";

export default function ReservationDetailPage() {
  const router = useRouter();
  const [toastStatus, setToastStatus] = useState<'confirm' | 'success' | null>(null);

  const executeDelete = () => {
    setToastStatus('success');
    setTimeout(() => {
      setToastStatus(null);
      // カレンダーページへ戻る
      router.push('/protected/reservations/calendar');
    }, 2000);
  };

  return (
    <main style={styles.outerWrapper}>
      <div style={styles.container}>
        {/* ヘッダー */}
        <div style={styles.header}>
          <h3 style={styles.headerTitle}>予定の詳細</h3>
        </div>

        {/* メイン部分: overflowY: 'auto' でスクロール可能に */}
        <div style={styles.mainContent}>
          <div style={styles.infoWrapper}>
            {/* 左側：テキスト情報 */}
            <div style={styles.textGroup}>
              <div style={styles.primaryText}>きりん病院</div>
              <div style={styles.primaryText}>1月23日(金)</div>
              <div style={styles.primaryText}>10:00 〜</div>
              <div style={styles.detailBadge}>健診</div>
            </div>
            
            {/* 右側：apointment.png */}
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

          {/* メッセージ */}
          <div style={styles.messageBox}>
            <p style={styles.messageText}>大切な予約です🦷</p>
          </div>

          {/* 削除欄エリア */}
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

      {/* フッターを最下部に配置 */}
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
  // 画面全体を制御する外枠
  outerWrapper: {
    backgroundColor: '#e0f2f1',
    height: '100dvh', // 画面の高さに固定
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    position: 'relative'
  },
  container: {
    flex: 1, // フッター以外のスペースをすべて使う
    width: '100%',
    maxWidth: '375px',
    margin: '20px auto', // 中央寄せ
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
    overflowY: 'auto' // 内容が多い場合に内部でスクロール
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
    fontSize: '24px', 
    fontWeight: 'bold',
    color: '#333',
    lineHeight: '1.3'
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
    fontSize: '16px', 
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