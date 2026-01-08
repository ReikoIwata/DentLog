import { CalendarEvent } from "@/lib/calendar/types";
import { auth } from "@/lib/infra/firebase";

type CreateCalendarEventInput = {
  type: "治療" | "健診";
  title: string; //DBに型を合わせる
  date: string; // ISO文字列 +09:00
  // memo: string | null; FIXME: memo削除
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

/**
 * カレンダーイベント一覧取得
 */
export async function fetchCalendarEventsByDate(
  date: string
): Promise<CalendarEvent[]> {
  const user = auth.currentUser;
  if (!user) throw new Error("unauthorized");

  const token = await user.getIdToken();

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/calendar/events/${date}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!res.ok) throw new Error("failed");

  return res.json();
}


/**
 * カレンダーイベント削除
 */
export async function deleteCalendarEvent(id: number) {
  const user = auth.currentUser;
  if (!user) throw new Error("unauthorized");

  const token = await user.getIdToken();

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/calendar/events/${id}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!res.ok) throw new Error("failed");
}