// 新規登録時の入力バリデーション

export function validateSignupInput(
  name: string,
  email: string,
  password: string
): string | null {
  if (!name || !email || !password) {
    return "すべての項目を入力してください";
  }

  if (!email.includes("@")) {
    return "正しいメールアドレス形式で\n入力してください";
  }

  if (password.length < 6) {
    return "パスワードは\n6文字以上で入力してください";
  }

  return null;
}
