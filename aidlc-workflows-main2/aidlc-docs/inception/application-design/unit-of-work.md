# Dioramica — Unit of Work 定義

## 分解方針
- **アーキテクチャ**: NestJSモノリス + Next.js フロントエンド
- **Unit規模**: 中程度（関連モジュールをグルーピング、3〜5 Units）
- **構成**: フロントエンド + バックエンドをセット（フルスタック単位）
- **優先順位**: コア体験優先（フィード・キャラクターを先に実装）

---

## Unit 1: 基盤 + 認証（Foundation）

**目的**: アプリケーションの土台。認証、DB接続、プロジェクト構成を確立する。

**含まれるモジュール**:
- Backend: AuthModule, UserModule, 共通基盤（DB接続、AuthGuard、Logger、Config、ErrorHandler）
- Frontend: AuthModule, SharedUI, レイアウト、ルーティング基盤
- Infrastructure: RDS PostgreSQL セットアップ、Cognito設定、Amplify Hosting設定

**主な成果物**:
- NestJSプロジェクト初期構成
- Next.jsプロジェクト初期構成
- ユーザー登録・ログイン・ログアウト
- プロフィールCRUD
- 日記CRUD
- DB スキーマ（users, profiles, diary_entries）
- 認証ガード、エラーハンドラー、ロガー

**実装順序**: 1番目（他の全Unitの前提）

---

## Unit 2: コア体験（Core Experience）

**目的**: Dioramicaの中核価値。キャラクターとフィード生成を実装する。

**含まれるモジュール**:
- Backend: GenerationModule, FeedModule, CharacterModule, FeedbackModule, BroadcastModule
- Frontend: FeedModule, CharacterModule

**主な成果物**:
- プリセットキャラクター定義・管理
- カスタムキャラクター作成・編集・削除
- キャラクター間関係性管理
- フィード生成（Bedrock連携、SSEストリーミング）
- プロンプト構築エンジン（ユーザー情報の深い読み取り、キャラ間関係性反映）
- フィードバック機能（擁護 + 謝罪生成）
- 全体命令機能
- DB スキーマ（characters, relationships, feed_posts）

**実装順序**: 2番目（Unit 1完了後）

---

## Unit 3: インタラクション + メディア（Interaction & Media）

**目的**: 双方向コミュニケーションと画像機能を追加する。

**含まれるモジュール**:
- Backend: QuestionModule, ImageModule, CalendarModule
- Frontend: QuestionBoxModule, MyPageModule（画像アップロード部分、カレンダー連携設定）

**主な成果物**:
- 質問生成・回答・リアクション
- 画像アップロード（S3署名付きURL）
- マルチモーダル入力（画像をLLMに送信）
- 画像生成付き投稿（Bedrock画像生成）
- Google Calendar OAuth連携
- カレンダーイベント取得・コンテキスト反映
- DB スキーマ（questions, images, calendar_connections）

**実装順序**: 3番目（Unit 2完了後）

---

## Unit 4: 課金 + 制限管理（Monetization）

**目的**: フリーミアムモデルを実装し、収益化基盤を確立する。

**含まれるモジュール**:
- Backend: BillingModule, BillingGuard, RateLimiter
- Frontend: SettingsModule（課金UI、プラン表示）

**主な成果物**:
- Stripe連携（Checkout Session、Webhook）
- プラン管理（Free / Premium）
- 機能ゲーティング（BillingGuard）
- リフレッシュ回数制限
- アップグレード誘導UI
- 支払い履歴
- DB スキーマ（subscriptions, payment_history, usage_limits）

**実装順序**: 4番目（Unit 2, 3完了後。制限対象の機能が先に存在する必要がある）

---

## コード構成（Greenfield）

```
dioramica/
├── frontend/                    # Next.js App
│   ├── src/
│   │   ├── app/                 # App Router (pages)
│   │   ├── components/          # UI Components
│   │   │   ├── auth/
│   │   │   ├── feed/
│   │   │   ├── character/
│   │   │   ├── question/
│   │   │   ├── mypage/
│   │   │   ├── settings/
│   │   │   └── shared/
│   │   ├── hooks/
│   │   ├── lib/                 # API client, utilities
│   │   └── types/
│   ├── public/
│   ├── package.json
│   └── next.config.js
│
├── backend/                     # NestJS App
│   ├── src/
│   │   ├── auth/
│   │   ├── user/
│   │   ├── feed/
│   │   ├── generation/
│   │   ├── character/
│   │   ├── question/
│   │   ├── image/
│   │   ├── billing/
│   │   ├── calendar/
│   │   ├── feedback/
│   │   ├── broadcast/
│   │   ├── common/             # Guards, filters, interceptors
│   │   └── main.ts
│   ├── test/
│   ├── package.json
│   └── nest-cli.json
│
├── infrastructure/              # IaC (CDK or Terraform)
│   └── ...
│
└── docs/                        # Project documentation
```

---

## サマリー

| Unit | 名前 | 規模 | 優先度 | 前提 |
|------|------|------|--------|------|
| 1 | 基盤 + 認証 | 中 | 最高 | なし |
| 2 | コア体験 | 大 | 高 | Unit 1 |
| 3 | インタラクション + メディア | 中 | 中 | Unit 2 |
| 4 | 課金 + 制限管理 | 中 | 低 | Unit 2, 3 |
