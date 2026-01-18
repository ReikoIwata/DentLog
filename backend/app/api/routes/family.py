import logging
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession  
from sqlalchemy import select  
from typing import List
from app.api.deps import get_current_user, get_current_premium_user, get_db
from app.models.user import User
from app.services import family_service
from app.schemas.family_member import FamilyMemberCreate, FamilyMemberResponse
from app.models.family_member import FamilyMember
from sqlalchemy import desc
from app.models.subscription import Subscription

# ロガーの設定
logger = logging.getLogger(__name__)
router = APIRouter()

# --- 家族を追加する ---
@router.post("/add", response_model=FamilyMemberResponse)
async def add_family_member(
    member_in: FamilyMemberCreate,
    db: AsyncSession = Depends(get_db), # 修正：AsyncSession
    current_user: User = Depends(get_current_premium_user)
):
    try:
        logger.info(f"家族追加リクエスト: user_id={current_user.id}, name={member_in.name}")
        
        # 非同期サービスを await で呼び出し
        result = await family_service.create_family_member(
            db=db,
            owner_id=current_user.id,
            name=member_in.name,
            relation_type=member_in.relation_type
        )
        
        logger.info(f"家族追加成功: id={result.id}")
        return result
        
    except Exception as e:
        logger.error("家族の登録中にエラーが発生しました", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal Server Error: {str(e)}")

# --- 家族一覧を取得する（カレンダー表示用） ---
@router.get("/list", response_model=List[FamilyMemberResponse])
async def get_family_members(
    db: AsyncSession = Depends(get_db), # 修正：AsyncSession
    current_user: User = Depends(get_current_user)
):
    try:
        logger.info(f"家族一覧取得リクエスト: user_id={current_user.id}")
        
        # 非同期用のセレクトクエリ
        # ログイン中のユーザーに紐づく家族だけを取得
        stmt = select(FamilyMember).where(FamilyMember.owner_user_id == current_user.id)
        result = await db.execute(stmt)
        members = result.scalars().all()
        
        return members
        
    except Exception as e:
        logger.error("家族一覧の取得中にエラーが発生しました", exc_info=True)
        raise HTTPException(status_code=500, detail=f"家族情報の取得に失敗しました: {str(e)}")
    
# --- 自分の基本情報と有料会員ステータスを取得する ---
@router.get("/me")
async def get_my_user_info(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    try:
        # 1. subscriptionsテーブルから最新のステータスを1件取得
        # usersテーブルとuser_idで紐付いている前提です
        stmt = (
            select(Subscription.status)
            .where(Subscription.user_id == current_user.id)
            .order_by(desc(Subscription.created_at))
            .limit(1)
        )
        result = await db.execute(stmt)
        status = result.scalar_one_or_none()

        # 2. フロントエンドの判定に合わせた形式で返す
        return {
            "id": current_user.id,
            "name": current_user.name,
            "stripe_status": status if status else "inactive"
        }
        
    except Exception as e:
        logger.error(f"ユーザー情報の取得に失敗: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail="Internal Server Error")