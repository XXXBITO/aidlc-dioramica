# API Documentation

## External APIs

### Anthropic Claude Messages API
- **Method**: POST
- **Path**: `https://api.anthropic.com/v1/messages`
- **Purpose**: テキスト生成（フィード投稿、袋叩き、全体命令、質問、リアクション）
- **Request**:
  ```json
  {
    "model": "claude-haiku-4-5-20251001",
    "max_tokens": 256-512,
    "system": "<character system prompt>",
    "messages": [{"role": "user", "content": "<generation prompt>"}]
  }
  ```
- **Headers**:
  - `Content-Type: application/json`
  - `x-api-key: <user API key>`
  - `anthropic-version: 2023-06-01`
  - `anthropic-dangerous-direct-browser-access: true`
- **Response**:
  ```json
  {
    "content": [{"type": "text", "text": "<generated text>"}]
  }
  ```

## Internal APIs (Functions)

### generate-posts.ts

#### generateFeedPosts(options: GenerateOptions): Promise<FeedPost[]>
- **Parameters**:
  - `apiKey: string` — Anthropic APIキー
  - `profile: UserProfile` — ユーザープロフィール
  - `diaryEntries: DiaryEntry[]` — 日記エントリー
  - `calendarEvents: CalendarEvent[]` — カレンダーイベント
  - `dissonanceCharacterId?: string` — 不協和音対象キャラID
- **Return**: FeedPost[] — 生成された投稿配列（5-7キャラ x 2投稿 = 10-14件）
- **Behavior**: ランダムに5-7キャラを選出し、並列でAPI呼び出し。不協和音対象は苦言モード。

### generate-pile-on.ts

#### generatePileOnPosts(options: PileOnOptions): Promise<FeedPost[]>
- **Parameters**:
  - `apiKey: string`
  - `targetCharacterId: string` — バッド対象キャラID
  - `targetCharacterName: string` — バッド対象キャラ名
  - `profile: UserProfile`
  - `diaryEntries: DiaryEntry[]`
  - `calendarEvents: CalendarEvent[]`
- **Return**: FeedPost[] — 擁護投稿（最大5件）+ 謝罪投稿（1件）
- **Behavior**: 対象以外から最大5体を選出して擁護、対象キャラは謝罪を生成

### generate-broadcast.ts

#### generateBroadcastPosts(options: BroadcastOptions): Promise<FeedPost[]>
- **Parameters**:
  - `apiKey: string`
  - `command: string` — ユーザーの命令テキスト（最大200文字）
  - `profile: UserProfile`
  - `diaryEntries: DiaryEntry[]`
  - `calendarEvents: CalendarEvent[]`
  - `maxCharacters?: number` — 応答キャラ数上限（デフォルト10）
- **Return**: FeedPost[] — 各キャラの応答投稿
- **Behavior**: 全キャラからランダムに最大10体を選出、命令に対する応答を並列生成

### generate-questions.ts

#### generateQuestions(options: GenerateQuestionsOptions): Promise<QuestionItem[]>
- **Parameters**:
  - `apiKey: string`
  - `profile: UserProfile`
  - `diaryEntries: DiaryEntry[]`
  - `calendarEvents: CalendarEvent[]`
  - `existingQuestions: QuestionItem[]`
  - `forceAdd?: boolean` — 手動追加モード
- **Return**: QuestionItem[] — 生成された質問（2-3件）
- **Behavior**: 未回答3件未満で自動補充、または手動追加。既存キャラと被らないように選出。

#### generateReaction(options: GenerateReactionOptions): Promise<string>
- **Parameters**:
  - `apiKey: string`
  - `question: QuestionItem`
  - `answer: string` — ユーザーの回答テキスト
  - `profile: UserProfile`
- **Return**: string — キャラクターのリアクションテキスト

### build-prompt.ts

#### buildUserContext(profile, diaryEntries, calendarEvents): string
- **Purpose**: ユーザー情報をプロンプト用テキストに整形

#### buildGenerationPrompt(character, profile, diaryEntries, calendarEvents): {system, user}
- **Purpose**: 通常フィード生成用プロンプト構築

#### buildPileOnPrompt(attacker, targetCharName, profile): {system, user}
- **Purpose**: 袋叩き擁護側プロンプト構築

#### buildApologyPrompt(target, profile): {system, user}
- **Purpose**: 袋叩き謝罪側プロンプト構築

#### buildBroadcastPrompt(character, command, profile, diaryEntries, calendarEvents): {system, user}
- **Purpose**: 全体命令プロンプト構築（インジェクション対策付き）

#### buildDissonancePrompt(character, profile, diaryEntries, calendarEvents): {system, user}
- **Purpose**: 不協和音（苦言モード）プロンプト構築

## Data Models

### FeedPost
- **Fields**: id, characterId, characterName, characterAvatar, content, timestamp, isBadded?, isDissonance?
- **Relationships**: Character (via characterId)
- **Validation**: なし（生成時に構築）

### UserProfile
- **Fields**: name, age, occupation, hobbies[], interests[], recentEvents, freeText
- **Relationships**: なし
- **Validation**: フロントエンドフォームのみ

### DiaryEntry
- **Fields**: id, date, mood, todayEvents, tomorrowPlans, freeNotes
- **Relationships**: なし
- **Validation**: todayEvents必須

### CalendarEvent
- **Fields**: date, time, title
- **Relationships**: なし
- **Validation**: なし

### QuestionItem
- **Fields**: id, characterId, characterName, characterAvatar, questionText, answerText?, reactionText?, status, createdAt
- **Relationships**: Character (via characterId)
- **Validation**: なし

### Character
- **Fields**: id, name, avatar, bio, tone, personality, systemPrompt
- **Relationships**: FeedPost, QuestionItem (via id)
- **Validation**: 静的定義（ハードコード）
