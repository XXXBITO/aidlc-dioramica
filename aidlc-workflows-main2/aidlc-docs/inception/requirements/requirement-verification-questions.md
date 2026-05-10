# Requirements Verification Questions

デモアプリの体験を踏まえ、本番版Dioramicaの要件を明確にするための質問です。
各質問の [Answer]: タグの後にアルファベットを記入してください。

---

## Question 1
本番アプリのプラットフォームは何ですか？

A) Webアプリ（ブラウザのみ）
B) モバイルアプリ（iOS / Android）
C) Web + モバイル両対応
D) Other (please describe after [Answer]: tag below)

[Answer]: 

## Question 2
バックエンドサーバーを設けますか？（デモではブラウザから直接Claude APIを呼んでいました）

A) はい — バックエンドを設け、APIキーはサーバー側で管理する
B) いいえ — デモと同様にクライアントサイドのみ（ユーザーが自分のAPIキーを入力）
C) Other (please describe after [Answer]: tag below)

[Answer]: 

## Question 3
ユーザー認証・アカウント機能は必要ですか？

A) はい — ログイン機能あり（メール/パスワード or OAuth）
B) いいえ — 認証なし。ローカルデータのみ
C) 将来的には必要だが、初期リリースでは不要
D) Other (please describe after [Answer]: tag below)

[Answer]: 

## Question 4
データの永続化方法はどうしますか？（デモではlocalStorageのみ）

A) クラウドDB（ユーザーデータをサーバーに保存、デバイス間同期可能）
B) localStorage のみ（デモと同様）
C) ローカルファースト + オプションでクラウド同期
D) Other (please describe after [Answer]: tag below)

[Answer]: 

## Question 5
使用するLLM APIは何ですか？

A) Anthropic Claude のみ（デモと同様）
B) OpenAI GPT のみ
C) 複数LLMに対応（ユーザーが選択可能）
D) Amazon Bedrock 経由で複数モデル対応
E) Other (please describe after [Answer]: tag below)

[Answer]: 

## Question 6
「画像も読み込めるようにする」とのことですが、具体的にはどのような機能ですか？

A) ユーザーが写真をアップロードし、キャラクターがその写真について言及する（マルチモーダル入力）
B) キャラクターの投稿に画像生成AIで作った画像を添付する
C) 両方（ユーザー画像入力 + キャラ投稿に画像生成）
D) Other (please describe after [Answer]: tag below)

[Answer]: 

## Question 7
キャラクターの追加・カスタマイズについて、どの程度ユーザーに開放しますか？

A) 運営側が用意したキャラクターのみ（ユーザーは選択・追加不可）
B) ユーザーが自分でキャラクターを作成・編集できる
C) プリセットキャラ + ユーザーカスタムキャラの両方
D) Other (please describe after [Answer]: tag below)

[Answer]: 

## Question 8
初期リリース時のキャラクター数の目標は？

A) デモと同程度（10〜15体）
B) 20〜30体
C) 50体以上
D) 数は未定だが、容易に追加できる仕組みが重要
E) Other (please describe after [Answer]: tag below)

[Answer]: 

## Question 9
収益化モデルはありますか？

A) 無料アプリ（広告なし）
B) フリーミアム（基本無料 + 有料プラン）
C) 有料アプリ（買い切り or サブスクリプション）
D) 現時点では未定
E) Other (please describe after [Answer]: tag below)

[Answer]: 

## Question 10
デモにある「不協和音」機能（20投稿ごとに苦言）について、本番ではどうしますか？

A) そのまま維持・拡充する
B) コンセプトは維持するが、トリガー条件やバリエーションを改善する
C) 削除する（ポジティブな体験のみにする）
D) Other (please describe after [Answer]: tag below)

[Answer]: 

## Question 11
デモにある「袋叩き」機能（バッドボタン → 他キャラが擁護）について、本番ではどうしますか？

A) そのまま維持・拡充する
B) コンセプトは維持するが、名称やUXを改善する
C) 削除する
D) Other (please describe after [Answer]: tag below)

[Answer]: 

## Question 12
プロンプトのリアリティ向上について、特に重視する方向性は？

A) キャラクター同士の関係性（キャラ間の会話・言及）
B) ユーザー情報の深い読み取り（行間を読む、パターン認識）
C) 時間経過による変化（キャラの成長、関係性の深化）
D) 上記すべて
E) Other (please describe after [Answer]: tag below)

[Answer]: 

## Question 13
カレンダー機能について、本番ではどうしますか？（デモではハードコードされていました）

A) ユーザーが手動でカレンダーイベントを入力できるようにする
B) 外部カレンダー（Google Calendar等）と連携する
C) カレンダー機能は削除し、日記のみにする
D) Other (please describe after [Answer]: tag below)

[Answer]: 

## Question 14
対応言語は？

A) 日本語のみ
B) 日本語 + 英語
C) 多言語対応（i18n）
D) Other (please describe after [Answer]: tag below)

[Answer]: 

## Question 15: Security Extensions
セキュリティ拡張ルールをこのプロジェクトに適用しますか？

A) Yes — すべてのセキュリティルールをブロッキング制約として適用する（本番グレードのアプリケーション向け推奨）
B) No — セキュリティルールをスキップする（PoC、プロトタイプ、実験的プロジェクト向け）
C) Other (please describe after [Answer]: tag below)

[Answer]: 

## Question 16: Property-Based Testing Extension
プロパティベーステスト（PBT）ルールをこのプロジェクトに適用しますか？

A) Yes — すべてのPBTルールをブロッキング制約として適用する（ビジネスロジック、データ変換、シリアライゼーション、ステートフルコンポーネントを持つプロジェクト向け推奨）
B) Partial — 純粋関数とシリアライゼーションのラウンドトリップにのみPBTルールを適用する
C) No — PBTルールをスキップする（シンプルなCRUDアプリ、UIのみのプロジェクト向け）
D) Other (please describe after [Answer]: tag below)

[Answer]: 
