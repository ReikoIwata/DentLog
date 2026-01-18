// src/lib/calendar/logic.test.ts
import { describe, it, expect } from "vitest";
import { getNextCheckupReminder } from "./logic";

describe("getNextCheckupReminder", () => {
  const baseToday = new Date("2025-12-26T09:00:00+09:00");

//   ヘルパー関数を設定する
  const createEvents = (dateStr: string) => [
    { date: dateStr, type: "checkup" } as any 
  ];

  it("予定がない場合は normal", () => {
    const result = getNextCheckupReminder([], baseToday);
    expect(result.mode).toBe("normal");
    expect(result.dateText).toBeNull();
  });

  it("7日前は before7", () => {
    const events = createEvents("2026-01-02T00:00:00+09:00");
    const result = getNextCheckupReminder(events, baseToday);
    expect(result.mode).toBe("before7");
  });

  it("前日は before1", () => {
    const today = new Date("2026-01-01T09:00:00+09:00");
    const events = createEvents("2026-01-02T00:00:00+09:00");
    const result = getNextCheckupReminder(events as any, today);
    expect(result.mode).toBe("before1");
  });

  it("当日は today", () => {
  const today = new Date("2026-01-02T09:00:00+09:00");
  const events = createEvents("2026-01-02T00:00:00+09:00");
  const result = getNextCheckupReminder(events as any, today);
  expect(result.mode).toBe("today");
});

  it("それ以外の日は normal + 日付表示", () => {
  const today = new Date("2025-12-20T09:00:00+09:00");
  const events = createEvents("2026-01-02T00:00:00+09:00");
  const result = getNextCheckupReminder(events as any, today);
  expect(result.mode).toBe("normal");
  expect(result.dateText).toBe("1月2日");
});

it("23:59でも前日判定される", () => {
    const today = new Date("2026-01-01T23:59:59+09:00");
    const events = createEvents("2026-01-02T00:00:00+09:00");;
    const result = getNextCheckupReminder(events as any, today);
    expect(result.mode).toBe("before1");
  });

  it("00:00を過ぎたら当日判定になる", () => {
    const today = new Date("2026-01-02T00:00:00+09:00");
    const events = createEvents("2026-01-02T00:00:00+09:00");
    const result = getNextCheckupReminder(events as any, today);
    expect(result.mode).toBe("today");
  });

  it("event_date が空文字でも落ちない", () => {
    const today = new Date("2026-01-01T09:00:00+09:00");
    const events = [{ event_date: "" }];
    const result = getNextCheckupReminder(events as any, today);
    expect(result.mode).toBe("normal");
  });

  it("event_date が不正文字列でも落ちない", () => {
    const today = new Date("2026-01-01T09:00:00+09:00");
    const events = [{ event_date: "invalid-date" }];
    const result = getNextCheckupReminder(events as any, today);
    expect(result.mode).toBe("normal");
  });
});

it("過去のイベントしかない場合は normal", () => {
    const today = new Date("2026-01-01T09:00:00+09:00");
    const pastDate = new Date("2020-01-01T00:00:00+09:00");
    const events = [{ date: pastDate.toISOString(), type: "checkup" }] as any;
    
    const result = getNextCheckupReminder(events, today); 
    expect(result.mode).toBe("normal");
  });


it("未来の予定が複数ある場合、最も近い日が優先される", () => {
    const today = new Date("2026-01-01T09:00:00+09:00");
    const events = [
      { date: "2026-01-10T00:00:00+09:00", type: "checkup" }, // 遠い未来
      { date: "2026-01-02T00:00:00+09:00", type: "checkup" }, // 前日
    ] as any;

    const result = getNextCheckupReminder(events, today);
    
    // ソートされて近い方のbefore1が選ばれればOK
    expect(result.mode).toBe("before1");
  });

