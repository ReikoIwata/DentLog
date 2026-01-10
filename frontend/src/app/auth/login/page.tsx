"use client";
import Link from "next/link";
import CommonButton from "@/components/ui/CommonButton";
import CommonInput from "@/components/ui/CommonInput";
import { useLogin } from "@/lib/auth/useLogin";
import { authErrorTextClass } from "@/styles/auth";
import Image from "next/image";

export default function LoginPage() {
  const { email, password, error, setEmail, setPassword, handleLogin } =
    useLogin();

  const onboardingFeatureSteps = [
    {
      title: "歯ちゃんの\n助言",
      //desc: "歯ちゃんが毎日のセルフケアをサポート",
      icon: "/tooth_icon.png", // ホームのアイコン
    },
    {
      title: "忘れず\n通院",
      //desc: "検診の予約や記録を一目でチェック",
      icon: "/calendar_icon.png", // カレンダーのアイコン
    },
    {
      title: "お口の\nアルバム",
      //desc: "歯医者さんの結果を写真で簡単保存",
      icon: "/camera_icon.png", // 記録（カメラ）のアイコン
    },
  ];

  return (
    <main className="flex-1 w-full flex flex-col items-center justify-center px-8 space-y-4">
      {/* 1. アプリロゴ & アプリ名エリア */}
      <div className="flex flex-col items-center mb-3">
        <h1
          className="text-4xl font-black text-[#66C2B2] tracking-tighter mb-3"
          style={{ fontFamily: '"Hiragino Maru Gothic ProN", sans-serif' }}
        >
          Dent Log
        </h1>
        <p className="text-base text-slate-500 mb-2">
          あなたの未来の歯を守るための
          <br />
          予防歯科サポートアプリです！{/*TODO:アプリの概要を相談して変える*/}
        </p>

        {/* 2. 横並びの機能紹介セクション */}
        <div className="w-full max-w-[400px] grid grid-cols-3 gap-2">
          {onboardingFeatureSteps.map((feature, index) => (
            <div
              key={index}
              className="flex flex-col items-center p-2 bg-white border border-[#66C2B2]/10 rounded-2xl text-center shadow-sm"
            >
              <div className="relative w-15 h-12 mb-2 flex-shrink-0 rounded-full p-6">
                <Image
                  src={feature.icon}
                  alt={feature.title}
                  fill
                  className="object-contain p-1.5"
                />
              </div>
              <h3 className="text-[10px] font-bold text-slate-700 mb-1 whitespace-nowrap whitespace-pre-line">
                {feature.title}
              </h3>
            </div>
          ))}
        </div>
      </div>

      {/* 3. フォームエリア */}
      <div className="w-full max-w-[300px] space-y-4 flex flex-col items-center">
        <CommonInput
          type="email"
          placeholder="メールアドレス"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="text-sm p-3"
        />

        <CommonInput
          type="password"
          placeholder="パスワード"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="text-sm p-3"
        />

        {/* ★ バリデーション / エラーメッセージ表示 */}
        {error && <p className={authErrorTextClass}>{error}</p>}

        <div className="w-full max-w-[300px]">
          <CommonButton label="ログイン" onClick={handleLogin} />
        </div>

        {/* </新規会員登録form> */}

        <Link
          href="/auth/signup"
          className="block text-[#66C2B2] text-center text-lg font-bold hover:underline -mt-1"
        >
          新規会員登録はこちら
        </Link>
      </div>
    </main>
  );
}
