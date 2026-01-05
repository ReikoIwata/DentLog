import { CalendarEvent } from "@/lib/calendar/types";
import { auth } from "@/lib/infra/firebase";

type CreateCalendarEventInput = {
  type: "治療" | "定期健診";
  date: string; // ISO文字列 +09:00
  memo: string | null;
};

/**
 * カレンダーイベント新規作成
 */
export async function createCalendarEvent(
  input: CreateCalendarEventInput
): Promise<CalendarEvent> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("unauthorized");
  }

  const token = await user.getIdToken();

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/calendar/events`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(input),
    }
  );

  if (res.status === 401) {
    throw new Error("unauthorized");
  }

  if (res.status === 422) {
    throw new Error("validation");
  }

  if (!res.ok) {
    throw new Error("failed");
  }

  return res.json();
}