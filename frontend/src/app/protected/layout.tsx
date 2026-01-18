import AuthGuard from "@/lib/auth/AuthGuard";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      {/* 👇 BottomNav 分の余白を確保 */}
      <main className="pb-24">{children}</main>
    </AuthGuard>
  );
}
