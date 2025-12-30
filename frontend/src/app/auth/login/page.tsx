//Frame1:ログイン画面
"use client";
import Link from "next/link";
import { useState } from "react";
import CommonButton from "@/components/ui/CommonButton";
import CommonInput from "@/components/ui/CommonInput";
import { useLogin } from "@/lib/auth/useLogin"; 
import { authErrorTextClass } from "@/styles/auth";

export default function LoginPage() {
  const {
  email, 
  password,
  error,
  setEmail,
  setPassword,
  handleLogin,
  } = useLogin();
  
    // バリデーションエラーをvalidateLoginInputに集約
    // const validationError = validateLoginInput(email, password);
    // if (validationError) {
    //   setError(validationError);
    //   return;
    // }

    // try {
    // await loginUser( { email,password });
    //   // 認証成功 → protected画面へ遷移できる
    //   router.push("/protected");
    // } catch (err: any) {
    //   // Firebase Auth/backend エラーの場合はerror
    //   console.error(err);

    //   if (err.code === "auth/invalid-credential") {
    //     setError("メールアドレスまたはパスワードが違います");
    //   } else if (err.code === "auth/user-not-found") {
    //     setError("ユーザーが存在しません");
    //   } else {
    //     setError("ログインに失敗しました");
    //   }
    // }
  // };

  return (
    <main className="flex-1 w-full flex flex-col items-center justify-center px-8 space-y-4">
      <h1 className="text-xl font-bold text-gray-700 mb-2">ログイン</h1>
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

      {/* ★ バリデーション / エラーメッセージ表示 */}
      {error && (<p className={authErrorTextClass}>{error}</p>
)}

      <div className="w-full max-w-[300px]">
        <CommonButton label="ログイン" onClick={handleLogin}  />
      </div>

      {/* </新規会員登録form> */}

      <Link
        href="/auth/signup"
        className="block text-[#66C2B2] text-center text-lg font-bold hover:underline pt-2"
      >
        新規会員登録はこちら
      </Link>
    </main>
  );
}