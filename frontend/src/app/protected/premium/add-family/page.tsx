//Frame15：ユーザー追加入力ページ
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/infra/firebase";
import CommonButton from "@/components/ui/CommonButton";

export default function AddFamilyPage() {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;

    setLoading(true);
    try {
      const token = await auth.currentUser?.getIdToken();
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/family/add`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name: name,
            relation_type: "家族", // 必要に応じてセレクトボックスで変更可能に
          }),
        }
      );

      if (response.ok) {
        router.push("/protected/reservations/calendar?success=true");
      } else {
        alert("追加に失敗しました");
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <main style={{ padding: "20px" }}>
      <h1>ユーザーを追加する</h1>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "20px" }}>
          <label>名前</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="ここに記入"
            style={{ padding: "10px", width: "200px" }}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            padding: "10px 20px",
            backgroundColor: "#7DD3C0",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: loading ? "not-allowed" : "pointer",
          }}
        >
          {loading ? "送信中..." : "決定"}
        </button>
      </form>
    </main>
  );
}
