export function mapAuthError(err: unknown): string {
  if (
    typeof err === "object" &&
    err !== null &&
    "code" in err
  ) {
    const code = (err as any).code;

    if (code === "auth/invalid-credential") {
      return "メールアドレスまたはパスワードが違います";
    }

    if (code === "auth/user-not-found") {
      return "ユーザーが存在しません";
    }
  }

  return "ログインに失敗しました";
}
