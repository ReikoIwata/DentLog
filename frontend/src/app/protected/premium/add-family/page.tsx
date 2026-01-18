// //Frame15：ユーザー追加入力ページ
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/infra/firebase";
import CommonButton from "@/components/ui/CommonButton";
import CommonInput from "@/components/ui/CommonInput";
import Link from "next/link";
import Image from "next/image";
import PremiumGuard from "@/lib/auth/PremiumGuard";

export default function AddFamilyPage() {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const PREMIUM_GOLD = "#D4AF37";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;

    setLoading(true);
    try {
      const token = await auth.currentUser?.getIdToken();
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/family/add`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name: name,
            relation_type: "家族",
          }),
        }
      );

      if (response.ok) {
        // カレンダーページへ戻り、トーストを表示させるためのパラメータを付与
        router.push("/protected/reservations/calendar?success=true");
      } else {
        alert("追加に失敗しました");
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <PremiumGuard>
      <main className="p-10 flex flex-col items-center min-h-[80vh] bg-transparent">
        {/* 画像の配置部分 */}
        <div className="-mb-5 flex justify-center">
          <Image
            src="/family.png"
            alt="家族"
            width={220}
            height={220}
            priority
          />
        </div>

        <h1 className="text-xl font-black mb-2 text-amber-700 tracking-wider">
          家族を追加する
        </h1>
        <p className="text-base text-gray-600 mb-10">
          追加するとカレンダーで
          <br />
          予定を切り替えられます
        </p>

        <form
          onSubmit={handleSubmit}
          className="w-full max-w-[300px] flex flex-col gap-2"
        >
          <div className="text-center w-full">
            <CommonInput
              type="text"
              placeholder="例：歯ちゃん"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border-amber-200 focus:border-amber-500 focus:ring-amber-500"
            />
          </div>

          <div style={{ marginTop: "10px" }}>
            <CommonButton
              type="submit"
              label={loading ? "送信中..." : "家族を追加する"}
              disabled={loading || !name}
              customColor={PREMIUM_GOLD}
            />
            <Link
              href="/protected/reservations/calendar"
              className="block text-center text-gray-500 text-sm transition-colors mt-4"
            >
              今は戻る
            </Link>
          </div>
        </form>
      </main>
    </PremiumGuard>
  );
}
