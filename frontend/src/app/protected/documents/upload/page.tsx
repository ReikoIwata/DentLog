//Frame4:新規アップロード画面
import CommonButton from "@/components/ui/CommonButton";

export default function DocumentUploadPage() {
  return (
    <main style={{ textAlign: "center" }}>
      <h1>Frame 4: 画像選択</h1>
      <p>スマホのフォルダから該当画像選択</p>

      <input
        type="file"
        accept="image/*"
        id="fileInput"
        style={{ display: "none" }}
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

      <p>ファイル参照</p>

      <CommonButton label="アップロードを確定" href="/protected/documents" />
      <br />
      <br />
      <CommonButton label="戻る" href="/protected/documents" />
    </main>
  );
}
