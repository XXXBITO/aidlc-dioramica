# Code Structure

## Build System
- **Type**: npm + Vite
- **Configuration**:
  - `package.json` — 依存関係、スクリプト定義
  - `vite.config.ts` — Vite設定（React plugin, Tailwind plugin）
  - `tsconfig.json` / `tsconfig.app.json` / `tsconfig.node.json` — TypeScript設定

## Key Classes/Modules

```mermaid
flowchart TD
    subgraph Components["React Components"]
        App["App.tsx (Root)"]
        Feed["Feed.tsx"]
        PostCard["PostCard.tsx"]
        QuestionBox["QuestionBox.tsx"]
        MyPage["MyPage.tsx"]
        ProfileEditor["ProfileEditor.tsx"]
        DiaryEditor["DiaryEditor.tsx"]
        Settings["Settings.tsx"]
        TabBar["TabBar.tsx"]
    end

    subgraph Lib["Generation Library"]
        BuildPrompt["build-prompt.ts"]
        GenPosts["generate-posts.ts"]
        GenPileOn["generate-pile-on.ts"]
        GenBroadcast["generate-broadcast.ts"]
        GenQuestions["generate-questions.ts"]
    end

    subgraph DataLayer["Data and Types"]
        Characters["characters.ts"]
        UserProfileData["user-profile.ts"]
        Types["types.ts"]
    end

    subgraph Hooks["Custom Hooks"]
        UsePersistedState["usePersistedState.ts"]
    end
```

### Existing Files Inventory

- `src/App.tsx` — ルートコンポーネント。全体状態管理、タブルーティング、不協和音ロジック
- `src/App.css` — アプリ固有スタイル
- `src/index.css` — グローバルスタイル（Tailwind imports）
- `src/main.tsx` — Reactエントリーポイント
- `src/types.ts` — 全型定義（FeedPost, UserProfile, DiaryEntry, CalendarEvent, QuestionItem, TabId）
- `src/components/Feed.tsx` — フィードUI（リフレッシュ、全体命令、投稿一覧）
- `src/components/PostCard.tsx` — 個別投稿カード表示
- `src/components/QuestionBox.tsx` — 質問箱（生成、回答、リアクション）
- `src/components/MyPage.tsx` — マイページ（プロフィール/日記タブ切り替え）
- `src/components/ProfileEditor.tsx` — プロフィール編集フォーム
- `src/components/DiaryEditor.tsx` — 日記作成・一覧・削除
- `src/components/Settings.tsx` — 設定画面（APIキー、リセット）
- `src/components/TabBar.tsx` — 下部タブバー（ホーム、質問箱、マイページ、設定）
- `src/data/characters.ts` — 13体のキャラクター定義（id, name, avatar, bio, tone, personality, systemPrompt）
- `src/data/user-profile.ts` — デフォルトプロフィール、日記、カレンダーイベント
- `src/hooks/usePersistedState.ts` — localStorage永続化フック
- `src/lib/build-prompt.ts` — プロンプト構築（通常生成、袋叩き、謝罪、全体命令、不協和音）
- `src/lib/generate-posts.ts` — フィード投稿生成（並列API呼び出し）
- `src/lib/generate-pile-on.ts` — 袋叩き投稿生成
- `src/lib/generate-broadcast.ts` — 全体命令投稿生成
- `src/lib/generate-questions.ts` — 質問生成・リアクション生成

## Design Patterns

### Custom Hook Pattern (usePersistedState)
- **Location**: `src/hooks/usePersistedState.ts`
- **Purpose**: React stateとlocalStorageの同期を透過的に行う
- **Implementation**: useState + useCallback でラップし、set時に自動でlocalStorageに書き込み

### Prompt Builder Pattern
- **Location**: `src/lib/build-prompt.ts`
- **Purpose**: キャラクター・ユーザー情報・モードに応じたプロンプトを構築
- **Implementation**: 関数ごとに異なるモード（通常、袋叩き、謝罪、全体命令、不協和音）のプロンプトを返す

### Parallel Generation Pattern
- **Location**: `src/lib/generate-posts.ts`, `generate-pile-on.ts`, `generate-broadcast.ts`
- **Purpose**: 複数キャラクターの投稿を並列に生成してレイテンシを削減
- **Implementation**: Promise.allSettled で並列API呼び出し、失敗したキャラはスキップ

### Container/Presentational Pattern
- **Location**: コンポーネント全体
- **Purpose**: ロジックとUIの分離
- **Implementation**: App.tsx がContainer（状態管理）、Feed/PostCard がPresentational（表示のみ）

## Critical Dependencies

### react (^19.2.5)
- **Version**: 19.x
- **Usage**: UIコンポーネント構築
- **Purpose**: SPAフレームワーク

### tailwindcss (^4.2.4)
- **Version**: 4.x
- **Usage**: ユーティリティファーストCSS
- **Purpose**: スタイリング

### vite (^8.0.10)
- **Version**: 8.x
- **Usage**: ビルドツール、開発サーバー
- **Purpose**: バンドル、HMR

### typescript (~6.0.2)
- **Version**: 6.x
- **Usage**: 型安全性
- **Purpose**: 開発時型チェック
