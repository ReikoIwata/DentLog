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

  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  if (!API_BASE_URL) {
    throw new Error("API_BASE_URL is not defined");
  }

  const res = await fetch(`${API_BASE_URL}/advice/ai`, {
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
