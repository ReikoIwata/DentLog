import { getAuth } from "firebase/auth";

export type PaymentResponse = {
  status: string;
  checkout_url: string;
};

export async function createStripeSession(): Promise<PaymentResponse> {
  const auth = getAuth();
  const user = auth.currentUser;

  if (!user) {
    throw new Error("未ログインです");
  }

  // Firebaseから最新のIDトークンを取得
  const token = await user.getIdToken();

  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  if (!API_BASE_URL) {
    throw new Error("API_BASE_URL is not defined");
  }

  const res = await fetch(`${API_BASE_URL}/payment/create-session`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    // バックエンド側がリクエストボディを必要とする場合は {} を送る
    body: JSON.stringify({}),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.detail || "決済セッションの作成に失敗しました");
  }

  return res.json();
}