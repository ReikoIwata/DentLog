//Frame1:ログイン画面
import CommonButton from "@/components/ui/CommonButton";
export default function LoginPage() {
  return (
    <main>
      <h1>Frame1:ログインページ</h1>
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
        <CommonButton label="ログイン" href="/protected" />
      </form>

      <CommonButton label="新規会員登録はこちら" href="/auth/signup" />
    </main>
  );
}
