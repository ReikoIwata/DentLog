//プレミアム機能のCSS
export default function PremiumLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "rgba(238, 240, 142, 1)",
        border: "4px double gold",
        padding: "20px",
      }}
    >
      <header style={{ textAlign: "center", marginBottom: "20px" }}>
        <span
          style={{ fontSize: "0.8rem", color: "#D4AF37", fontWeight: "bold" }}
        >
          ★ PREMIUM MEMBER SERVICE ★
        </span>
      </header>

      {children}
    </div>
  );
}
