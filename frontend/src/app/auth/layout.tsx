import Image from "next/image";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    /* 画面全体のコンテナ */
    <div className="min-h-screen bg-white flex flex-col font-sans">
      {/* 上部ミントグリーンエリア：画面横幅いっぱいに広がる */}
      <div className="relative h-[35vh] bg-[#7dd3c0] flex flex-col items-center justify-end">
        {/* キャラクター */}
        <div className="absolute top-[15%]">
          <Image
            src="/tooth_character.png"
            alt="Character"
            width={250}
            height={200}
            className="object-contain"
            priority
          />
        </div>

        {/* 白い曲線：w-[120%] くらいで画面の端まで綺麗につなげる */}
        <div className="absolute bottom-0 w-[120%] h-24 bg-white rounded-[100%] translate-y-1/2"></div>
      </div>

      {/* 下部コンテンツエリア：ここも横幅いっぱい */}
      <main className="flex-1 flex flex-col items-center px-6 pt-20 pb-10">
        <div className="w-full max-w-md ">{children}</div>
      </main>
    </div>
  );
}
