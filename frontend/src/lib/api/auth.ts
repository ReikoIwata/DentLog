import { LoginInput,SignupInput } from "@/types/auth";
import { auth } from "@/lib/infra/firebase";
import { 
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    updateProfile,
 } from "firebase/auth";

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

export async function signup({ name, email, password }: SignupInput) {
  const credential = await createUserWithEmailAndPassword(
    auth,
    email,
    password
  );

  await updateProfile(credential.user, { displayName: name });

  const token = await credential.user.getIdToken();

// backendにユーザーを登録
  await fetch("http://localhost:8000/auth/signup", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ name, email }),
  });
}