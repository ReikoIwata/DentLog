//Frame2:新規会員登録
"use client";
import { useState } from "react";
import Link from "next/link";
import CommonButton from "@/components/ui/CommonButton";
import CommonInput from "@/components/ui/CommonInput";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    // ここにFirebaseの登録ロジックを記述
    console.log("登録情報:", { name, email, password });
  };

  return (
    /* ログイン画面と共通のレイアウト設定 */
    <main className="flex-1 w-full flex flex-col items-center justify-center px-8 space-y-4">
      <h1 className="text-xl font-bold text-gray-700 mb-2">新規会員登録</h1>

      {/* 入力フォームエリア */}
      <div className="w-full max-w-xs space-y-4">
        <CommonInput
          type="text"
          placeholder="名前"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <CommonInput
          type="email"
          placeholder="メールアドレス"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <CommonInput
          type="password"
          placeholder="パスワード"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      {/* ボタンエリア：親divでサイズを制限 */}
      <div className="w-full max-w-[300px] pt-4 space-y-6">
        <CommonButton label="登録" onClick={handleSignup} />

        <Link
          href="/auth/login"
          className="block text-center text-[#66C2B2] text-lg font-bold hover:underline"
        >
          ログイン画面へ戻る
        </Link>
      </div>
    </main>
  );
}
