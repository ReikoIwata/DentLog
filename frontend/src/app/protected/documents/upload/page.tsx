"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import CommonButton from "@/components/ui/CommonButton";
import { ref, uploadBytes } from "firebase/storage";
import { storage } from "@/lib/infra/firebase";
import { getAuth } from "firebase/auth";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export default function DocumentUploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const router = useRouter();
  const [checkDate, setCheckDate] = useState<string>("");

  const handleConfirmUpload = async () => {
    if (!file) {
      alert("画像を選択してください");
      return;
    }

    if (!checkDate) {
      alert("健診日を選択してください");
      return;
    }

    const auth = getAuth();
    const user = auth.currentUser;

    if (!user) {
      alert("ログイン情報が取得できません");
      return;
    }

    if (!API_BASE_URL) {
      console.error("NEXT_PUBLIC_API_BASE_URL is not defined");
      alert("API設定エラー");
      return;
    }

    try {
      // ① Firebase Storage に upload
      const filePath = `documents/${user.uid}/${Date.now()}_${file.name}`;
      const storageRef = ref(storage, filePath);
      await uploadBytes(storageRef, file);

      // ② storage_path を API に送る
      const token = await user.getIdToken();

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/examinations`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            storage_path: filePath,
            check_date: checkDate,
          }),
        }
      );

      if (!res.ok) {
        throw new Error(`API error: ${res.status}`);
      }

      alert("アップロード完了！");
      router.push("/protected/documents");
    } catch (error) {
      console.error(error);
      alert("アップロードに失敗しました");
    }
  };

  return (
    <main style={{ textAlign: "center" }}>
      <h1>Frame 4: 画像選択</h1>
      <p>スマホのフォルダから該当画像選択</p>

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

      <label
        htmlFor="fileInput"
        style={{
          width: "200px",
          height: "200px",
          border: "2px dashed #aaa",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "20px",
          cursor: "pointer",
        }}
      >
        📸 ここをクリック
      </label>

      {file && <p>{file.name}</p>}

      {/* 👇 ここに追加 */}
      <div style={{ margin: "16px 0" }}>
        <label>
          この画像の健診日：
          <br />
          <input
            type="date"
            value={checkDate}
            onChange={(e) => setCheckDate(e.target.value)}
            style={{ marginTop: "8px" }}
          />
        </label>
      </div>

      <CommonButton label="アップロードを確定" onClick={handleConfirmUpload} />

      <br />
      <br />

      <CommonButton label="戻る" href="/protected/documents" />
    </main>
  );
}
