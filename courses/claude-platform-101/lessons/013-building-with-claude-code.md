<!-- generated-from: https://anthropic.skilljar.com/claude-platform-101/486266 -->
# Claude Codeで構築する（Building with Claude Code）

> 原題: `Building with Claude Code`
> 講座: [Claude Platform入門（Claude Platform 101）](../README.md)
> 章: Claude Codeによる構築（Building with Claude Code）
> 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-platform-101/486266)
> ローカル出典: `sources/catalog-2026-07-30.json`（Git管理対象外の作業用ファイル）
> 取得日: 2026-07-30

## 概要  
このレッスンでは、Claude Codeを使用して、TypeScriptで構築されたAPI統合を自動生成する方法を学びます。手動でコードを書く代わりに、Claude Codeがコードを生成し、実行し、エラーを修正します。

## 重要ポイント  
- Claude Codeは、TypeScript SDKを使用している場合、Claude APIスキルを自動的に読み込みます。  
- プロンプトには、変更するファイル名、使用するパターン、最終的な状態を明示してください。  
- 生成されたコードは、型定義に基づいてツールを実行し、結果を返します。  
- エラーが発生した場合、Claude Codeはエラーメッセージを読み取り、コードを修正します。  
- ツールを定義し、ランナーアクセスし、結果を返すというパターンが基本です。

## 詳しい解説  
このレッスンでは、TypeScriptで構築されたプロジェクトをベースに、Claude Codeを使用してAPI統合を自動生成します。プロジェクトは、指定された都市の天気情報を取得する`getWeather`関数と、ツールランナーとClaude TypeScript SDKを使用する`run`関数を含むシンプルなファイルです。  

Claude Codeは、手動でツール呼び出しやエージェントループを実装する必要がなく、自動的にこれらの処理を行います。また、`/claude-api`コマンドで直接呼び出せたり、TypeScript SDKを使用している場合に自動的に呼び出されます。  

プロンプトには、変更するファイル名、使用するパターン、最終的な状態を明示することで、Claude Codeがコードを生成し、実行し、エラーを修正します。生成されたコードは、型定義に基づいてツールを実行し、結果を返す形になります。

## コード例  
このレッスンにコード例はありません。

## 確認問題  
1. Claude Codeはどのような状況でClaude APIスキルを自動的に読み込みますか？  
<details><summary>解答</summary>  
Claude Codeは、TypeScript SDKを使用している場合に自動的にClaude APIスキルを読み込みます。  
</details>  

2. プロンプトにはどのような要素を含めるべきですか？  
<details><summary>解答</summary>  
プロンプトには、変更するファイル名、使用するパターン、最終的な状態を含めるべきです。  
</details>

## 利用可能な素材

IFRAME: 1件、IMG: 3件

- [IFRAME](https://anthropic.skilljar.com/)

## 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。
