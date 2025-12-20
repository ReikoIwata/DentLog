// APIのfetchを確認するテストコードです

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL!;

export const fetcher = (path: string) => {
  return fetch(`${API_BASE_URL}${path}`).then((res) => {
    if (!res.ok) {
      throw new Error(`HTTP error: ${res.status}`);
    }
    return res.json();
  });
};
