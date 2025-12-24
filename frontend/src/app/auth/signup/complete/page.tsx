//Frame13:登録完了案内
import CommonButton from "@/components/ui/CommonButton";

export default function SignupCompletePage() {
  return (
    <main>
      <h1>Frame13：新規会員登録が完了しました！✨</h1>
      <p>
        <CommonButton label="トップ画面へ" href="/protected" />
      </p>
    </main>
  );
}
