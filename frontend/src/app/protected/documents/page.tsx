"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import CommonButton from "@/components/ui/CommonButton";
import BottomNav from "@/components/ui/BottomNav";
import { getAuth } from "firebase/auth";
import { getDownloadURL, ref } from "firebase/storage";
import { storage } from "@/lib/infra/firebase";
import Image from "next/image";

type Examination = {
  id: number;
  storage_path: string;
  check_date: string;
};

export default function DocumentListPage() {
  const [documents, setDocuments] = useState<Examination[]>([]);
  const [imageUrls, setImageUrls] = useState<Record<number, string>>({});
  const [error, setError] = useState<string | null>(null);

  // ① DB から examinations を取得
  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        const auth = getAuth();
        const user = auth.currentUser;
        if (!user) return;

        const token = await user.getIdToken();

        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/examinations`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!res.ok) {
          setError("データの取得に失敗しました。");
          return;
        }

        const data = await res.json();
        setDocuments(data);
      } catch (err) {
        console.error("一覧取得失敗", err);
        setError("データの取得に失敗しました。");
      }
    };

    fetchDocuments();
  }, []);

  // ② Firebase Storage の downloadURL を取得
  useEffect(() => {
    const loadImages = async () => {
      const urls: Record<number, string> = {};

      for (const doc of documents) {
        try {
          const imageRef = ref(storage, doc.storage_path);
          const url = await getDownloadURL(imageRef);
          urls[doc.id] = url;
        } catch (err) {
          console.error("画像取得失敗", err);
          setError(
            "画像の取得に失敗しました。時間をおいて再度お試しください。"
          );
        }
      }

      setImageUrls(urls);
    };

    if (documents.length > 0) {
      loadImages();
    }
  }, [documents]);

  return (
    <main>
      {/* エラーメッセージ */}
      {error && (
        <p
          style={{
            color: "#c0392b",
            textAlign: "center",
            fontSize: "14px",
            marginBottom: "12px",
          }}
        >
          ⚠️ {error}
        </p>
      )}

      {/* 歯ちゃん */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginBottom: "5px",
          opacity: 0.9,
        }}
      >
        <Image
          src="/image/blush.png"
          alt="歯ちゃん"
          width={140}
          height={140}
          priority
        />
      </div>

      {/* 一覧 */}
      <section
        style={{ display: "flex", flexDirection: "column", gap: "16px" }}
      >
        {!error && documents.length === 0 && (
          <p style={{ textAlign: "center" }}>まだ画像がありません</p>
        )}

        {documents.map((doc) => (
          <Link
            key={doc.id}
            href={`/protected/documents/${doc.id}`}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <div
              style={{
                backgroundColor: "#ffffff",
                borderRadius: "12px",
                padding: "8px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
                cursor: "pointer",
                maxWidth: "280px",
                margin: "0 auto",
              }}
            >
              {/* サムネ */}
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  backgroundColor: "#f5f5f5",
                  borderRadius: "8px",
                  overflow: "hidden",
                  flexShrink: 0,
                }}
              >
                {imageUrls[doc.id] && (
                  <img
                    src={imageUrls[doc.id]}
                    alt="健診画像"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                )}
              </div>

              {/* 日付 */}
              <div
                style={{
                  fontSize: "14px",
                  color: "#555",
                  flex: 1,
                  textAlign: "center",
                }}
              >
                📅 {doc.check_date}
              </div>
            </div>
          </Link>
        ))}
      </section>

      {/* 下部ボタン */}
      <div className="max-w-[260px] mx-auto flex flex-col gap-4 mt-8">
        <CommonButton
          label="画像をアップロードする"
          href="/protected/documents/upload"
        />
        <CommonButton label="戻る" href="/protected" />
      </div>

      <nav style={{ marginTop: "24px" }}>
        <BottomNav />
      </nav>
    </main>
  );
}
