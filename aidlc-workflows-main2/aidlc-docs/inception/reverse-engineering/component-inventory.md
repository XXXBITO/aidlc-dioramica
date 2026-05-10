# Component Inventory

## Application Packages
- dioramica-demo — メインアプリケーション（SPA）

## Infrastructure Packages
- なし（静的ファイルホスティング前提、IaCなし）

## Shared Packages
- なし（単一パッケージ構成）

## Test Packages
- なし（テストコード未実装）

## Internal Module Breakdown

### UI Components (src/components/)
| Module | Purpose |
|--------|---------|
| Feed.tsx | フィードUI（リフレッシュ、全体命令、投稿一覧） |
| PostCard.tsx | 個別投稿カード |
| QuestionBox.tsx | 質問箱（生成、回答、リアクション） |
| MyPage.tsx | マイページ（タブ切り替え） |
| ProfileEditor.tsx | プロフィール編集フォーム |
| DiaryEditor.tsx | 日記作成・管理 |
| Settings.tsx | 設定画面 |
| TabBar.tsx | 下部タブバー |

### Generation Library (src/lib/)
| Module | Purpose |
|--------|---------|
| build-prompt.ts | プロンプト構築（6種類のプロンプトビルダー） |
| generate-posts.ts | フィード投稿生成 |
| generate-pile-on.ts | 袋叩き投稿生成 |
| generate-broadcast.ts | 全体命令投稿生成 |
| generate-questions.ts | 質問・リアクション生成 |

### Data Layer (src/data/)
| Module | Purpose |
|--------|---------|
| characters.ts | 13体のキャラクター定義 |
| user-profile.ts | デフォルトプロフィール・日記・カレンダー |

### Hooks (src/hooks/)
| Module | Purpose |
|--------|---------|
| usePersistedState.ts | localStorage永続化フック |

### Core (src/)
| Module | Purpose |
|--------|---------|
| App.tsx | ルートコンポーネント |
| types.ts | 型定義 |
| main.tsx | エントリーポイント |
| index.css | グローバルスタイル |
| App.css | アプリスタイル |

## Total Count
- **Total Packages**: 1
- **Application**: 1
- **Infrastructure**: 0
- **Shared**: 0
- **Test**: 0
- **Total Source Files**: 19（TSX/TS）
