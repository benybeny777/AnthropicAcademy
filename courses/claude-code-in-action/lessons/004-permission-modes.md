<!-- generated-from: https://anthropic.skilljar.com/claude-code-in-action/486932 -->
# 権限モード（Permission Modes）

> 原題: `Permission Modes`
> 講座: [Claude Code実践（Claude Code in Action）](../README.md)
> 章: Claudeの設定（Configure Claude）
> 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-code-in-action/486932)
> ローカル出典: `sources/catalog-2026-07-30.json`（Git管理対象外の作業用ファイル）
> 取得日: 2026-07-30

## 概要
ClaudeのPermission Modesは、Claudeがユーザーからの承認を待たずに実行できる操作を事前に決定するための機能です。これにより、プロンプトごとに承認を求める代わりに、タスクに合ったモードを選択し、ユーザーが快適に感じるレベルでClaudeに作業を行わせることができます。

## 重要ポイント
*   Permission modesは、Claudeの実行権限を事前に設定し、承認プロセスを省略できるようにします。
*   `shift-tab`キーで `manual`、`accept edits`、`plan`、`auto` のモードを切り替えることができます。
*   `auto`モードでは、各アクションの実行前に別の分類モデル（classifier model）が意図を審査します。
*   `auto`モードと`stop hook`を組み合わせることで、意図の確認（`auto`）と実行後の正しさの確認（`stop hook`）を両立させることができます。
*   `don't ask`モードは、承認者がいない環境（CIパイプラインなど）で、事前に承認されたツールのみを許可するために使用されます。

## 詳しい解説
Claudeには6つのパーミッションモードがあり、それぞれが実行の自由度とユーザーの承認が必要な範囲を区別します。日常的な作業には `manual`、`accept edits`、`plan`、`auto` が含まれており、これらは `shift-tab` キーで切り替えることができます。

`auto`モードは、ユーザーの介入なしにClaudeが自律的に動作するモードです。このモードでは、各アクションが実行される前に、別の分類モデルがその意図を審査し、意図が要求された範囲を超えていないかを確認します。この分類モデルは意図を監視しますが、コードが実際に機能するかどうか（正しさ）までは確認しません。そのため、`auto`モードを使用する際は、テストを実行する`stop hook`と組み合わせることで、意図の確認と実行後の正しさの確認を両立させることができます。

`don't ask`モードは、人間が承認する人がいない環境（例：CIパイプラインやスケジュールされたジョブ）で、事前に承認されたツールのみを許可するために設計されています。このモードでは、承認されていない操作はプロンプトなしで自動的に拒否されます。

## コード例
このレッスンにコード例はありません。

## 確認問題
Q1. Claudeがユーザーの承認なしに自律的に作業を行うためのモードは何ですか？
<details><summary>解答</summary>auto</details>

Q2. `auto`モードと`stop hook`を組み合わせる目的は何ですか？
<details><summary>解答</summary>`auto`モードが各アクションの意図を事前に監視し、`stop hook`がClaudeが実行を終えた後にコードが実際に動作するか（正しさ）を確認するためです。</details>

## 利用可能な素材

IFRAME: 1件

- [IFRAME](https://anthropic.skilljar.com/)

## 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。
