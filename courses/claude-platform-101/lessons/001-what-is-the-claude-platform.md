<!-- generated-from: https://anthropic.skilljar.com/claude-platform-101/486250 -->
# Claude Platformとは何か？（What is the Claude Platform?）

> 原題: `What is the Claude Platform?`
> 講座: [Claude Platform入門（Claude Platform 101）](../README.md)
> 章: Claude Platformとは？（What is the Claude Platform?）
> 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-platform-101/486250)
> ローカル出典: `sources/catalog-2026-07-30.json`（Git管理対象外の作業用ファイル）
> 取得日: 2026-07-30

## 概要  
 Claude Platformは、Anthropicが提供する Claudeモデルをプログラミングで利用するためのインフラストラクチャです。ブラウザでのチャットではなく、コードから構造化されたリクエストを送信し、構造化されたレスポンスを受け取ることで、モデルの使用方法を細かく制御できます。

## 重要ポイント  
- Claude Platformは、REST API、SDK、CLI、コンソールを含む一連のツールで構成されています。  
- プラットフォームは3つのレイヤーに分類されます：**Primitives（基本的なAPIやツール）**、**Infrastructure（スケーラビリティを支えるインフラ）**、**Controls（運用管理のためのツール）**。  
- プラットフォームは、単なるモデルの呼び出しではなく、モデル、ツール、インフラを統合したAPIレベルのアクセスを提供します。  
- プラットフォームは、既存の製品にClaudeを統合するための手段であり、マネージドエージェントを含む運用サポートも提供します。

## 詳しい解説  
 Claude Platformは、Anthropicが提供する Claudeモデルをプログラミングで利用するためのインフラストラクチャです。ブラウザでのチャットではなく、コードから構造化されたリクエストを送信し、構造化されたレスポンスを受け取ることで、モデルの使用方法を細かく制御できます。  

このプラットフォームは、以下の要素で構成されています：  
- REST API：任意の言語から呼び出せるAPI  
- SDK：複数のプログラミング言語向けの開発キット  
- CLI：コマンドラインインターフェース  
- コンソール：APIキーの管理、使用状況のモニタリング、マネージドエージェントのデプロイ、プロンプトのテストが可能  

プラットフォームは、3つのレイヤーに分類されます：  
1. **Primitives（基本的なAPIやツール）**：メッセージAPI、ツールの使用、ファイル処理、ウェブ検索、コード実行、MCPサーバー、スキルなど。これらはコードから直接呼び出される基本的な機能です。  
2. **Infrastructure（スケーラビリティを支えるインフラ）**：マネージドエージェント、リトライ、キュー、可観測性など。プロトタイプを超えて大規模なエージェントシステムを構築するための基盤です。  
3. **Controls（運用管理のためのツール）**：ダッシュボードや評価ツールなど。運用開始後の管理に必要なツールです。  

この3つのレイヤーは、Claude Platformの構造を理解する上で役立ちます。また、**「Primitivesで構築、Infrastructureでスケーラブルに、Controlsで運用」**という簡潔な表現も覚えておくと便利です。  

実際の例として、ヘルプデスクの返信を自動生成する機能の実装が挙げられます。この場合、**Messages API**を用いて、チケット内容をもとに返信を生成します。このプロセスでは、クライアントを定義し、チケット内容を取得し、`messages.create`を呼び出すことで、生成された返信をUIに表示します。

## コード例  
このレッスンにコード例はありません。

## 確認問題  
質問1: Claude Platformは、ブラウザでのチャットではなく、何からリクエストを送信しますか？  
<details><summary>解答</summary>コードから</details>  

質問2: Claude Platformの3つのレイヤーは、Primitives、Infrastructure、Controlsと呼ばれていますが、それぞれの役割を1行で説明してください。  
<details><summary>解答</summary>Primitivesは基本的な

## 利用可能な素材

IFRAME: 1件、IMG: 3件

- [IFRAME](https://anthropic.skilljar.com/)

## 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。
