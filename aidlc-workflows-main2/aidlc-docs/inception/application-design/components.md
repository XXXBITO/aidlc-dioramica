# Dioramica — コンポーネント定義

## システム全体構成

```
+------------------+       +------------------+       +------------------+
|   Frontend       |       |   Backend        |       |   External       |
|   (Next.js)      |<----->|   (NestJS)       |<----->|   Services       |
|   Amplify        |  REST |   Monolith       |       |                  |
|   Hosting        |  +SSE |                  |       | - Bedrock        |
+------------------+       +------------------+       | - Cognito        |
                           |                  |       | - S3             |
                           |   RDS PostgreSQL |       | - Stripe         |
                           +------------------+       | - Google Cal API |
                                                      +------------------+
```

---

## Frontend Components

### FC-01: AuthModule
- **Purpose**: 認証UI（ログイン、登録、パスワードリセット）
- **Responsibilities**:
  - Cognito連携のログイン/登録フォーム
  - OAuthフロー（Google）
  - セッション管理（トークン保持・リフレッシュ）
  - 認証状態に基づくルートガード

### FC-02: FeedModule
- **Purpose**: フィード表示・操作UI
- **Responsibilities**:
  - 投稿一覧表示（テキスト + 画像）
  - Pull to Refresh操作
  - SSEによるストリーミング受信・逐次表示
  - フィードバックボタン
  - 全体命令フォーム

### FC-03: QuestionBoxModule
- **Purpose**: 質問箱UI
- **Responsibilities**:
  - 未回答質問の表示
  - 回答入力・送信
  - リアクション表示
  - 質問追加リクエスト

### FC-04: MyPageModule
- **Purpose**: ユーザー情報管理UI
- **Responsibilities**:
  - プロフィール編集フォーム
  - 日記作成・一覧・編集・削除
  - 画像アップロード（プレビュー付き）
  - Google Calendar連携設定

### FC-05: CharacterModule
- **Purpose**: キャラクター管理UI
- **Responsibilities**:
  - プリセットキャラ一覧表示
  - カスタムキャラ作成・編集・削除フォーム
  - 関係性設定UI

### FC-06: SettingsModule
- **Purpose**: アプリ設定・課金UI
- **Responsibilities**:
  - プラン表示・比較
  - Stripe決済フロー
  - サブスクリプション管理
  - アカウント設定

### FC-07: SharedUI
- **Purpose**: 共通UIコンポーネント
- **Responsibilities**:
  - レイアウト（ヘッダー、タブバー、ナビゲーション）
  - 共通コンポーネント（ボタン、モーダル、ローディング等）
  - 制限到達時のアップグレード誘導UI

---

## Backend Components

### BC-01: AuthController
- **Purpose**: 認証エンドポイント
- **Responsibilities**:
  - Cognito連携のユーザー登録・ログイン
  - トークン検証ミドルウェア
  - セッション管理

### BC-02: UserController / UserService
- **Purpose**: ユーザー情報管理
- **Responsibilities**:
  - プロフィールCRUD
  - 日記CRUD
  - ユーザー設定管理

### BC-03: FeedController / FeedService
- **Purpose**: フィード生成・管理
- **Responsibilities**:
  - フィード生成リクエスト受付
  - SSEストリーミングレスポンス
  - 生成済み投稿の保存・取得
  - リフレッシュ回数制限の管理

### BC-04: GenerationEngine
- **Purpose**: AI生成のコアロジック
- **Responsibilities**:
  - プロンプト構築（ユーザー情報 + キャラ情報 + コンテキスト）
  - Amazon Bedrock API呼び出し
  - キャラクター間関係性の反映
  - ユーザー情報の深い読み取りロジック
  - 画像生成リクエスト

### BC-05: CharacterController / CharacterService
- **Purpose**: キャラクター管理
- **Responsibilities**:
  - プリセットキャラ提供
  - カスタムキャラCRUD
  - 関係性管理
  - キャラクター選出ロジック

### BC-06: QuestionController / QuestionService
- **Purpose**: 質問箱機能
- **Responsibilities**:
  - 質問生成
  - 回答受付
  - リアクション生成
  - 回答のコンテキスト反映

### BC-07: ImageController / ImageService
- **Purpose**: 画像管理
- **Responsibilities**:
  - S3へのアップロード（署名付きURL発行）
  - 画像メタデータ管理
  - マルチモーダル入力のためのLLMへの画像送信
  - 画像生成結果の保存

### BC-08: BillingController / BillingService
- **Purpose**: 課金・サブスクリプション管理
- **Responsibilities**:
  - Stripe連携（Checkout Session、Webhook）
  - プラン管理
  - 利用制限の判定
  - 支払い履歴

### BC-09: CalendarController / CalendarService
- **Purpose**: Google Calendar連携
- **Responsibilities**:
  - OAuth認証フロー（Google）
  - カレンダーイベント取得・キャッシュ
  - 連携の有効/無効切り替え

### BC-10: FeedbackController / FeedbackService
- **Purpose**: フィードバック機能（旧袋叩き）
- **Responsibilities**:
  - フィードバック受付
  - 擁護投稿生成トリガー
  - 謝罪投稿生成トリガー

### BC-11: BroadcastController / BroadcastService
- **Purpose**: 全体命令機能
- **Responsibilities**:
  - 命令テキスト受付・サニタイズ
  - 全キャラへの一斉生成トリガー
  - プロンプトインジェクション対策
