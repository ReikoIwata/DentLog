import Image from "next/image";

interface CharacterBubbleProps {
  message: string;
  title?: string;
  onClick?: () => void;
}

export default function CharacterBubble({
  message,
  title = "歯ちゃんからのメッセージ",
  onClick,
}: CharacterBubbleProps) {
  return (
    <div
      onClick={onClick}
      className={`
        w-full max-w-md px-6
        animate-in fade-in slide-in-from-top-4 duration-300
        ${onClick ? "cursor-pointer" : ""}
      `}
    >
      <div
        className="
          bg-white
          border border-blue-300
          text-gray-800
          p-5
          rounded-xl
          shadow-md
          flex flex-col
          space-y-2
          relative
        "
      >
        {/* 吹き出しのツノ */}
        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-l border-t border-blue-300 rotate-45" />

        <div className="flex items-center space-x-2">
          <div className="relative w-6 h-6 flex-shrink-0">
            <Image
              src="/speaker_icon.png"
              alt="icon"
              fill
              className="object-contain"
            />
          </div>
          <h3 className="font-bold text-blue-500 text-xs tracking-widest uppercase">
            {title}
          </h3>
        </div>

        <p
          className="text-base leading-relaxed font-bold"
          style={{
            fontFamily: '"Hiragino Maru Gothic ProN", "Yu Gothic", sans-serif',
            letterSpacing: "0.03em",
          }}
        >
          {message}
        </p>
      </div>
    </div>
  );
}
