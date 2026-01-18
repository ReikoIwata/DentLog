"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signup } from "@/lib/api/auth";
import { validateSignupInput } from "@/lib/auth/validators/validateSignup";
import { mapAuthError } from "@/lib/auth/errors/errorMapper";

export function useSignup() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSignup = async () => {
    setError(null);

    const validationError = validateSignupInput(name, email, password);
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      await signup({ name, email, password });
      // 🔽 ここを変更
      router.push("/auth/signup/complete");
    } catch (err) {
      setError(mapAuthError(err));
    }
  };

  return {
    name,
    email,
    password,
    error,
    setName,
    setEmail,
    setPassword,
    handleSignup,
  };
}
