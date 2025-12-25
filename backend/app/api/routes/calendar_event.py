from fastapi import APIRouter, Depends, Header, HTTPException
from typing import List
from app.schemas.calendar import EventCreate, EventUpdate, EventResponse

# =========================
# 仮の get_db / verify_token
# =========================
def get_db():
    return None

def verify_token(token: str):
    return "dummy_user"

router = APIRouter()

# メモリ上の仮データ
FAKE_EVENTS = []

# ---------- GET: 指定日のイベント取得 ----------
@router.get("/events/{date}", response_model=List[EventResponse])
def get_events(
    date: str,
    authorization: str = Header(...),
    db = Depends(get_db)
):
    uid = verify_token(authorization)

    return [e for e in FAKE_EVENTS if e["user_id"] == uid and e["date"] == date]


# ---------- POST: イベント登録 ----------
@router.post("/events", response_model=EventResponse)
def create_event(
    payload: EventCreate,
    authorization: str = Header(...),
    db = Depends(get_db)
):
    uid = verify_token(authorization)

    new_event = {
        "id": len(FAKE_EVENTS) + 1,
        "user_id": uid,
        "date": payload.date,
        "type": payload.type,
        "memo": payload.memo
    }

    FAKE_EVENTS.append(new_event)
    return new_event

# ---------- PUT: イベント更新 ----------
@router.put("/events/{event_id}", response_model=EventResponse)
def update_event(
    event_id: int,
    payload: EventUpdate,
    authorization: str = Header(...),
    db = Depends(get_db)
):
    uid = verify_token(authorization)

    for e in FAKE_EVENTS:
        if e["id"] == event_id and e["user_id"] == uid:
            if payload.type is not None:
                e["type"] = payload.type
            if payload.memo is not None:
                e["memo"] = payload.memo
            return e

    raise HTTPException(status_code=404, detail="Event not found")


# ---------- DELETE: イベント削除 ----------
@router.delete("/events/{event_id}")
def delete_event(
    event_id: int,
    authorization: str = Header(...),
    db = Depends(get_db)
):
    uid = verify_token(authorization)

    for e in FAKE_EVENTS:
        if e["id"] == event_id and e["user_id"] == uid:
            FAKE_EVENTS.remove(e)
            return {"message": "Event deleted"}

    raise HTTPException(status_code=404, detail="Event not found")
