// src/lib/calendar/logic.test.ts
import { describe, it, expect } from "vitest";
import { getNextCheckupReminder } from "./logic";

describe("getNextCheckupReminder", () => {
  const baseToday = new Date("2025-12-26T09:00:00+09:00");

  it("予定がない場合は normal", () => {
    const result = getNextCheckupReminder([], baseToday);
    expect(result.mode).toBe("normal");
    expect(result.dateText).toBeNull();
  });

  it("7日前は before7", () => {
    const events = [
      { event_date: "2026-01-02T00:00:00+09:00" },
    ];
    const result = getNextCheckupReminder(events, baseToday);
    expect(result.mode).toBe("before7");
  });

  it("前日は before1", () => {
    const today = new Date("2026-01-01T09:00:00+09:00");
    const events = [
      { event_date: "2026-01-02T00:00:00+09:00" },
    ];
    const result = getNextCheckupReminder(events, today);
    expect(result.mode).toBe("before1");
  });

  it("それ以外の日は normal + 日付表示", () => {
   const today = new Date("2025-12-20T09:00:00+09:00");
   const events = [
    { event_date: "2026-01-02T00:00:00+09:00" },
  ];
  const result = getNextCheckupReminder(events, today);
  expect(result.mode).toBe("normal");
  expect(result.dateText).toBe("1月2日");
});
});
