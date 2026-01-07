//Frame 12: アップロード済み画像//
"use client";

import { useEffect, useState } from "react";
import CommonButton from "@/components/ui/CommonButton";
import BottomNav from "@/components/ui/BottomNav";
import { getAuth } from "firebase/auth";
import { getDownloadURL, ref } from "firebase/storage";
import { storage } from "@/lib/infra/firebase";

type Examination = {
  id: number;
  storage_path: string;
  check_date: string;
};

export default function DocumentListPage() {
  const [documents, setDocuments] = useState<Examination[]>([]);
  const [imageUrls, setImageUrls] = useState<Record<number, string>>({});

  // ① DB から examinations を取得
  useEffect(() => {
    const fetchDocuments = async () => {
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

      const data = await res.json();
      setDocuments(data);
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
      <h1>Frame 12: 診断書類一覧</h1>

      <section>
        {documents.length === 0 && <p>まだ画像がありません</p>}

        {documents.map((doc) => (
          <div
            key={doc.id}
            style={{
              border: "1px solid #ccc",
              padding: "12px",
              marginBottom: "16px",
              borderRadius: "8px",
            }}
          >
            {imageUrls[doc.id] && (
              <img
                src={imageUrls[doc.id]}
                alt="健診画像"
                style={{
                  width: "120px",
                  height: "auto",
                  borderRadius: "6px",
                  marginBottom: "8px",
                }}
              />
            )}

            <p>📅 {doc.check_date}</p>

            <CommonButton
              label="詳細を見る"
              href={`/protected/documents/${doc.id}`}
            />
          </div>
        ))}
      </section>

      <br />

      <CommonButton
        label="新しい画像をアップロード"
        href="/protected/documents/upload"
      />

      <br />
      <br />

      <CommonButton label="戻る" href="/protected" />

      <nav>
        <BottomNav />
      </nav>
    </main>
  );
}
