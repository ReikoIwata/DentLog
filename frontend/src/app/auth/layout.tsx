export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section style={{ border: "3px dashed gray", padding: "50px" }}>
      {children}
    </section>
  );
}
