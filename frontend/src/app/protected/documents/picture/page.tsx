//Frame 14: 診断写真詳細・書類表示画面
import CommonButton from "@/components/ui/CommonButton";
import Image from "next/image";

export default function DocumentPicturePage() {
  return (
    <main>
      <h1>Frame 14: 書類・写真の詳細</h1>

      <div
        style={{
          border: "1px solid #333",
          backgroundColor: "#fff",
          padding: "10px",
          minHeight: "400px",
        }}
      >
        <p>【SAMPLE 】</p>

        {/* 画像表示エリア */}
        <div
          style={{
            width: "100%",
            position: "relative", // Imageのfillを使うために必要
            height: "400px", // 縦幅を画像に合わせて調整
            backgroundColor: "#f9f9f9",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Image
            src="/dental_checkup.jpg"
            alt="歯科健診の結果"
            fill // 親要素のサイズいっぱいに広げる
            style={{
              objectFit: "contain", // アスペクト比を維持して枠内に収める
            }}
            priority // 詳細画面のメイン画像なので優先読み込み
          />
        </div>

        <div style={{ marginTop: "10px" }}>
          <p>
            <strong>メモ:</strong> ブラッシング強い。
          </p>
        </div>
      </div>

      <br />
      <CommonButton label="一覧に戻る" href="/protected/documents" />
    </main>
  );
}
