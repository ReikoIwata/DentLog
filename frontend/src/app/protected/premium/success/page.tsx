//Frame11:決済完了画面
import CommonButton from "@/components/ui/CommonButton";

export default function PremiumSuccessPage() {
  return (
    <main>
      <h1>Frame 11: 決済が完了しました</h1>
      <p>ご登録ありがとうございます✨</p>
      <p>家族のアカウントを追加しましょう</p>

      <CommonButton
        label="ユーザーの追加"
        href="/protected/premium/add-family"
      />
    </main>
  );
}
