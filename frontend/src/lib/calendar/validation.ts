// カレンダーバリデーション

export const isValidSelectionDate = (date: Date): boolean => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  // 過去の日付は選択不可
  if (date < today) {
    alert("過去の日付は予約できません。");
    return false;
  }

  // 1年（365日）より先の予約は制限
  const oneYearLater = new Date();
  oneYearLater.setFullYear(today.getFullYear() + 1);
  if (date > oneYearLater) {
    alert("1年より先の予約はできません。");
    return false;
  }

  return true;
};