import Link from "next/link";
interface ButtonProps {
  label: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
  disabled?: boolean; 
}

export default function CommonButton({
  label,
  href,
  onClick,
  type = "button",
  className = "",
  disabled = false, 
}: ButtonProps) {
  const ButtonElement = (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        padding: "15px 20px",
        cursor: "pointer",
        backgroundColor: "#7dd3c0",
        color: "white",
        border: "none",
        borderRadius: "30px",
        fontWeight: "bold",
        fontSize: "16px",
        width: "100%",
      }}
      className={className} // 外からの指定を反映
    >
      {label}
    </button>
  );

  if (href) {
    // Link自体に幅を持たせる w-full などの指定
    return (
      <Link href={href} className={`block w-full ${className}`}>
        {ButtonElement}
      </Link>
    );
  }

  return ButtonElement;
}
