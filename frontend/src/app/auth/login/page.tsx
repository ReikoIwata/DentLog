//Frame1:ログイン画面
"use client";

import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../../../lib/firebase";
import CommonButton from "@/components/ui/CommonButton";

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
    <main>
      <h1>Frame1:ログインページ</h1>
      <div>[キャラクター画像：🦷]</div>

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

      <div>
        <input
          type="email"
          placeholder="メールアドレス"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div>
        <input
          type="password"
          placeholder="パスワード"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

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

      <div>
        <CommonButton label="ログイン" href="/protected" />
      </div>

      {/* </form> */}

      <CommonButton label="新規会員登録はこちら" href="/auth/signup" />
    </main>
  );
}
