"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getAuth } from "firebase/auth";
import { getDownloadURL, ref } from "firebase/storage";
import { storage } from "@/lib/infra/firebase";
import CommonButton from "@/components/ui/CommonButton";

type Examination = {
  id: number;
  storage_path: string;
  check_date: string;
  memo?: string;
};

export default function DocumentDetailPage() {
  const { id } = useParams();
  const router = useRouter();

  const [exam, setExam] = useState<Examination | null>(null);
  const [imageUrl, setImageUrl] = useState("");
  const [memo, setMemo] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchExam = async () => {
      const auth = getAuth();
      const user = auth.currentUser;
      if (!user) return;

      const token = await user.getIdToken();

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/examinations/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();
      setExam(data);
      setMemo(data.memo ?? "");

      const imageRef = ref(storage, data.storage_path);
      const url = await getDownloadURL(imageRef);
      setImageUrl(url);
    };

    fetchExam();
  }, [id]);

  const handleSaveMemo = async () => {
    if (!exam) return;

    setSaving(true);

    const auth = getAuth();
    const user = auth.currentUser;
    if (!user) return;

    const token = await user.getIdToken();

    await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/examinations/${exam.id}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ memo }),
      }
    );

    setExam({ ...exam, memo });
    setSaving(false);
    alert("メモを保存しました");
  };

  if (!exam) return <p>読み込み中...</p>;

  return (
    <main style={{ textAlign: "center" }}>
      <h1>Frame14: 診断書詳細</h1>

      <p>健診日：{exam.check_date}</p>

      {imageUrl && (
        <img
          src={imageUrl}
          alt="診断書画像"
          style={{ width: "90%", maxWidth: "600px" }}
        />
      )}

      {/* 👇 memo 入力 */}
      <div style={{ marginTop: "20px" }}>
        <h3>メモ</h3>
        <textarea
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
          rows={4}
          style={{ width: "90%", maxWidth: "600px" }}
        />
        <br />
        <CommonButton
          label={saving ? "保存中..." : "メモを保存"}
          onClick={handleSaveMemo}
        />
      </div>

      <br />
      <CommonButton
        label="一覧に戻る"
        onClick={() => router.push("/protected/documents")}
      />
    </main>
  );
}
