# Stripe設計

# Stripe 設計メモ

## 概要

本アプリでは歯科プレミアム機能の解放のために Stripe を利用する。

## 課金方式

- 月額サブスク（100円）

## 利用するStripe機能

- **Stripe Webhook**: 決済成功をトリガーにDBを自動更新し、確実な権限付与を行う。
- **Stripe Checkout**: フロント実装を簡略化しつつ、セキュアな決済を提供。＃

## 支払いフロー

1. ユーザーが「プレミアムに申し込む」ボタンを押す
2. バックエンドで Stripe Checkout Session を作成（metadata に user_id を含める）
3. Stripe決済画面へ遷移し決済完了
4. `success_url`（Frame 11）へリダイレクト（「決済が完了しました」と表示）。
5. **Webhook (`checkout.session.completed`) 受信後**、バックエンドで以下の処理を実行：
- `metadata` の `user_id` を元に、`subscriptions` テーブルのレコードを `INSERT` または `UPDATE`。
- **`status` を `active` に設定。**
- `stripe_subscription_id` と `current_period_end` を保存

## 支払い成功の判定

プレミアム機能（家族追加など）の利用可否は、**`subscriptions.status == 'active'` かつ `current_period_end > 現在時刻` であること**をDB照会して判定する

## DBに保存する情報

subscriptionsテーブル

- id
- user_id
- stripe_subscription_id
- status
- current_period_end

## 今回やらないこと（MVP）

- 請求書管理
- 返金対応
- 解約・更新処理
- Webhookの複数イベント対応