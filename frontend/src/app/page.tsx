// 起動確認用のpageです

export default async function Home() {
  // データの取得
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL!;

  let data: { status: string } | null = null;
  let errorOccurred = false;

  try {
    const res = await fetch(`${API_BASE_URL}/`, { cache: "no-store" });
    if (!res.ok) throw new Error("Fetch failed");
    data = await res.json();
  } catch (err) {
    console.error("API connection error:", err);
    errorOccurred = true;
  }


  // 条件に応じたJSXの返却（try/catchの「外」でreturnする）
  if (errorOccurred || !data) {
    return (
      <main style={{ padding: "20px" }}>
        <h1 style={{ color: "red" }}>Connection Failed</h1>
        <p>API is not responding. Check if Docker is running!</p>
      </main>
    );
  }


  return (
    <main style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Frontend (Next.js 15) to API Connection</h1>
      <div
        style={{ padding: "10px", background: "#f0f0f0", borderRadius: "5px" }}
      >
        API Status:{" "}
        <span style={{ color: "green", fontWeight: "bold" }}>
          {data.status}
        </span>
      </div>
      <p>Connection Successful</p>
    </main>
  );
}
