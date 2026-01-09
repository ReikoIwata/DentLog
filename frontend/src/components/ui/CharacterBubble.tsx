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
      <div className="bg-white p-5 rounded-[24px] rounded-tl-none shadow-sm border border-blue-300 flex flex-col space-y-2 relative">
        {/* 左上のアクセント（吹き出しのツノ）Note: */}
        <div className="absolute -top-[1px]  w-4 h-4 bg-white border-l border-t border-blue-100 rotate-[-15deg] hidden sm:block" />

        <div className="flex items-center space-x-2">
          {/* アイコンとして表示 */}
          <div className="relative w-6 h-6 flex-shrink-0">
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
          className="text-lg text-slate-800 leading-relaxed font-bold"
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
// import Image from "next/image";

// interface CharacterBubbleProps {
//   message: string;
//   title?: string;
// }

// export default function CharacterBubble({
//   message,
//   title = "歯ちゃんからのメッセージ",
// }: CharacterBubbleProps) {
//   return (
//     <div className="w-full max-w-md px-4 animate-in fade-in slide-in-from-top-4 duration-300">
//       {/* 画像サイズに合わせて高さを調整。
//         aspect-video や min-h で吹き出しの形を保ちます
//       */}
//       <div className="relative w-full min-h-[180px] flex flex-col items-center justify-center">

//         {/* --- 吹き出し画像本体 --- */}
//         <div className="absolute inset-0 -z-10">
//           <Image
//             src="/speech-bubble_icon.png"
//             alt="Speech Bubble"
//             fill
//             priority
//             className="object-contain" // 吹き出しの形を崩さない
//           />
//         </div>

//         {/* --- テキストエリア --- */}
//         {/* px-12: 吹き出しの両端に文字がぶつからないよう広めに設定
//           pb-6: 吹き出しの「しっぽ」が下にある場合、少し上に持ち上げるための調整
//         */}
//         <div className="px-12 py-8 flex flex-col items-center text-center">
//           <div className="flex items-center space-x-1 mb-1 opacity-60">
//             <div className="relative w-3 h-3 flex-shrink-0">
//               <Image
//                 src="/speaker_icon.png"
//                 alt="icon"
//                 fill
//                 className="object-contain"
//               />
//             </div>
//             <h3 className="font-bold text-[10px] tracking-tighter text-slate-500 uppercase">
//               {title}
//             </h3>
//           </div>

//           <p
//             className="text-base sm:text-lg text-slate-800 leading-tight font-bold break-words"
//             style={{
//               fontFamily: '"Hiragino Maru Gothic ProN", "Yu Gothic", sans-serif',
//               letterSpacing: "0.01em",
//             }}
//           >
//             {message}
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }
