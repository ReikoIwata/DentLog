"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/infra/firebase";

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (!user) {
        router.replace("/auth/login");
      } else {
        setChecking(false);
      }
    });

    return () => unsub();
  }, [router]);

  // ログイン判定中のチラ見え防止
  if (checking) {
    return <div>Loading...</div>;
  }

  return <>{children}</>;
}
