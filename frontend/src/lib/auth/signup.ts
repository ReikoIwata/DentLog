import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/infra/firebase";

export async function signupUser({
  name,
  email,
  password,
}: {
  name: string;
  email: string;
  password: string;
}) {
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
}
