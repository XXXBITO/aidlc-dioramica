# System Architecture

## System Overview

Dioramica はクライアントサイドのみで動作するシングルページアプリケーション（SPA）。React + TypeScript で構築され、Anthropic Claude API をブラウザから直接呼び出す。データ永続化は localStorage のみ。バックエンドサーバーは存在しない。

## Architecture Diagram

```mermaid
flowchart TD
    subgraph Browser["ブラウザ"]
        subgraph UI["UI Layer (React Components)"]
            App["App.tsx"]
            Feed["Feed.tsx"]
            PostCard["PostCard.tsx"]
            QuestionBox["QuestionBox.tsx"]
            MyPage["MyPage.tsx"]
            ProfileEditor["ProfileEditor.tsx"]
            DiaryEditor["DiaryEditor.tsx"]
            Settings["Settings.tsx"]
            TabBar["TabBar.tsx"]
        end

        subgraph Logic["Business Logic Layer (lib/)"]
            BuildPrompt["build-prompt.ts"]
            GenPosts["generate-posts.ts"]
            GenPileOn["generate-pile-on.ts"]
            GenBroadcast["generate-broadcast.ts"]
            GenQuestions["generate-questions.ts"]
        end

        subgraph Data["Data Layer"]
            Characters["characters.ts"]
            UserProfile["user-profile.ts"]
            Types["types.ts"]
            Hooks["usePersistedState.ts"]
        end

        subgraph Storage["Persistence"]
            LS["localStorage"]
        end
    end

    subgraph External["External Services"]
        Claude["Anthropic Claude API"]
    end

    App --> Feed
    App --> QuestionBox
    App --> MyPage
    App --> Settings
    App --> TabBar
    Feed --> PostCard
    MyPage --> ProfileEditor
    MyPage --> DiaryEditor

    App --> GenPosts
    App --> GenPileOn
    App --> GenBroadcast
    QuestionBox --> GenQuestions

    GenPosts --> BuildPrompt
    GenPileOn --> BuildPrompt
    GenBroadcast --> BuildPrompt
    GenQuestions --> BuildPrompt

    GenPosts --> Characters
    GenPileOn --> Characters
    GenBroadcast --> Characters
    GenQuestions --> Characters

    BuildPrompt --> UserProfile

    Hooks --> LS
    App --> Hooks

    GenPosts --> Claude
    GenPileOn --> Claude
    GenBroadcast --> Claude
    GenQuestions --> Claude
```

## Component Descriptions

### App.tsx (Root)
- **Purpose**: アプリケーションのエントリーポイント、全体状態管理
- **Responsibilities**: タブルーティング、フィード状態、不協和音ロジック、全体命令状態
- **Dependencies**: 全コンポーネント、全生成ライブラリ、hooks、data
- **Type**: Application

### Feed.tsx
- **Purpose**: フィードUI（リフレッシュボタン、全体命令フォーム、投稿一覧）
- **Responsibilities**: 投稿表示、ローディング状態、ユーザー操作のコールバック
- **Dependencies**: PostCard, types
- **Type**: Application (Presentational)

### PostCard.tsx
- **Purpose**: 個別投稿カードの表示
- **Responsibilities**: キャラ情報表示、バッドボタン、状態表示
- **Dependencies**: types
- **Type**: Application (Presentational)

### QuestionBox.tsx
- **Purpose**: 質問箱の全機能
- **Responsibilities**: 質問生成、回答入力、リアクション表示、自動補充
- **Dependencies**: generate-questions, user-profile, types
- **Type**: Application (Container)

### MyPage.tsx
- **Purpose**: プロフィール・日記のタブ切り替え
- **Responsibilities**: サブタブ管理
- **Dependencies**: ProfileEditor, DiaryEditor, types
- **Type**: Application (Container)

### Generation Engine (lib/)
- **Purpose**: LLM API呼び出しとプロンプト構築
- **Responsibilities**: プロンプト組み立て、API通信、レスポンスパース
- **Dependencies**: characters, types, Anthropic API
- **Type**: Application (Service Layer)

## Data Flow

```mermaid
sequenceDiagram
    participant U as ユーザー
    participant A as App
    participant G as generate-posts
    participant B as build-prompt
    participant C as Claude API

    U->>A: Pull to Refresh
    A->>G: generateFeedPosts(options)
    G->>G: ランダムに5-7キャラ選出
    loop 各キャラクター
        G->>B: buildGenerationPrompt(char, profile, diary, calendar)
        B-->>G: {system, user} prompt
        G->>C: POST /v1/messages
        C-->>G: 生成テキスト
    end
    G-->>A: FeedPost[]
    A->>A: setPosts([...new, ...old])
    A-->>U: フィード更新表示
```

## Integration Points

- **External APIs**:
  - Anthropic Claude API (`https://api.anthropic.com/v1/messages`) — テキスト生成。モデル: claude-haiku-4-5-20251001。ブラウザ直接呼び出し（`anthropic-dangerous-direct-browser-access` ヘッダー使用）

- **Databases**: なし（localStorage のみ）

- **Third-party Services**: なし

## Infrastructure Components

- **CDK Stacks**: なし
- **Deployment Model**: 静的ファイルホスティング（Vite ビルド出力）
- **Networking**: クライアントサイドのみ。CORS制約あり（Anthropic APIのdirect-browser-accessヘッダーで回避）
