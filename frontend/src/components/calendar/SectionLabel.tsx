// components/ui/SectionLabel.tsx
export default function SectionLabel({ children }: any) {
  return (
    <div style={{
      width: "100%",
      maxWidth: "320px",
      backgroundColor: "white",
      padding: "6px 16px",
      borderRadius: "8px",
      textAlign: "center",
      fontSize: "0.85rem",
      color: "#666",
      margin: "0 auto",
      boxShadow: "0 1px 2px rgba(0,0,0,0.05)"
    }}>
      {children}
    </div>
  );
}