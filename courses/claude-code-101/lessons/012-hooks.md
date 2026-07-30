<!-- generated-from: https://anthropic.skilljar.com/claude-code-101/469798 -->
# フック（Hooks）

> 原題: `Hooks`
> 講座: [Claude Code入門（Claude Code 101）](../README.md)
> 章: Claude Codeのカスタマイズ（Customizing Claude Code）
> 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-code-101/469798)
> ローカル出典: `sources/catalog-2026-07-30.json`（Git管理対象外の作業用ファイル）
> 取得日: 2026-07-30

## 概要  
hooksは、Claude Codeのライフサイクルにおける特定のポイントでコマンドを実行する仕組みです。hooksは常に実行されるため、他の機能とは異なる特徴を持っています。ファイル編集後の自動フォーマットや、特定の操作をブロックするなど、さまざまな用途に利用できます。

## 重要ポイント  
- hooksは常に実行されるため、信頼性が高い  
- PostToolUseはファイル編集後のフォーマットやログに適しています  
- PreToolUseは危険な操作をブロックするのに有効  
- hooksはsettings.jsonで設定でき、チーム共有も可能です  
- hooksはプロジェクトレベルで設定され、リポジトリにコミットできます  

## 詳しい解説  
hooksは、Claude Codeのライフサイクルにおける特定のタイミングで実行されるコマンドを定義する仕組みです。hooksは常に実行されるため、信頼性が高く、自動フォーマットや操作の制限などに適しています。  

hooksは、`settings.json`で設定できます。イベントを選択し、必要に応じてツールのマッチャーを指定し、実行するコマンドを指定します。  

利用可能なイベントには、`PreToolUse`（ツール呼び出し前）、`PostToolUse`（ツール呼び出し後）、`UserPromptSubmit`（プロンプト送信前）、`Stop`（応答終了時）、`Notification`（通知送信時）があります。  

`PreToolUse`は、ツール呼び出し前に動作を制御できます。コマンドの実行結果によって、操作を許可したり、ブロックしたりできます。  

hooksはチーム共有にも適しており、リポジトリにコミットすることで、チーム全体で同じ設定を適用できます。  

## コード例  
このレッスンにコード例はありません。  

## 確認問題  
ファイル編集後に自動フォーマットを実行するには、どのhooksを設定しますか？  
<details><summary>解答</summary>PostToolUse</details>  

`PreToolUse`で操作をブロックする場合、エラーコードは何を返しますか？  
<details><summary>解答</summary>2</details>

## 利用可能な素材

IFRAME: 1件、IMG: 2件

- [IFRAME](https://anthropic.skilljar.com/)

## 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。
