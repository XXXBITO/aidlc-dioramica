# Application Design Plan

## 設計方針の質問

以下の質問に回答してください。[Answer]: タグの後にアルファベットを記入してください。

---

## Question 1
バックエンドのアーキテクチャスタイルは？

A) モノリス（単一のAPIサーバー）
B) マイクロサービス（機能ごとに独立したサービス）
C) サーバーレス（Lambda + API Gateway）
D) モジュラーモノリス（単一デプロイだが内部はモジュール分離）
E) Other (please describe after [Answer]: tag below)

[Answer]: A

## Question 2
バックエンドの言語/フレームワークは？

A) TypeScript + Node.js（Express or Fastify）
B) TypeScript + Node.js（NestJS）
C) Python（FastAPI）
D) Go
E) Other (please describe after [Answer]: tag below)

[Answer]: B

## Question 3
フロントエンドのフレームワークは？（デモではReact + Viteでした）

A) React + Vite（デモと同じ構成を継続）
B) Next.js（SSR/SSG対応）
C) React + Vite + React Router（SPA）
D) Other (please describe after [Answer]: tag below)

[Answer]: B

## Question 4
データベースは何を使いますか？

A) Amazon DynamoDB（NoSQL）
B) Amazon RDS PostgreSQL（リレーショナル）
C) Amazon Aurora PostgreSQL（リレーショナル、高可用性）
D) Amazon Aurora Serverless（リレーショナル、オートスケール）
E) Other (please describe after [Answer]: tag below)

[Answer]: B

## Question 5
認証サービスは何を使いますか？

A) Amazon Cognito
B) Auth0
C) Firebase Authentication
D) 自前実装（JWT）
E) Other (please describe after [Answer]: tag below)

[Answer]: A

## Question 6
画像ストレージは？

A) Amazon S3
B) Cloudflare R2
C) Other (please describe after [Answer]: tag below)

[Answer]: A

## Question 7
課金・決済サービスは？

A) Stripe
B) AWS Marketplace
C) RevenueCat
D) まだ決めていない（設計時に提案してほしい）
E) Other (please describe after [Answer]: tag below)

[Answer]: A

## Question 8
フロントエンドとバックエンドの通信方式は？

A) REST API のみ
B) GraphQL のみ
C) REST API + WebSocket（リアルタイム通知用）
D) REST API + Server-Sent Events（ストリーミング生成用）
E) Other (please describe after [Answer]: Dtag below)

[Answer]: D

## Question 9
フロントエンドのホスティングは？

A) Amazon CloudFront + S3（静的ホスティング）
B) AWSAmplify Hosting
C) Vercel
D) Other (please describe after [Answer]: tag below)

[Answer]: B

---

## Design Generation Steps（回答後に実行）

- [x] Step 1: コンポーネント定義（components.md）
- [x] Step 2: コンポーネントメソッド定義（component-methods.md）
- [x] Step 3: サービス層定義（services.md）
- [x] Step 4: コンポーネント依存関係（component-dependency.md）
- [x] Step 5: 統合設計書（application-design.md）
