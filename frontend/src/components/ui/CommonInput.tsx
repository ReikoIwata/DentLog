interface InputProps {
  type: "text" | "email" | "password";
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}

export default function CommonInput({
  type,
  placeholder,
  value,
  onChange,
  className = "",
}: InputProps) {
  return (
    <div className="w-full max-w-xs">
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        // 外部からの変更を反映できるように${className}を追加
        className={`w-full p-4 border-2 border-[#b2e5d9] rounded-2xl outline-none focus:border-[#66C2B2] transition-all bg-gray-50 text-gray-700 placeholder:text-gray-400 ${className}`}
      />
    </div>
  );
}
