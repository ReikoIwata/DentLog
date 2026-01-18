//Frame13:登録完了案内

"use client";
import CommonButton from "@/components/ui/CommonButton";
import { useEffect } from "react";

export default function SignupCompletePage() {
  useEffect(() => {
    // 新規登録ユーザーにはトップ画面ガイドを再表示する
    localStorage.removeItem("hasSeenToothGuide");
  }, []);
  return (
    <main className="flex-1 w-full flex flex-col items-center justify-center px-10 text-center">
      <div className="mb-10 animate-bounce">
        <div className="mt-20 w-16 h-16 bg-[#7dd3c0] rounded-full flex items-center justify-center shadow-lg">
          <span className="text-4xl">✨</span>
        </div>
      </div>

      <h1 className="text-2xl font-bold text-gray-700 mb-5">
        ようこそDentLogへ！
      </h1>

      <div className="space-y-2 mb-10">
        <p className="text-lg text-gray-600">
          会員登録が完了しました！
          <br /> 今日からあなたの歯の健康を
          <br />
          一緒に守っていきましょう！
        </p>
      </div>

      {/* 次に進むボタン */}
      <div className="w-full max-w-[300px]">
        <CommonButton label="はじめる" href="/protected" />
      </div>
    </main>
  );
}
