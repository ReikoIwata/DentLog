import Image from "next/image";

interface CharacterBubbleProps {
  message: string;
  title?: string;
}

export default function CharacterBubble({
  message,
  title = "歯ちゃんからのメッセージ",
}: CharacterBubbleProps) {
  return (
    <div className="w-full max-w-lg mx-auto px-6 mb-16 animate-in fade-in slide-in-from-top-4 duration-300">
      <div className="bg-white p-5 rounded-[24px] shadow-sm border border-blue-300 flex flex-col space-y-2 relative">
        {/* （吹き出しのツノ）Note: */}
        <div className="absolute -top-2 left-30 w-4 h-4 bg-white border-l border-t border-blue-300 rotate-45 z-0" />

        <div className="flex items-center space-x-2">
          {/* アイコンとして表示 */}
          <div className="relative w-5 h-5 flex-shrink-0">
            <Image
              src="/speaker_icon.png"
              alt="icon"
              fill
              className="object-contain"
            />
          </div>
          <h3 className="font-bold text-gray-500 text-xs tracking-widest uppercase">
            {title}
          </h3>
        </div>

        <p
          className="text-base text-slate-800 leading-relaxed font-bold"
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
