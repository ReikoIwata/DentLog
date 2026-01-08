export default function PremiumLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#E6F6F1", // Frame12 に合わせた背景
        fontFamily: "Arial, Helvetica, sans-serif", // ← これを追加
        overflowY: "auto",
      }}
    >
      {children}
    </div>
  );
}
