"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "@/lib/infra/firebase";
import Image from "next/image";

export default function AuthGuard({ children }: { children: React.ReactNode }) {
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
      {/* ログアウトボタン（右上固定） */}
      <button
        onClick={handleLogout}
        className="
        fixed top-2 right-2
        z-50
        p-2
      "
      >
        <Image
          src="/icons8-出口-50.png"
          alt="ログアウト"
          width={24}
          height={24}
        />
      </button>

      <main>{children}</main>
    </>
  );
}
