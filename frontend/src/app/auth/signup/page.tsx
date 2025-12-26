//Frame2:新規会員登録
"use client";
import { useState } from "react";
import Link from "next/link";
import CommonButton from "@/components/ui/CommonButton";
import CommonInput from "@/components/ui/CommonInput";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../../../lib/firebase";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSignup = async () => {
  setError(null);

  // 入力バリデーション
  if (!name || !email || !password) {
    setError("すべての項目を入力してください");
    return;
  }

  if (!email.includes("@")) {
    setError("正しいメールアドレス形式で入力してください");
    return;
  }

  if (password.length < 6) {
    setError("パスワードは6文字以上で入力してください");
    return;
  }

  try {
    // Firebase Auth：主処理
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    const token = await userCredential.user.getIdToken();

    // backend 登録：失敗してもwarnで止める
    try {
      const res = await fetch("http://localhost:8000/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name, email }),
      });

      if (!res.ok) {
        console.warn("backend signup failed:", res.status);
      }
    } catch (e) {
      console.warn("backend signup error:", e);
    }

    // ===== 登録成功 → Frame13 完了画面 =====
    router.push("/auth/signup/complete");

  } catch (err: any) {
    console.error(err);

    if (err.code === "auth/email-already-in-use") {
      setError("このメールアドレスは既に登録されています");
    } else {
      setError("登録に失敗しました");
    }
  }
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

      {/* エラーメッセージ */}
      {error && <p className="text-red-500 text-sm">{error}</p>}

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
