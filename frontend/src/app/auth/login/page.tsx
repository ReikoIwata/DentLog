//Frame1:ログイン画面
"use client";
import Link from "next/link";
import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../../../lib/firebase";
import CommonButton from "@/components/ui/CommonButton";
import CommonInput from "@/components/ui/CommonInput";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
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

    if (!res.ok) {
      console.error("API ERROR:", res.status);
      return;
    }

    const data = await res.json();
    console.log("API RESPONSE:", data);
  };

  return (
    <main className="flex-1 w-full flex flex-col items-center justify-center px-8 space-y-4">
      {/* <form
        onSubmit={(e) => {
          e.preventDefault();
          handleLogin();
        }}
        > */}

      {/* <div>
          <input type="text" placeholder="名前" />
        </div>
        <div>
          <input type="email" placeholder="メールアドレス" />
        </div>
        <div>
          <input type="password" placeholder="パスワード" />
        </div> */}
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

      {/* <button type="submit">ログイン</button>
      </form>
      <a href="/auth/signup">新規会員登録はこちら</a> */}

      {/* href は一旦外す：検証用
        <button type="button" onClick={handleLogin}>
          ログイン（検証）
        </button>
      </form>
    </main>
  );
} */}

      <div className="w-full max-w-[300px]">
        <CommonButton label="ログイン" href="/protected" />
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
