//Frame9:プレミアム機能案内ページ
import CommonButton from "@/components/ui/CommonButton";

export default function PremiumGuidePage() {
  return (
    <main>
      <h1>Frame 9: プレミアム機能のご案内</h1>
      <section
        style={{
          backgroundColor: "#fff8e1",
          padding: "20px",
          marginBottom: "20px",
        }}
      >
        <h2>プレミアムプランでできること</h2>
        <ul>
          <li>家族アカウントの追加</li>
        </ul>
        <p>月額：¥***</p>
      </section>

      <CommonButton
        label="プレミアムに申し込む"
        href="/protected/premium/checkout"
      />
      <br />
      <br />
      <CommonButton label="閉じる" href="/protected/reservations/calendar" />
    </main>
  );
}
