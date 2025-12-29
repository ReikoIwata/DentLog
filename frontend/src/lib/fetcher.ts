export const fetcher = async (path: string) => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL!; // バックエンドAPIのURL
  const response = await fetch(`${API_BASE_URL}${path}`);
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  return response.json();
};
