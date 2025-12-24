import Link from "next/link";

interface ButtonProps {
  label: string; // ボタンに表示する文字
  href?: string; // 遷移先URL（あればLinkとして動作）
  onClick?: () => void; // クリック時の処理（予約OK時など）
  type?: "button" | "submit"; // フォーム用か通常のボタンか
}

export default function CommonButton({
  label,
  href,
  onClick,
  type = "button",
}: ButtonProps) {
  // ボタンの本体
  const ButtonElement = (
    <button
      type={type}
      onClick={onClick}
      style={{
        padding: "10px 20px",
        cursor: "pointer",
        backgroundColor: "#66C2B2", 
        color: "white", 
        border: "none",
        borderRadius: "25px", 
        fontWeight: "bold", 
        fontSize: "16px",
        display: "inline-block",
        textAlign: "center",
      }}
    >
      {label}
    </button>
  );

  // hrefがある場合はLinkでラップし、ない場合はそのままボタンを返す
  if (href) {
    return <Link href={href}>{ButtonElement}</Link>;
  }

  return ButtonElement;
}
