// API接続確認用のテストコードです
export const fetcher = async (url: string) => {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("API error");
  }
  return res.json();
};
