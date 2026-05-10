# Dioramica — コンポーネント依存関係

## 依存関係マトリクス

| Module | 依存先 |
|--------|--------|
| AuthModule | UserModule, Cognito |
| UserModule | — |
| FeedModule | GenerationModule, BillingModule, UserModule, CharacterModule, CalendarModule, ImageModule |
| GenerationModule | Bedrock |
| CharacterModule | BillingModule |
| QuestionModule | GenerationModule, UserModule, CharacterModule |
| ImageModule | BillingModule, S3 |
| BillingModule | Stripe |
| CalendarModule | Google Calendar API |
| FeedbackModule | GenerationModule, CharacterModule, FeedModule |
| BroadcastModule | GenerationModule, CharacterModule, BillingModule |

## 依存関係図

```mermaid
flowchart TD
    subgraph External["External Services"]
        Cognito["Amazon Cognito"]
        Bedrock["Amazon Bedrock"]
        S3["Amazon S3"]
        Stripe["Stripe"]
        GCal["Google Calendar API"]
        RDS["RDS PostgreSQL"]
    end

    subgraph App["NestJS Application"]
        Auth["AuthModule"]
        User["UserModule"]
        Feed["FeedModule"]
        Gen["GenerationModule"]
        Char["CharacterModule"]
        Question["QuestionModule"]
        Image["ImageModule"]
        Billing["BillingModule"]
        Calendar["CalendarModule"]
        Feedback["FeedbackModule"]
        Broadcast["BroadcastModule"]
    end

    Auth --> User
    Auth --> Cognito

    Feed --> Gen
    Feed --> Billing
    Feed --> User
    Feed --> Char
    Feed --> Calendar
    Feed --> Image

    Gen --> Bedrock

    Char --> Billing

    Question --> Gen
    Question --> User
    Question --> Char

    Image --> Billing
    Image --> S3

    Billing --> Stripe

    Calendar --> GCal

    Feedback --> Gen
    Feedback --> Char
    Feedback --> Feed

    Broadcast --> Gen
    Broadcast --> Char
    Broadcast --> Billing

    User --> RDS
    Char --> RDS
    Feed --> RDS
    Question --> RDS
    Image --> RDS
    Billing --> RDS
    Calendar --> RDS
```

## データフロー

### フィード生成フロー
```
User Request
    |
    v
FeedController (REST + SSE)
    |
    v
BillingService.checkFeatureAccess() --> 制限チェック
    |
    v
FeedService.generateFeed()
    |
    +---> UserService.getProfile() + getDiaryEntries()
    +---> CalendarService.getEvents()
    +---> ImageService.getUserImages() (最新のもの)
    +---> CharacterService.getAllCharacters() + getRelationships()
    |
    v
GenerationEngine.buildContext() --> コンテキスト集約
    |
    v
GenerationEngine.selectCharacters() --> キャラ選出
    |
    v
[並列] GenerationEngine.buildPrompt() + generateText()
    |
    v (SSE stream)
FeedPost[] --> DB保存 + クライアントへストリーム
```

### 質問箱フロー
```
User opens Question Tab
    |
    v
QuestionController.getQuestions()
    |
    v (未回答 < 3件の場合)
QuestionService.generateQuestions()
    |
    +---> CharacterService (キャラ選出)
    +---> UserService (コンテキスト)
    +---> GenerationEngine (質問生成)
    |
    v
User answers question
    |
    v
QuestionService.answerQuestion()
    |
    v
QuestionService.generateReaction()
    |
    +---> GenerationEngine (リアクション生成)
    |
    v
Reaction displayed
```

### 課金フロー
```
User clicks Upgrade
    |
    v
BillingController.createCheckoutSession()
    |
    v
Stripe Checkout (external)
    |
    v
Stripe Webhook --> BillingController.handleWebhook()
    |
    v
BillingService --> DB更新 (plan status)
    |
    v
Feature gates unlocked
```

## 通信パターン

| パターン | 用途 |
|----------|------|
| REST (JSON) | CRUD操作、設定変更、課金操作 |
| Server-Sent Events (SSE) | フィード生成ストリーミング、全体命令ストリーミング |
| Webhook (Stripe → Backend) | 決済完了通知、サブスクリプション変更通知 |
| OAuth (Backend → Google) | Google Calendar連携 |
| SDK (Backend → AWS) | Cognito認証、Bedrock生成、S3操作 |
