// frontend/src/lib/api/llm.ts

import { getAuth } from "firebase/auth";

export type AdviceResponse = {
  status: string;
  data: {
    message: string;
  };
};

export async function getAiAdvice(): Promise<AdviceResponse> {
  const auth = getAuth();
  const user = auth.currentUser;

  if (!user) {
    throw new Error("未ログインです");
  }

  const token = await user.getIdToken();

  const res = await fetch("http://localhost:8000/advice/ai", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({}),
  });

  if (!res.ok) {
    throw new Error("AIアドバイスの取得に失敗しました");
  }

  return res.json();
}
