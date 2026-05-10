# Dioramica — アプリケーション設計（統合）

## 技術スタック

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js (React) |
| Frontend Hosting | AWS Amplify Hosting |
| Backend | NestJS (TypeScript, モノリス) |
| Database | Amazon RDS PostgreSQL |
| Authentication | Amazon Cognito |
| AI Generation | Amazon Bedrock (複数モデル対応) |
| Image Storage | Amazon S3 |
| Payment | Stripe |
| Calendar | Google Calendar API |
| Communication | REST API + Server-Sent Events |

---

## システムアーキテクチャ

```
+-------------------+          +-------------------+          +-------------------+
|                   |   REST   |                   |          |                   |
|   Next.js App     |--------->|   NestJS API      |--------->|  Amazon Bedrock   |
|   (Amplify)       |<---------|   (Monolith)      |<---------|  (AI Generation)  |
|                   |   +SSE   |                   |          |                   |
+-------------------+          +-------------------+          +-------------------+
                               |         |         |
                               v         v         v
                        +-----------+ +------+ +--------+
                        | RDS       | | S3   | | Stripe |
                        | PostgreSQL| |      | |        |
                        +-----------+ +------+ +--------+
                               |
                               v
                        +-----------+     +-----------+
                        | Cognito   |     | Google    |
                        |           |     | Calendar  |
                        +-----------+     +-----------+
```

---

## モジュール構成（Backend）

11モジュール構成のNestJSモノリス:

1. **AuthModule** — Cognito連携認証
2. **UserModule** — プロフィール・日記管理
3. **FeedModule** — フィード生成オーケストレーション
4. **GenerationModule** — AI生成エンジン（Bedrock）
5. **CharacterModule** — キャラクター管理・関係性
6. **QuestionModule** — 質問箱
7. **ImageModule** — 画像アップロード・管理
8. **BillingModule** — Stripe課金
9. **CalendarModule** — Google Calendar連携
10. **FeedbackModule** — フィードバック機能
11. **BroadcastModule** — 全体命令

---

## フロントエンド構成（Next.js）

7モジュール構成:

1. **AuthModule** — ログイン/登録UI
2. **FeedModule** — フィード表示・操作
3. **QuestionBoxModule** — 質問箱UI
4. **MyPageModule** — プロフィール・日記・画像
5. **CharacterModule** — キャラクター管理UI
6. **SettingsModule** — 設定・課金UI
7. **SharedUI** — 共通コンポーネント

---

## 主要データフロー

### フィード生成
1. ユーザーがリフレッシュ → REST POST
2. バックエンドが制限チェック → コンテキスト構築 → キャラ選出
3. Bedrock並列呼び出し → SSEで逐次クライアントに送信
4. 投稿をDB保存

### 課金
1. ユーザーがアップグレード → Stripe Checkout Session作成
2. Stripe決済完了 → Webhook → プラン更新
3. 機能ゲート解除

### 画像アップロード
1. クライアントが署名付きURL取得 → S3直接アップロード
2. アップロード完了通知 → メタデータDB保存
3. 次回フィード生成時にマルチモーダル入力として使用

---

## セキュリティ設計方針

- 全エンドポイントにAuthGuard（Cognito JWT検証）
- 有料機能にBillingGuard（プランベースゲーティング）
- 全エンドポイントにRateLimiter
- 入力バリデーション（class-validator）
- プロンプトインジェクション対策（サニタイズ + 文字数制限）
- CORS制限（Amplifyドメインのみ許可）
- HTTPセキュリティヘッダー（CSP, HSTS, X-Content-Type-Options等）

---

## 詳細ドキュメント参照

- コンポーネント定義: [components.md](./components.md)
- メソッド定義: [component-methods.md](./component-methods.md)
- サービス層: [services.md](./services.md)
- 依存関係: [component-dependency.md](./component-dependency.md)
