//Frame15：ユーザー追加入力ページ
import CommonButton from "@/components/ui/CommonButton";

export default function AddFamilyPage() {
  return (
    <main>
      <h1>Frame 15: ユーザーを追加する</h1>

      <form>
        <div style={{ marginBottom: "20px" }}>
          <label>名前</label>
          <br />
          <input
            type="text"
            placeholder="ここに記入"
            style={{ padding: "10px", width: "200px" }}
          />
        </div>

        <CommonButton
          label="決定"
          href="/protected/premium/add-family/complete"
        />
      </form>
    </main>
  );
}
