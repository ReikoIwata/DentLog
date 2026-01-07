//Frame9:プレミアム機能案内ページ
"use client";
import { useState } from "react";
import CommonButton from "@/components/ui/CommonButton";
import { createStripeSession } from "@/lib/api/payment";

export default function PremiumGuidePage() {
  const [loading, setLoading] = useState(false);
  /**
   * 決済開始ハンドラー
   * バックエンドAPIを呼び出し、取得したStripeチェックアウトURLへリダイレクトします
   */
  const handlePayment = async () => {
    //二重送信防止
    if (loading) return;
    setLoading(true);

    try {
      // 1. バックエンドからStripe決済セッションURLを取得
      const res = await createStripeSession();

      // 2. 取得したURLが有効であれば、Stripeの決済ページへ遷移
      if (res.checkout_url) {
        window.location.href = res.checkout_url;
      } else {
        throw new Error("決済URLが取得できませんでした");
      }
    } catch (error) {
      console.error("Payment Error:", error);
      alert("決済画面への移動に失敗しました。もう一度お試しください。");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="p-4 text-center">
      <section className="bg-amber-50 border-3 border-amber-200 p-10 mb-10 rounded-xl shadow-sm">
        <h2 className="text-amber-800 font-bold text-lg">プレミアムプラン</h2>
        <ul className="text-gray-700 inline-block my-6 text-base">
          <li>家族アカウントの追加</li>
        </ul>
        <p className="text-xl font-bold text-amber-600">月額：¥100</p>
      </section>

      <div className="max-w-[240px] mx-auto flex flex-col gap-4 mt-8">
        <CommonButton
          label={loading ? "準備中..." : "プレミアムに申し込む"}
          onClick={handlePayment}
          className="!bg-amber-500 hover:!bg-amber-600 !text-sm !py-3 shadow-lg !rounded-[30px]"
        />

        <CommonButton
          label="閉じる"
          href="/protected/reservations/calendar"
          className="!bg-transparent !text-gray-600 !text-base"
        />
      </div>
    </main>
  );
}
