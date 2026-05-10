# Business Overview

## Business Context Diagram

```mermaid
flowchart TD
    User["ユーザー（一般利用者）"]
    App["Dioramica App"]
    LLM["Anthropic Claude API"]
    Storage["Browser localStorage"]

    User -->|プロフィール・日記入力| App
    User -->|フィード閲覧・操作| App
    App -->|プロンプト送信| LLM
    LLM -->|生成テキスト| App
    App -->|永続化| Storage
    Storage -->|復元| App
```

## Business Description

- **Business Description**: Dioramica は「ユーザー専用のジオラマ世界」を提供するアプリケーション。ユーザーが入力した自分自身の情報（プロフィール、日記、カレンダー）をもとに、ジオラマ世界に住むAIキャラクターたちがSNS風の投稿を生成する。ユーザーは「神」のような立場で、自分について語り合うキャラクターたちを眺め、時に介入する体験を得る。

- **Business Transactions**:
  1. **フィード生成（Pull to Refresh）** — ユーザーがリフレッシュすると、複数キャラクターがユーザー情報に基づいた投稿を一斉に生成
  2. **バッドボタン（袋叩きトリガー）** — ユーザーが投稿に不満を示すと、他キャラが擁護し対象キャラが謝罪する
  3. **全体命令（ブロードキャスト）** — ユーザーが全キャラに一斉指示を出し、各キャラが個性的に応答する
  4. **不協和音（ディソナンス）** — 累積20投稿ごとに1体が「心配・苦言」モードで投稿する自動イベント
  5. **質問箱** — キャラがユーザーに質問し、回答するとリアクションが返る双方向コミュニケーション
  6. **プロフィール管理** — ユーザーが自分の情報を編集し、キャラクターの生成コンテキストを更新
  7. **日記管理** — ユーザーが日々の出来事を記録し、キャラクターの話題ソースを提供

- **Business Dictionary**:
  | 用語 | 意味 |
  |------|------|
  | ジオラマ世界 | ユーザー専用の仮想空間。AIキャラクターが住む |
  | 住人 | ジオラマ世界に住むAIキャラクター |
  | フィード | SNS風のタイムライン。住人たちの投稿が表示される |
  | バッドボタン | 投稿への不満表明。袋叩きイベントをトリガーする |
  | 袋叩き | バッド対象キャラを他キャラが非難し、対象が謝罪するイベント |
  | 全体命令 | ユーザーから全住人への一斉指示 |
  | 不協和音 | 累積投稿数に基づく自動苦言イベント |
  | 質問箱 | 住人がユーザーに質問する双方向機能 |
  | Pull to Refresh | フィード更新操作 |

## Component Level Business Descriptions

### App (Root Component)
- **Purpose**: アプリケーション全体の状態管理とルーティング
- **Responsibilities**: タブ切り替え、全機能の統合、不協和音ロジックの制御

### Feed System
- **Purpose**: SNS風タイムラインの表示と操作
- **Responsibilities**: 投稿一覧表示、リフレッシュ、バッドボタン、全体命令フォーム

### Question Box System
- **Purpose**: キャラクターとユーザーの双方向コミュニケーション
- **Responsibilities**: 質問生成、回答受付、リアクション生成

### MyPage System
- **Purpose**: ユーザー情報の入力・管理
- **Responsibilities**: プロフィール編集、日記作成・管理

### Generation Engine (lib/)
- **Purpose**: LLM APIを使ったコンテンツ生成
- **Responsibilities**: プロンプト構築、API呼び出し、レスポンスパース、各種生成モード対応
