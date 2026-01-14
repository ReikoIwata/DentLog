"use client";
import Link from "next/link";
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
  const [toast, setToast] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    const fetchExam = async () => {
      const auth = getAuth();
      const user = auth.currentUser;
      if (!user) return;

      const token = await user.getIdToken();

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/examinations/${id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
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

    setToast("メモを保存しました！");
    setTimeout(() => {
      setToast(null);
    }, 1500);
  };

  if (!exam) return <p>読み込み中...</p>;

  return (
    <main style={{ textAlign: "center", padding: "16px" }}>
      {/* 健診日 + mirror */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "8px",
          marginBottom: "12px",
        }}
      >
        <img
          src="/image/mirror.png"
          alt="確認中の歯ちゃん"
          style={{ width: "36px", height: "auto" }}
        />
        <p style={{ margin: 0 }}>健診日：{exam.check_date}</p>
      </div>

      {/* 診断書画像 */}
      {imageUrl && (
        <img
          src={imageUrl}
          alt="診断書画像"
          onClick={() => setShowPreview(true)}
          style={{
            width: "96%",
            maxWidth: "720px",
            marginBottom: "16px",
            cursor: "zoom-in",
            borderRadius: "8px",
          }}
        />
      )}

      {/* 👇 画像拡大モーダル */}
      {showPreview && (
        <div
          onClick={() => setShowPreview(false)}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.7)",
            zIndex: 1000,
            overflow: "auto", // ← 重要：スクロール許可
            padding: "16px",
          }}
        >
          <img
            src={imageUrl}
            alt="診断書拡大"
            style={{
              display: "block",
              margin: "0 auto",
              width: "auto",
              height: "auto",
              minWidth: "100%",
              backgroundColor: "#fff",
              borderRadius: "8px",
            }}
          />
        </div>
      )}

      {/* メモ */}
      <div style={{ marginTop: "12px" }}>
        <h3>メモ</h3>
        <textarea
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
          rows={3}
          placeholder={`歯医者さんから言われたことをメモしよう
        例：右下の奥歯を意識して磨くなど`}
          style={{
            width: "90%",
            maxWidth: "600px",
            backgroundColor: "#FFFFFF",
            border: "1px solid #333",
            borderRadius: "8px",
            padding: "12px",
            fontSize: "0.9rem",
            lineHeight: "1.4",
            boxSizing: "border-box",
          }}
        />
        <div className="max-w-[150px] mx-auto flex flex-col gap-4 mt-6 mb-3">
          <CommonButton
            label={saving ? "保存中..." : "メモを保存"}
            onClick={handleSaveMemo}
          />
        </div>
      </div>

      <Link
        href="/protected/documents"
        className="!bg-transparent !text-gray-600 !text-base"
      >
        一覧に戻る
      </Link>

      {/* ✅ Toast */}
      {toast && (
        <div
          style={{
            position: "fixed",
            top: "55%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            backgroundColor: "#00796B",
            color: "#FFFFFF",
            padding: "14px 24px",
            borderRadius: "16px",
            fontSize: "0.95rem",
            fontWeight: 600,
            boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
            zIndex: 2000,
            textAlign: "center",
            minWidth: "220px",
          }}
        >
          {toast}
        </div>
      )}
    </main>
  );
}
