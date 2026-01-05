"use client";

import { useState } from "react";
import CommonButton from "@/components/ui/CommonButton";

export default function DocumentUploadPage() {
  const [file, setFile] = useState<File | null>(null);

  const handleConfirmUpload = () => {
    if (!file) {
      alert("画像を選択してください");
      return;
    }

    // 今はまだアップロードしない
    console.log("選択されたファイル:", file);

    // 次のステップでここに Firebase upload が入る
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

      {/* ここが onClick 化されたボタン */}
      <CommonButton label="アップロードを確定" onClick={handleConfirmUpload} />

      <br />
      <br />

      <CommonButton label="戻る" href="/protected/documents" />
    </main>
  );
}
