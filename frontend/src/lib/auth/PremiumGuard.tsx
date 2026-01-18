"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/infra/firebase";

export default function PremiumGuard({ children }: { children: React.ReactNode }) {
  const [isChecking, setIsChecking] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const checkPremiumStatus = async () => {
      // 1. Firebaseのログイン状態確認
      const user = auth.currentUser;
      const token = await user?.getIdToken();

      if (!token) {
        router.replace("/login");
        return;
      }

      try {
        // 2. サーバーからユーザー詳細（Stripeステータス含む）を取得
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/family/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        
        if (res.ok) {
          const userData = await res.json();
          // 3. activeでなければ案内ページへ強制送還
          if (userData.stripe_status !== "active") {
            router.replace("/protected/premium");
          } else {
            setIsChecking(false); // OKならコンテンツを表示
          }
        } else {
          router.replace("/protected/premium");
        }
      } catch (err) {
        console.error("Premium check error:", err);
        router.replace("/protected/premium");
      }
    };

    checkPremiumStatus();
  }, [router]);

  // チェック中は真っ白や「読み込み中」にして、一瞬でも中身が見えるのを防ぐ
  if (isChecking) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-500">確認中...</p>
      </div>
    );
  }

  return <>{children}</>;
}