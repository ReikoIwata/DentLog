//Frame10:Stripe決済画面
import CommonButton from "@/components/ui/CommonButton";

export default function PremiumCheckoutPage() {
  return (
    <main>
      <h1>Frame 10: Stripeの決済画面</h1>
      <p>Stripe決済デモ画面</p>

      <div
        style={{ border: "1px solid #ccc", padding: "20px", margin: "20px 0" }}
      >
        <p>💳 [Stripe Payment Element Placeholder]</p>
        <input
          type="text"
          placeholder="カード番号"
          disabled
          style={{ width: "100%" }}
        />
      </div>

      <CommonButton
        label="プレミアムに申し込む"
        href="/protected/premium/success"
      />
      <br />
      <br />
      <CommonButton label="閉じる" href="/protected/premium" />
    </main>
  );
}
