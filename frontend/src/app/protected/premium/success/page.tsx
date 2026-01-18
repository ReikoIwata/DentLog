// Frame11:決済完了画面
"use client";
import CommonButton from "@/components/ui/CommonButton";
import Image from "next/image";
import Link from "next/link";
import PremiumGuard from "@/lib/auth/PremiumGuard";

export default function PremiumSuccessPage() {
  return (
    <PremiumGuard>
      <main className="min-h-[80vh] flex flex-col items-center justify-center p-2 text-center">
        <div className="mb-8">
          <div className="text-6xl mb-4 animate-bounce flex justify-center">
            <Image
              src="/image/star.png"
              alt="決済完了"
              width={150}
              height={100}
              priority
            />
          </div>

          <h1 className="text-xl font-black text-gray-700 mb-2">
            決済が完了しました
          </h1>

          <section className="w-full max-w-sm bg-white border border-gray-100 p-10 mb-4 rounded-xl shadow-sm">
            <div className="text-gray-600 leading-relaxed">
              <p className="mb-6 text-">ご登録ありがとうございます!</p>
              <p className="text-sm">
                家族のアカウントを追加して <br />
                予定を管理しましょう
              </p>
            </div>
          </section>
        </div>

        <div className="w-full max-w-[200px] mx-auto flex flex-col gap-4">
          <CommonButton
            label="家族を追加する"
            href="/protected/premium/add-family"
            customColor="#D4AF37"
            className="!bg-amber-500 hover:!bg-amber-600 !text-sm !py-3 shadow-lg !rounded-[30px]"
          />
          <Link
            href="/protected/reservations/calendar"
            className="!bg-transparent !text-gray-600 !text-base"
          >
            カレンダーに戻る
          </Link>
        </div>
      </main>
    </PremiumGuard>
  );
}
