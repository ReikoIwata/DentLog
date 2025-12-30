export function validateLoginInput(
  email: string,
  password: string
): string | null {
  if (!email || !password) {
    return "メールアドレスとパスワードを入力してください";
  }

  if (!email.includes("@")) {
    return "正しいメールアドレス形式で入力してください";
  }

  return null;
}
