# Code Quality Assessment

## Test Coverage
- **Overall**: None（テストコード未実装）
- **Unit Tests**: なし
- **Integration Tests**: なし
- **E2E Tests**: なし

## Code Quality Indicators
- **Linting**: 設定済み（ESLint + typescript-eslint + react-hooks + react-refresh）
- **Code Style**: 一貫性あり（Tailwind CSS、関数コンポーネント、TypeScript strict）
- **Documentation**: 最小限（日本語コメントが一部あり、JSDoc なし）
- **Type Safety**: 良好（TypeScript strict、明示的な型定義）

## Technical Debt

### 高優先度
1. **テスト未実装** — テストコードが一切存在しない
2. **APIキーのブラウザ直接使用** — `anthropic-dangerous-direct-browser-access` ヘッダーを使用してブラウザからAPIを直接呼び出し。本番ではバックエンドプロキシが必要
3. **エラーハンドリングが最小限** — try/catch でコンソールログのみ。ユーザーへのフィードバックは簡易的

### 中優先度
4. **状態管理がApp.tsxに集中** — 全状態がルートコンポーネントに集約。スケール時に問題になる可能性
5. **キャラクターデータのハードコード** — 13体のキャラクターが静的ファイルに定義。動的追加・編集不可
6. **localStorage依存** — データ容量制限（5-10MB）、デバイス間同期不可
7. **一時的リセットロジック** — App.tsx内に `dioramica-reset-v2` というマイグレーション用コードが残存

### 低優先度
8. **CSS重複** — App.css と index.css の役割分担が不明確
9. **getTimeAgo関数の重複** — generate-posts.ts, generate-pile-on.ts, generate-broadcast.ts に同一関数が存在
10. **カレンダーイベントが静的** — defaultCalendarEvents がハードコードされ、ユーザー編集不可

## Patterns and Anti-patterns

### Good Patterns
- **Promise.allSettled** — 並列API呼び出しで一部失敗しても全体が止まらない
- **usePersistedState** — localStorage同期の関心事を分離
- **プロンプトインジェクション対策** — 全体命令で `<>` を全角に置換、200文字制限
- **楽観的UI更新** — バッドボタン押下時に即座にUIを更新
- **型安全性** — 明示的なインターフェース定義、discriminated union（TabId）

### Anti-patterns
- **God Component** — App.tsx が全状態と全ロジックを保持（約200行）
- **Prop Drilling** — apiKey, profile, diaryEntries が深くドリルダウン
- **Magic Numbers** — 不協和音の閾値20、キャラ選出数5-7、質問補充閾値3 がハードコード
- **関数重複** — getTimeAgo が3ファイルに重複定義
- **副作用の混在** — QuestionBox内でuseEffectによる自動生成が暗黙的に発火
