import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/infra/firebase";

type LoginInput = {
  email: string;
  password: string;
};

export async function loginUser({ email, password }: LoginInput) {
  // Firebase Auth：ログイン
  const userCredential = await signInWithEmailAndPassword(
    auth,
    email,
    password
  );

  // ID トークンをFirebaseから取得
  const token = await userCredential.user.getIdToken();

  // backendの疎通確認（認証のチェックをする）
  const res = await fetch("http://localhost:8000/auth/me", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("backend authentication failed");
  }

  // 必要なら将来返す
  return {
    token,
  };
}
