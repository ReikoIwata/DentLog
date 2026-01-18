//Frame2:新規会員登録
"use client";

import Link from "next/link";
import CommonButton from "@/components/ui/CommonButton";
import CommonInput from "@/components/ui/CommonInput";
import { useSignup  } from "@/lib/auth/useSignup";
import { authErrorTextClass } from "@/styles/auth";

export default function SignupPage() {
 const {
  name, 
  email, 
  password, 
  error,
  setName,
  setEmail,
  setPassword,
  handleSignup,
} = useSignup();

  return (
    /* ログイン画面と共通のレイアウト設定 */
    <main className="flex-1 w-full flex flex-col items-center justify-center px-8 space-y-4">
      <h1 className="text-xl font-bold text-gray-600 mb-2">新規会員登録</h1>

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
          placeholder="パスワード：6文字以上"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      {/* エラーメッセージ */}
      {error && (
        <p className={`${authErrorTextClass} whitespace-pre-wrap text-center`}>
          {error}
          </p>
        )}

      {/* ボタンエリア：親divでサイズを制限 */}
      <div className="w-full max-w-[300px] pt-1 space-y-6">
        <CommonButton label="登録" onClick={handleSignup} />

        <Link
          href="/auth/login"
          className="block text-center text-[#66C2B2] text-lg font-bold hover:underline -mt-2"
        >
          ログイン画面へ戻る
        </Link>
      </div>
    </main>
  );
}
