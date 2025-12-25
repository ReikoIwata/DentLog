import { redirect } from "next/navigation";

export default function RootPage() {
  // アクセスが来たら即座にログイン画面へリダイレクト
  redirect("/auth/login");
}
