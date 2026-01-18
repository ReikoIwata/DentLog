import { describe, it, expect, vi } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useLogin } from "./useLogin";
import { login } from "./loginApi";

// login API を mock
vi.mock("./loginApi", () => ({
  login: vi.fn(),
}));

describe("useLogin", () => {
  it("正常系：email と password を更新できる", () => {
    const { result } = renderHook(() => useLogin());

    act(() => {
      result.current.setEmail("test@example.com");
      result.current.setPassword("password123");
    });

    expect(result.current.email).toBe("test@example.com");
    expect(result.current.password).toBe("password123");
  });

  it("異常系：ログイン失敗時に error がセットされる", async () => {
    (login as vi.Mock).mockRejectedValue(new Error("failed"));

    const { result } = renderHook(() => useLogin());

    await act(async () => {
      await result.current.handleLogin();
    });

    expect(result.current.error).toBeTruthy();
  });
});
