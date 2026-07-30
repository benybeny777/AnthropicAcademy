<!-- generated-from: https://anthropic.skilljar.com/claude-platform-101/486251 -->
# 最初のAPI呼び出し（Your first API call）

> 原題: `Your first API call`
> 講座: [Claude Platform入門（Claude Platform 101）](../README.md)
> 章: Claude Platformとは？（What is the Claude Platform?）
> 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-platform-101/486251)
> ローカル出典: `sources/catalog-2026-07-30.json`（Git管理対象外の作業用ファイル）
> 取得日: 2026-07-30

## 概要  
このレッスンでは、Claude Platform に初めて API コールを送る方法を学びます。API キーの取得と設定、SDK のインストール、API 呼び出しの基本構造について説明します。また、実際のコードレビューの例を通じて、API 呼び出しの使い方を理解します。

## 重要ポイント  
- API 呼び出しは `messages.create` 関数を通じて行われる  
- モデル、トークン制限、メッセージの3つの要素を指定する  
- API キーは `.env.local` ファイルに保存し、バージョン管理から外す  
- レスポンスはブロックの配列形式で返されるため、タイプごとに処理する必要がある  
- システムプロンプトで Claude の振る舞いを調整できる  

## 詳しい解説  
Claude Platform への API 呼び出しは、`messages.create` 関数を通じて行われます。この関数には、使用するモデル、最大トークン数、およびメッセージのリストを指定します。メッセージはユーザーまたはアシスタントの役割を持つオブジェクトで構成され、会話の形式に近づけます。  

API キーは `.env.local` ファイルに保存し、ソースコードにハードコードしないようにします。これはセキュリティ上の理由から、GitHub などのバージョン管理システムに漏らさないためです。  

SDK をインストールするには、`npm install @anthropic-ai/sdk` を実行します。これにより、Claude との通信に必要なライブラリがインストールされます。  

API 呼び出しの例として、バグのあるコードをレビューするケースを紹介します。この例では、`system` パラメータで Claude の振る舞いを設定し、返されたレスポンスをブロックごとに処理します。  

実際の製品では、この API 呼び出しは、会議記録の要約など、さまざまな機能の背後で使用されます。同じ `messages.create` 関数をルートハンドラ内で呼び出すことで、アプリケーション全体に統合できます。

## コード例  
このレッスンにコード例はありません。

## 確認問題  
質問1: API キーを保存する際の推奨方法は？  
<details><summary>解答</summary>  
API キーは `.env.local` ファイルに保存し、バージョン管理から外すのが推奨されます。  
</details>  

質問2: レスポンスの内容はどのような形式で返されますか？  
<details><summary>解答</summary>  
レスポンスの内容はブロックの配列形式で返され、各ブロックのタイプを確認しながら処理する必要があります。  
</details>

## 利用可能な素材

IFRAME: 1件、IMG: 3件

- [IFRAME](https://anthropic.skilljar.com/)

## 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。
