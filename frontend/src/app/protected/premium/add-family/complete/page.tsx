//Frame16:ユーザー登録完了ページ
import CommonButton from "@/components/ui/CommonButton";

export default function AddFamilyCompletePage() {
  return (
    <main style={{ textAlign: "center" }}>
      <h1>Frame 16</h1>
      <p>ユーザーが追加されました！</p>

      <CommonButton
        label="カレンダー機能へ"
        href="/protected/reservations/calendar"
      />
    </main>
  );
}
