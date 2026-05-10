# Dioramica — サービス層定義

## サービスアーキテクチャ概要

NestJSモノリス内のモジュール構成。各モジュールはController + Service + Repository パターンで構成。

```
+------------------------------------------------------------------+
|                        NestJS Application                         |
+------------------------------------------------------------------+
|                                                                    |
|  +------------+  +------------+  +------------+  +------------+   |
|  | Auth       |  | User       |  | Feed       |  | Generation |   |
|  | Module     |  | Module     |  | Module     |  | Module     |   |
|  +------------+  +------------+  +------------+  +------------+   |
|                                                                    |
|  +------------+  +------------+  +------------+  +------------+   |
|  | Character  |  | Question   |  | Image      |  | Billing    |   |
|  | Module     |  | Module     |  | Module     |  | Module     |   |
|  +------------+  +------------+  +------------+  +------------+   |
|                                                                    |
|  +------------+  +------------+  +------------+                   |
|  | Calendar   |  | Feedback   |  | Broadcast  |                   |
|  | Module     |  | Module     |  | Module     |                   |
|  +------------+  +------------+  +------------+                   |
|                                                                    |
|  +----------------------------------------------------------+    |
|  |                    Shared / Common                         |    |
|  |  - Database (TypeORM + PostgreSQL)                        |    |
|  |  - Auth Guard (Cognito JWT validation)                    |    |
|  |  - Billing Guard (plan-based feature gating)              |    |
|  |  - Logger (structured logging)                            |    |
|  |  - Config (environment variables)                         |    |
|  +----------------------------------------------------------+    |
+------------------------------------------------------------------+
```

---

## Module Definitions

### AuthModule
- **Responsibility**: Cognito連携の認証・認可
- **Orchestration**: Cognito SDK → トークン検証 → ユーザー作成/取得
- **External Dependencies**: Amazon Cognito
- **Internal Dependencies**: UserModule（ユーザー作成時）

### UserModule
- **Responsibility**: ユーザーデータ管理（プロフィール、日記）
- **Orchestration**: CRUD操作 → DB永続化
- **External Dependencies**: なし
- **Internal Dependencies**: なし

### FeedModule
- **Responsibility**: フィード生成のオーケストレーション
- **Orchestration**: 
  1. BillingService.checkFeatureAccess → 制限チェック
  2. GenerationEngine.buildContext → コンテキスト構築
  3. GenerationEngine.selectCharacters → キャラ選出
  4. GenerationEngine.generateText → 並列テキスト生成（SSEストリーム）
  5. 必要に応じて GenerationEngine.generateImage → 画像生成
  6. 投稿保存
- **External Dependencies**: なし（GenerationEngine経由でBedrock）
- **Internal Dependencies**: GenerationModule, BillingModule, UserModule, CharacterModule, CalendarModule, ImageModule

### GenerationModule
- **Responsibility**: AI生成のコアエンジン（プロンプト構築、Bedrock呼び出し）
- **Orchestration**: プロンプト構築 → Bedrock API呼び出し → レスポンスパース
- **External Dependencies**: Amazon Bedrock
- **Internal Dependencies**: なし（他モジュールから呼ばれる）

### CharacterModule
- **Responsibility**: キャラクターデータ管理
- **Orchestration**: CRUD操作 + 関係性管理 → DB永続化
- **External Dependencies**: なし
- **Internal Dependencies**: BillingModule（カスタムキャラ作成時のプランチェック）

### QuestionModule
- **Responsibility**: 質問箱機能のオーケストレーション
- **Orchestration**:
  1. 質問生成: GenerationEngine → 質問テキスト生成 → DB保存
  2. 回答処理: 回答保存 → GenerationEngine → リアクション生成 → DB保存
- **External Dependencies**: なし（GenerationEngine経由でBedrock）
- **Internal Dependencies**: GenerationModule, UserModule, CharacterModule

### ImageModule
- **Responsibility**: 画像アップロード・管理
- **Orchestration**: 署名付きURL発行 → S3アップロード → メタデータ保存
- **External Dependencies**: Amazon S3
- **Internal Dependencies**: BillingModule（有料機能チェック）

### BillingModule
- **Responsibility**: 課金・プラン管理
- **Orchestration**: Stripe API連携 → プラン状態管理 → 機能ゲーティング
- **External Dependencies**: Stripe API
- **Internal Dependencies**: なし（他モジュールから参照される）

### CalendarModule
- **Responsibility**: Google Calendar連携
- **Orchestration**: OAuth認証 → Google Calendar API → イベント取得・キャッシュ
- **External Dependencies**: Google Calendar API
- **Internal Dependencies**: なし

### FeedbackModule
- **Responsibility**: フィードバック機能
- **Orchestration**: フィードバック受付 → GenerationEngine → 擁護+謝罪投稿生成
- **External Dependencies**: なし（GenerationEngine経由でBedrock）
- **Internal Dependencies**: GenerationModule, CharacterModule, FeedModule

### BroadcastModule
- **Responsibility**: 全体命令機能
- **Orchestration**: 命令サニタイズ → キャラ選出 → GenerationEngine → 並列生成（SSEストリーム）
- **External Dependencies**: なし（GenerationEngine経由でBedrock）
- **Internal Dependencies**: GenerationModule, CharacterModule, BillingModule

---

## Cross-Cutting Concerns

### AuthGuard
- 全APIエンドポイントに適用（public除く）
- Cognito JWTトークンの検証
- userId の抽出

### BillingGuard
- 有料機能エンドポイントに適用
- ユーザーのプランに基づく機能ゲーティング
- 制限到達時の403レスポンス

### RateLimiter
- 全APIエンドポイントに適用
- IP + userId ベースのレート制限

### Logger
- 構造化ログ（JSON形式）
- リクエストID、ユーザーID、タイムスタンプ含む
- 機密情報のマスキング

### ErrorHandler
- グローバル例外フィルター
- ユーザー向けエラーメッセージ（内部情報非公開）
- エラーログ記録
