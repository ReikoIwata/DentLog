//Frame1:ログイン画面
"use client";
import Link from "next/link";
import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../../../lib/firebase";
import CommonButton from "@/components/ui/CommonButton";
import CommonInput from "@/components/ui/CommonInput";
import { useRouter } from "next/navigation"; 

export default function LoginPage() {
  const router = useRouter(); 
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async () => {
    setError(null);
    // バリデーション①：メルアドとパスどちらも入れないとエラーを返す
    if (!email || !password) {
      setError("メールアドレスとパスワードを入力してください");
      return;
    }
    // バリデーション②：メルアドに@がないとエラーを返す
    if (!email.includes("@")) {
      setError("正しいメールアドレス形式で入力してください");
      return;
    }
    try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    // 検証用：tokenが返ることをコンソール画面で確認
    const token = await userCredential.user.getIdToken();
    console.log("ID TOKEN:", token);

    // backend疎通用fetch
    const res = await fetch("http://localhost:8000/auth/me", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    
    //POSTに失敗したらエラーを返す
    if (!res.ok) {
      setError("サーバーとの通信に失敗しました");
        return;
      }

      router.push("/protected");
    } catch (err: any) {
      // Firebase Auth エラー
      console.error(err);

      if (err.code === "auth/invalid-credential") {
        setError("メールアドレスまたはパスワードが違います");
      } else if (err.code === "auth/user-not-found") {
        setError("ユーザーが存在しません");
      } else {
        setError("ログインに失敗しました");
      }
    }
  };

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
{error && (
  <p className="text-red-500 text-sm text-center">{error}</p>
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
