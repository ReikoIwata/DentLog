"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../../../lib/firebase";

export default function AuthGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const initialized = useRef(false);
  
  // userが未ログインならリダイレクト＝ガード
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
        console.log("AuthGuard user:", user);
        console.log("auth.currentUser:", auth.currentUser);
      
      //userが未ログインの場合はログイン画面へ
      if (!user) {
        router.replace("/auth/login");
        // ログイン済みならprotected画面を見せる
        } else {
        setChecking(false);
      }
    });

    return () => unsub();
  }, [router]);
  
  // ログアウト処理
  const handleLogout = async () => {
    await signOut(auth);
    router.replace("/auth/login");
  };

  // ログイン判定中のprotectedページチラ見え防止：待機壁
  if (checking) {
    return <div>Loading...</div>;
  }

  return (
  <>
      {/* protected 共通ヘッダー */}
      <header style={{ padding: "8px", textAlign: "right" }}>
        <button onClick={handleLogout}>ログアウト</button>
      </header>

      <main>{children}</main>
    </>
  );
}