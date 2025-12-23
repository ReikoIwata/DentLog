//Frame2:新規会員登録
import CommonButton from "@/components/ui/CommonButton";

export default function SignupPage() {
  return (
    <main>
      <h1>Frame2:新規会員登録</h1>
      <div>[キャラクター画像：🦷]</div>

      <form>
        <div>
          <input type="text" placeholder="名前" />
        </div>
        <div>
          <input type="email" placeholder="メールアドレス" />
        </div>
        <div>
          <input type="password" placeholder="パスワード" />
        </div>

        <CommonButton label="新規会員登録" href="/auth/signup/complete" />
      </form>

      <CommonButton label="ログイン画面へ戻る" href="/auth/login" />
    </main>
  );
}
