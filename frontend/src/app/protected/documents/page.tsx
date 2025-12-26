//Frame 12: アップロード済み画像//
"use client";
import CommonButton from "@/components/ui/CommonButton";
import BottomNav from "@/components/ui/BottomNav";

export default function DocumentListPage() {
  return (
    <main>
      <h1>Frame 12: 診断書類一覧</h1>

      <section>
        {/* 各サムネイルをクリックすると詳細（picture）へ飛ぶイメージ */}
        <div style={{ border: "1px solid #ccc", padding: "10px" }}>
          <p>📷画像1: 2025/12/01 </p>
          <CommonButton
            label="詳細を見る"
            href="/protected/documents/picture"
          />
        </div>
      </section>

      <br />
      <CommonButton
        label="新しい画像をアップロード"
        href="/protected/documents/upload"
      />
      <br />
      <br />
      <CommonButton label="戻る" href="/protected" />
      <nav>
        {/* 共通ナビゲーション */}
        <BottomNav />
      </nav>
    </main>
  );
}
