import Image from "next/image";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-screen overflow-hidden bg-white flex flex-col">
      {/* 上：ミント背景 */}
      <div className="relative h-[26vh] bg-[#7dd3c0] overflow-hidden">
        {/* 歯ちゃん */}
        <Image
          src="/tooth_character.png"
          alt="Character"
          width={180}
          height={150}
          className="absolute bottom-[-8px] left-1/2 -translate-x-1/2 z-10"
          priority
        />

        {/* 白いカーブ（前面に出す） */}
        <div className="absolute bottom-[-18px] left-1/2 -translate-x-1/2 w-[120%] h-20 bg-white rounded-[100%] z-20" />
      </div>

      {/* 下 */}
      <main className="flex-1 flex flex-col items-center px-6 pt-2">
        <div className="w-full max-w-md">{children}</div>
      </main>
    </div>
  );
}
