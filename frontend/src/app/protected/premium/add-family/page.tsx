// //Frame15：ユーザー追加入力ページ
// "use client";
// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { auth } from "@/lib/infra/firebase";
// import CommonButton from "@/components/ui/CommonButton";
// import CommonInput from "@/components/ui/CommonInput"

// export default function AddFamilyPage() {
//   const [name, setName] = useState("");
//   const [loading, setLoading] = useState(false);
//   const router = useRouter();

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!name) return;

//     setLoading(true);
//     try {
//       const token = await auth.currentUser?.getIdToken();
//       const response = await fetch(
//         `${process.env.NEXT_PUBLIC_API_BASE_URL}/family/add`,
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           },
//           body: JSON.stringify({
//             name: name,
//             relation_type: "家族", // 必要に応じてセレクトボックスで変更可能に
//           }),
//         }
//       );

//       if (response.ok) {
//         router.push("/protected/reservations/calendar?success=true");
//       } else {
//         alert("追加に失敗しました");
//       }
//     } catch (error) {
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   };
//   return (
//     <main style={{ padding: "20px" }}>
//       <h1>ユーザーを追加する</h1>
//       <form onSubmit={handleSubmit}>
//         <div style={{ marginBottom: "20px" }}>
//           <label>名前</label>
//           <input
//             type="text"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             placeholder="ここに記入"
//             style={{ padding: "10px", width: "200px" }}
//           />
//         </div>

//         <button
//           type="submit"
//           disabled={loading}
//           style={{
//             padding: "10px 20px",
//             backgroundColor: "#7DD3C0",
//             color: "white",
//             border: "none",
//             borderRadius: "5px",
//             cursor: loading ? "not-allowed" : "pointer",
//           }}
//         >
//           {loading ? "送信中..." : "決定"}
//         </button>
//       </form>
//     </main>
//   );
// }
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/infra/firebase";
import CommonButton from "@/components/ui/CommonButton";
import CommonInput from "@/components/ui/CommonInput"; // インポートパスは適宜調整してください

export default function AddFamilyPage() {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;

    setLoading(true);
    try {
      const token = await auth.currentUser?.getIdToken();
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/family/add`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name: name,
            relation_type: "家族",
          }),
        }
      );

      if (response.ok) {
        // カレンダーページへ戻り、トーストを表示させるためのパラメータを付与
        router.push("/protected/reservations/calendar?success=true");
      } else {
        alert("追加に失敗しました");
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      style={{
        padding: "40px 20px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        minHeight: "100dvh",
        backgroundColor: "#fff",
      }}
    >
      <h1
        style={{
          fontSize: "20px",
          fontWeight: "bold",
          marginBottom: "30px",
          color: "#333",
        }}
      >
        ユーザーを追加する
      </h1>

      <form
        onSubmit={handleSubmit}
        style={{
          width: "100%",
          maxWidth: "320px",
          display: "flex",
          flexDirection: "column",
          gap: "24px",
        }}
      >
        <div style={{ width: "100%" }}>
          <label
            style={{
              display: "block",
              fontSize: "14px",
              fontWeight: "bold",
              marginBottom: "8px",
              color: "#666",
              marginLeft: "4px",
            }}
          >
            お名前
          </label>
          <CommonInput
            type="text"
            placeholder="例：歯ちゃん"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div style={{ marginTop: "10px" }}>
          <CommonButton
            type="submit"
            label={loading ? "送信中..." : "決定"}
            disabled={loading || !name}
          />
        </div>
      </form>
    </main>
  );
}
