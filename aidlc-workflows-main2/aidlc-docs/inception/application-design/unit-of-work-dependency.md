# Dioramica — Unit of Work 依存関係

## 依存関係マトリクス

| Unit | 依存先 | 依存の種類 |
|------|--------|-----------|
| Unit 1 (基盤 + 認証) | なし | — |
| Unit 2 (コア体験) | Unit 1 | 認証基盤、DB接続、ユーザーデータ |
| Unit 3 (インタラクション + メディア) | Unit 1, Unit 2 | 認証、GenerationEngine、キャラクターデータ |
| Unit 4 (課金 + 制限管理) | Unit 1, Unit 2, Unit 3 | 認証、制限対象機能の存在 |

## 依存関係図

```mermaid
flowchart TD
    U1["Unit 1<br/>基盤 + 認証"]
    U2["Unit 2<br/>コア体験"]
    U3["Unit 3<br/>インタラクション + メディア"]
    U4["Unit 4<br/>課金 + 制限管理"]

    U1 --> U2
    U2 --> U3
    U2 --> U4
    U3 --> U4

    style U1 fill:#4CAF50,stroke:#1B5E20,stroke-width:3px,color:#fff
    style U2 fill:#FFA726,stroke:#E65100,stroke-width:3px,color:#000
    style U3 fill:#42A5F5,stroke:#1565C0,stroke-width:3px,color:#fff
    style U4 fill:#AB47BC,stroke:#6A1B9A,stroke-width:3px,color:#fff
```

## 実装順序

```
Unit 1 (基盤 + 認証)
    |
    v
Unit 2 (コア体験)
    |
    +--------+
    |        |
    v        v
Unit 3    Unit 4 (※Unit 3完了後に開始推奨)
(メディア)  (課金)
```

**Note**: Unit 3 と Unit 4 は Unit 2 完了後に並行開発可能だが、Unit 4 は制限対象機能（画像生成等）が Unit 3 に含まれるため、Unit 3 完了後に開始するのが推奨。

## 共有リソース

| リソース | 提供元 | 利用先 |
|----------|--------|--------|
| AuthGuard | Unit 1 | Unit 2, 3, 4 |
| DB接続 (TypeORM) | Unit 1 | Unit 2, 3, 4 |
| UserService | Unit 1 | Unit 2, 3, 4 |
| GenerationEngine | Unit 2 | Unit 3 (質問生成) |
| CharacterService | Unit 2 | Unit 3 (質問のキャラ選出) |
| BillingGuard | Unit 4 | Unit 2, 3 (後から適用) |

## インテグレーションポイント

| ポイント | Unit間 | 内容 |
|----------|--------|------|
| ユーザー認証 | 1 → 2, 3, 4 | JWT検証、userId取得 |
| コンテキスト構築 | 1, 3 → 2 | プロフィール、日記、カレンダー、画像をフィード生成に提供 |
| キャラクター参照 | 2 → 3 | 質問生成時のキャラ選出 |
| 機能ゲーティング | 4 → 2, 3 | 有料機能の制限適用（後から追加） |
