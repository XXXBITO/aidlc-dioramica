# Story Generation Plan

## ストーリー作成方針の質問

以下の質問に回答してください。[Answer]: タグの後にアルファベットを記入してください。

---

## Question 1
ユーザーストーリーの分解アプローチはどれが良いですか？

A) User Journey-Based — ユーザーの行動フロー（初回登録→プロフィール設定→フィード閲覧→...）に沿って整理
B) Feature-Based — 機能単位（認証、フィード、質問箱、課金...）で整理
C) Persona-Based — ペルソナ別（無料ユーザー、有料ユーザー）で整理
D) Epic-Based — 大きなエピックの下にサブストーリーを階層的に整理
E) Other (please describe after [Answer]: tag below)

[Answer]: B

## Question 2
ペルソナについて、無料ユーザーと有料ユーザー以外に区別すべきユーザータイプはありますか？

A) 無料/有料の2種類で十分
B) 新規ユーザー（オンボーディング中）も別ペルソナとして定義したい
C) ヘビーユーザー（毎日使う）とライトユーザー（週1程度）も区別したい
D) Other (please describe after [Answer]: tag below)

[Answer]: A

## Question 3
フリーミアムの境界線について、無料プランで使える機能の範囲は？

A) フィード生成（回数制限あり）+ プリセットキャラのみ + 質問箱 + 日記
B) 全機能使えるが、1日のリフレッシュ回数やキャラ数に上限がある
C) まだ決めていない。ストーリー作成時に提案してほしい
D) Other (please describe after [Answer]: tag below)

[Answer]: A

## Question 4
ストーリーの粒度（サイズ感）はどの程度が良いですか？

A) 大きめ（1ストーリー = 数日〜1週間の実装規模）
B) 中程度（1ストーリー = 1〜2日の実装規模）
C) 小さめ（1ストーリー = 数時間〜1日の実装規模）
D) Other (please describe after [Answer]: tag below)

[Answer]: B

## Question 5
受け入れ基準のフォーマットはどれが良いですか？

A) Given-When-Then 形式（BDD風）
B) チェックリスト形式（箇条書き）
C) 両方を使い分け（複雑なものはGWT、シンプルなものはチェックリスト）
D) Other (please describe after [Answer]: tag below)

[Answer]: B

---

## Story Generation Steps（回答後に実行）

- [x] Step 1: ペルソナ定義（personas.md）を作成
- [x] Step 2: エピック一覧を整理
- [x] Step 3: 各エピックのユーザーストーリーを作成（stories.md）
- [x] Step 4: 受け入れ基準を各ストーリーに追加
- [x] Step 5: ペルソナとストーリーのマッピング
- [x] Step 6: レビュー・完成
