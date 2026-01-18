// //プレミアム機能のCSS
export default function PremiumLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "rgba(229, 230, 159, 1)",
        border: "1px solid rgba(212, 175, 55, 0.3)",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <header
        style={{ textAlign: "center", marginBottom: "20px", marginTop: "10px"  }}
      >
        <span
          style={{
            fontSize: "1rem",
            color: "#D4AF37",
            fontWeight: "bold",
            letterSpacing: "0.2em",
            borderBottom: "1px solid #D4AF37",
            paddingBottom: "4px",
          }}
        >
           PREMIUM MEMBER SERVICE 
        </span>
      </header>
      <div style={{ flex: 1 }}>{children}</div>
    </div>
  );
}
