// 起動確認用のpageです

"use client";

import { useEffect } from "react";
import { fetcher } from "./lib/fetcher";

export default function Home() {
  useEffect(() => {
    fetcher("/")
      .then((data) => {
        console.log("API response:", data);
      })
      .catch((err) => {
        console.error("API error:", err);
      });
  }, []);

  return <h1>Next.js is running</h1>;
}
