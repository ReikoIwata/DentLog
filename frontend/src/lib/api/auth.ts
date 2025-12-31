import { LoginInput } from "@/types/auth";
import { auth } from "@/lib/infra/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

export async function login({ email, password }: LoginInput) {
  const credential = await signInWithEmailAndPassword(
    auth,
    email,
    password
  );

  const token = await credential.user.getIdToken();

  // backend 疎通確認（認証チェック）
  await fetch("http://localhost:8000/auth/me", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}
