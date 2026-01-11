"use client";

type ToastProps = {
  message: string;
  isVisible: boolean;
  isPremium?: boolean;
};

export default function Toast({ message, isVisible, isPremium }: ToastProps) {
  if (!isVisible) return null;

  const PREMIUM_GOLD = "#D4AF37";
  const LIGHT_GREEN = "#7DD3C0";

  return (
    <div
      style={{
        position: "fixed",
        top: "70px",
        left: "50%",
        transform: "translateX(-50%)",
        backgroundColor: isPremium ? PREMIUM_GOLD : LIGHT_GREEN,
        color: "white",
        padding: "8px 20px",
        borderRadius: "20px",
        zIndex: 1000,
        fontSize: "14px",
        fontWeight: "bold",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        pointerEvents: "none", // 下のボタンが押せるように
      }}
    >
      {message}
    </div>
  );
}