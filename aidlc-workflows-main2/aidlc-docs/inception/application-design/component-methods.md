# Dioramica — コンポーネントメソッド定義

> Note: ここではメソッドシグネチャと高レベルの目的を定義する。
> 詳細なビジネスロジックは Construction Phase の Functional Design で定義する。

---

## BC-02: UserService

| Method | Input | Output | Purpose |
|--------|-------|--------|---------|
| `getProfile(userId)` | userId: string | UserProfile | ユーザープロフィール取得 |
| `updateProfile(userId, data)` | userId: string, data: UpdateProfileDto | UserProfile | プロフィール更新 |
| `createDiaryEntry(userId, data)` | userId: string, data: CreateDiaryDto | DiaryEntry | 日記作成 |
| `getDiaryEntries(userId, limit?)` | userId: string, limit?: number | DiaryEntry[] | 日記一覧取得 |
| `updateDiaryEntry(userId, entryId, data)` | userId: string, entryId: string, data: UpdateDiaryDto | DiaryEntry | 日記更新 |
| `deleteDiaryEntry(userId, entryId)` | userId: string, entryId: string | void | 日記削除 |

---

## BC-03: FeedService

| Method | Input | Output | Purpose |
|--------|-------|--------|---------|
| `generateFeed(userId)` | userId: string | SSE Stream of FeedPost[] | フィード生成（ストリーミング） |
| `getFeedHistory(userId, cursor?)` | userId: string, cursor?: string | PaginatedFeedPosts | 過去の投稿取得 |
| `checkRefreshLimit(userId)` | userId: string | { remaining: number, limit: number } | リフレッシュ残回数確認 |

---

## BC-04: GenerationEngine

| Method | Input | Output | Purpose |
|--------|-------|--------|---------|
| `buildPrompt(character, context)` | character: Character, context: GenerationContext | PromptPayload | プロンプト構築 |
| `generateText(prompt)` | prompt: PromptPayload | string | Bedrock経由テキスト生成 |
| `generateImage(description)` | description: string | ImageUrl | Bedrock経由画像生成 |
| `buildContext(userId)` | userId: string | GenerationContext | ユーザー情報をコンテキストに集約 |
| `selectCharacters(userId, count)` | userId: string, count: number | Character[] | 生成対象キャラ選出 |
| `buildRelationshipContext(characters)` | characters: Character[] | RelationshipMap | キャラ間関係性コンテキスト構築 |

---

## BC-05: CharacterService

| Method | Input | Output | Purpose |
|--------|-------|--------|---------|
| `getPresetCharacters()` | — | Character[] | プリセットキャラ一覧 |
| `getUserCharacters(userId)` | userId: string | Character[] | ユーザーのカスタムキャラ一覧 |
| `getAllCharacters(userId)` | userId: string | Character[] | プリセット + カスタム全キャラ |
| `createCharacter(userId, data)` | userId: string, data: CreateCharacterDto | Character | カスタムキャラ作成 |
| `updateCharacter(userId, charId, data)` | userId: string, charId: string, data: UpdateCharacterDto | Character | カスタムキャラ更新 |
| `deleteCharacter(userId, charId)` | userId: string, charId: string | void | カスタムキャラ削除 |
| `setRelationship(userId, charId1, charId2, type)` | userId: string, charId1: string, charId2: string, type: RelationType | void | 関係性設定 |
| `getRelationships(userId)` | userId: string | Relationship[] | 関係性一覧取得 |

---

## BC-06: QuestionService

| Method | Input | Output | Purpose |
|--------|-------|--------|---------|
| `getQuestions(userId, status?)` | userId: string, status?: QuestionStatus | QuestionItem[] | 質問一覧取得 |
| `generateQuestions(userId, count?)` | userId: string, count?: number | QuestionItem[] | 質問生成 |
| `answerQuestion(userId, questionId, answer)` | userId: string, questionId: string, answer: string | QuestionItem | 質問に回答 |
| `generateReaction(userId, questionId)` | userId: string, questionId: string | string | リアクション生成 |

---

## BC-07: ImageService

| Method | Input | Output | Purpose |
|--------|-------|--------|---------|
| `getUploadUrl(userId, filename, contentType)` | userId: string, filename: string, contentType: string | { uploadUrl: string, imageId: string } | 署名付きアップロードURL発行 |
| `confirmUpload(userId, imageId)` | userId: string, imageId: string | ImageMetadata | アップロード完了確認 |
| `getUserImages(userId)` | userId: string | ImageMetadata[] | ユーザー画像一覧 |
| `deleteImage(userId, imageId)` | userId: string, imageId: string | void | 画像削除 |

---

## BC-08: BillingService

| Method | Input | Output | Purpose |
|--------|-------|--------|---------|
| `getCurrentPlan(userId)` | userId: string | PlanInfo | 現在のプラン取得 |
| `createCheckoutSession(userId, planId)` | userId: string, planId: string | { sessionUrl: string } | Stripe Checkout Session作成 |
| `handleWebhook(event)` | event: StripeEvent | void | Stripe Webhook処理 |
| `cancelSubscription(userId)` | userId: string | void | サブスクリプション解約 |
| `getPaymentHistory(userId)` | userId: string | PaymentRecord[] | 支払い履歴取得 |
| `checkFeatureAccess(userId, feature)` | userId: string, feature: FeatureType | boolean | 機能アクセス権限チェック |

---

## BC-09: CalendarService

| Method | Input | Output | Purpose |
|--------|-------|--------|---------|
| `initiateOAuth(userId)` | userId: string | { authUrl: string } | Google OAuth開始 |
| `handleOAuthCallback(userId, code)` | userId: string, code: string | void | OAuthコールバック処理 |
| `getEvents(userId, dateRange)` | userId: string, dateRange: DateRange | CalendarEvent[] | カレンダーイベント取得 |
| `disconnectCalendar(userId)` | userId: string | void | カレンダー連携解除 |
| `isConnected(userId)` | userId: string | boolean | 連携状態確認 |

---

## BC-10: FeedbackService

| Method | Input | Output | Purpose |
|--------|-------|--------|---------|
| `submitFeedback(userId, postId)` | userId: string, postId: string | FeedPost[] | フィードバック送信 → 擁護+謝罪投稿生成 |

---

## BC-11: BroadcastService

| Method | Input | Output | Purpose |
|--------|-------|--------|---------|
| `broadcast(userId, command)` | userId: string, command: string | SSE Stream of FeedPost[] | 全体命令実行（ストリーミング） |
