# Dependencies

## Internal Dependencies

```mermaid
flowchart TD
    App["App.tsx"]
    Feed["Feed.tsx"]
    PostCard["PostCard.tsx"]
    QB["QuestionBox.tsx"]
    MP["MyPage.tsx"]
    PE["ProfileEditor.tsx"]
    DE["DiaryEditor.tsx"]
    Settings["Settings.tsx"]
    TabBar["TabBar.tsx"]

    GP["generate-posts.ts"]
    GPO["generate-pile-on.ts"]
    GB["generate-broadcast.ts"]
    GQ["generate-questions.ts"]
    BP["build-prompt.ts"]

    Chars["characters.ts"]
    UP["user-profile.ts"]
    Types["types.ts"]
    Hooks["usePersistedState.ts"]

    App --> Feed
    App --> QB
    App --> MP
    App --> Settings
    App --> TabBar
    App --> GP
    App --> GPO
    App --> GB
    App --> Hooks
    App --> Chars
    App --> UP
    App --> Types

    Feed --> PostCard
    Feed --> Types
    PostCard --> Types
    QB --> GQ
    QB --> UP
    QB --> Types
    MP --> PE
    MP --> DE
    MP --> Types
    PE --> Types
    DE --> Types

    GP --> BP
    GP --> Chars
    GP --> Types
    GPO --> BP
    GPO --> Chars
    GPO --> Types
    GB --> BP
    GB --> Chars
    GB --> Types
    GQ --> BP
    GQ --> Chars
    GQ --> Types

    BP --> Types
```

### Module Dependencies Summary

| Module | Depends On |
|--------|-----------|
| App.tsx | Feed, QuestionBox, MyPage, Settings, TabBar, generate-posts, generate-pile-on, generate-broadcast, usePersistedState, characters, user-profile, types |
| Feed.tsx | PostCard, types |
| PostCard.tsx | types |
| QuestionBox.tsx | generate-questions, user-profile, types |
| MyPage.tsx | ProfileEditor, DiaryEditor, types |
| ProfileEditor.tsx | types |
| DiaryEditor.tsx | types |
| Settings.tsx | (none - props only) |
| TabBar.tsx | types |
| generate-posts.ts | build-prompt, characters, types |
| generate-pile-on.ts | build-prompt, characters, types |
| generate-broadcast.ts | build-prompt, characters, types |
| generate-questions.ts | build-prompt, characters, types |
| build-prompt.ts | types |
| characters.ts | (none - self-contained) |
| user-profile.ts | types |
| usePersistedState.ts | (none - React only) |
| types.ts | (none - type definitions) |

## External Dependencies

### Production Dependencies
| Dependency | Version | Purpose | License |
|-----------|---------|---------|---------|
| react | ^19.2.5 | UIライブラリ | MIT |
| react-dom | ^19.2.5 | DOMレンダリング | MIT |

### Development Dependencies
| Dependency | Version | Purpose | License |
|-----------|---------|---------|---------|
| @eslint/js | ^10.0.1 | ESLint JS設定 | MIT |
| @tailwindcss/vite | ^4.2.4 | Tailwind Viteプラグイン | MIT |
| @types/node | ^24.12.2 | Node.js型定義 | MIT |
| @types/react | ^19.2.14 | React型定義 | MIT |
| @types/react-dom | ^19.2.3 | ReactDOM型定義 | MIT |
| @vitejs/plugin-react | ^6.0.1 | Vite React プラグイン | MIT |
| eslint | ^10.2.1 | リンター | MIT |
| eslint-plugin-react-hooks | ^7.1.1 | Hooks ルール | MIT |
| eslint-plugin-react-refresh | ^0.5.2 | Fast Refresh チェック | MIT |
| globals | ^17.5.0 | グローバル変数定義 | MIT |
| tailwindcss | ^4.2.4 | CSSフレームワーク | MIT |
| typescript | ~6.0.2 | 型チェック | Apache-2.0 |
| typescript-eslint | ^8.58.2 | TS ESLint統合 | MIT |
| vite | ^8.0.10 | ビルドツール | MIT |
