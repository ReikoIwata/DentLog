"use client";
import Link from "next/link";
import { useState } from "react";
<<<<<<< Updated upstream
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
=======
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../../../lib/firebase";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault(); // ★ これ必須（勝手な遷移を止める）
    setError("");

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      console.log("LOGIN user:", userCredential.user);
      console.log("auth.currentUser after login:", auth.currentUser);

      // ★ ログイン成功後にだけ遷移
      router.push("/protected");
    } catch (err) {
      console.error(err);
      setError("ログインに失敗しました");
    }
  };

  return (
    <main>
      <h1>ログイン</h1>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="メール"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="パスワード"
        />

        <button type="submit">ログイン</button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </main>
  );
}
>>>>>>> Stashed changes
