"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import CommonButton from "@/components/ui/CommonButton";
import { ref, uploadBytes } from "firebase/storage";
import { storage } from "@/lib/infra/firebase";
import { getAuth } from "firebase/auth";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export default function DocumentUploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [checkDate, setCheckDate] = useState<string>("");
  const [toast, setToast] = useState<string | null>(null);
  const router = useRouter();

  const handleConfirmUpload = async () => {
    if (!file) {
      setToast("画像を選択してください");
      return;
    }
    if (!checkDate) {
      setToast("健診日を選択してください");
      return;
    }

    const auth = getAuth();
    const user = auth.currentUser;
    if (!user || !API_BASE_URL) {
      setToast("ログイン情報またはAPI設定エラー");
      return;
    }

    try {
      // ① Firebase Storage
      const filePath = `documents/${user.uid}/${Date.now()}_${file.name}`;
      const storageRef = ref(storage, filePath);
      await uploadBytes(storageRef, file);

      // ② API 登録
      const token = await user.getIdToken();
      const res = await fetch(`${API_BASE_URL}/examinations`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          storage_path: filePath,
          check_date: checkDate,
        }),
      });

      if (!res.ok) throw new Error("API error");

      // ✅ toast 表示 → 少し待って遷移
      setToast("アップロードが完了しました！");
      setTimeout(() => {
        router.push("/protected/documents");
      }, 1500);
    } catch (err) {
      console.error(err);
      setToast("アップロードに失敗しました");
    }
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        padding: "10px 16px",
        textAlign: "center",
        position: "relative",
      }}
    >
      {/* 👇 appointment.png 用の余白 */}
      <div style={{ height: "120px" }} />

      {/* 👇 案内ビジュアル */}
      <div
        style={{
          position: "absolute",
          top: "-20px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "160px",
          zIndex: 10,
        }}
      >
        <img
          src="/image/appointment.png"
          alt="健診スケジュール案内"
          style={{ width: "100%", height: "auto" }}
        />
      </div>

      {/* ファイル入力 */}
      <input
        type="file"
        accept="image/*"
        id="fileInput"
        style={{ display: "none" }}
        onChange={(e) => {
          if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
          }
        }}
      />

      {/* アップロードエリア */}
      <label
        htmlFor="fileInput"
        style={{
          width: "220px",
          height: "220px",
          margin: "0 auto 16px",
          border: "2px dashed #B6E5D8",
          borderRadius: "12px",
          backgroundColor: "#FFFFFF",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          fontSize: "0.9rem",
          color: "#666",
          lineHeight: 1.4,
        }}
      >
        📸
        <br />
        ここをクリック
      </label>

      {file && (
        <p style={{ fontSize: "0.8rem", marginBottom: "16px" }}>
          選択中：{file.name}
        </p>
      )}

      {/* 健診日 */}
      <div style={{ marginBottom: "24px" }}>
        <label style={{ fontSize: "0.9rem" }}>
          この画像の健診日
          <br />
          <input
            type="date"
            value={checkDate}
            onChange={(e) => setCheckDate(e.target.value)}
            style={{
              marginTop: "8px",
              padding: "8px",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
          />
        </label>
      </div>

      {/* ボタン群 */}
      <div className="max-w-[210px] mx-auto flex flex-col gap-4 mb-3">
        <CommonButton
          label="アップロードを確定"
          onClick={handleConfirmUpload}
        />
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
            backgroundColor: "#00796B", // 濃いティール
            color: "#FFFFFF",
            padding: "14px 24px",
            borderRadius: "16px",
            fontSize: "0.95rem",
            fontWeight: 600,
            boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
            zIndex: 200,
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
