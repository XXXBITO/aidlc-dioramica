# Unit of Work Plan

## 方針の質問

モノリス構成のため、Unit of Work = 論理的な開発単位（実装の順序・グルーピング）です。
以下の質問に回答してください。

---

## Question 1
開発の優先順位付けの方針は？

A) コア体験優先 — フィード生成・キャラクター周りを最初に作り、課金や連携は後回し
B) インフラ優先 — 認証・DB・基盤を先に作り、その上に機能を積む
C) ユーザージャーニー順 — 登録→プロフィール→フィード→質問箱→課金の順
D) Other (please describe after [Answer]: tag below)

[Answer]: A

## Question 2
1つのUnit of Workの規模感は？

A) 小さめ（1モジュール = 1 Unit）— 11 Units
B) 中程度（関連モジュールをまとめて3〜5 Units）
C) 大きめ（フロント+バック+インフラをまとめて2〜3 Units）
D) Other (please describe after [Answer]: tag below)

[Answer]: B

## Question 3
フロントエンドとバックエンドは同じUnitにまとめますか？

A) はい — 機能単位でフロント+バックをセットにする（フルスタック開発向き）
B) いいえ — フロントとバックは別Unitにする（専門チーム分業向き）
C) Other (please describe after [Answer]: tag below)

[Answer]: A

---

## Generation Steps（回答後に実行）

- [x] Step 1: Unit of Work 定義（unit-of-work.md）
- [x] Step 2: Unit 間依存関係（unit-of-work-dependency.md）
- [x] Step 3: ストーリーマッピング（unit-of-work-story-map.md）
- [x] Step 4: 検証・完成
