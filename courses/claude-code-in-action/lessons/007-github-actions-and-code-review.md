<!-- generated-from: https://anthropic.skilljar.com/claude-code-in-action/486936 -->
# GitHub Actionsとコードレビュー（GitHub Actions and Code Review）

> 原題: `GitHub Actions and Code Review`
> 講座: [Claude Code実践（Claude Code in Action）](../README.md)
> 章: 繰り返しの作業の自動化（Automate Repeat Work）
> 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-code-in-action/486936)
> ローカル出典: `sources/catalog-2026-07-30.json`（Git管理対象外の作業用ファイル）
> 取得日: 2026-07-30

## 概要
リピート作業を委任するのに最適な場所はプルリクエストです。ここではレビューが行われ、変更が反映され、多くの雑務が発生します。Claudeを活用する方法は2つあり、それぞれ異なる問題解決に役立ちます。一つはオンにする管理サービス、もう一つは自分で設定するGitHub Actionです。本稿では、それぞれの利用シーンを理解し、いつどちらを選択すべきかを解説します。

### 重要ポイント
*   **Code Review（管理パス）**: Claudeがプルリクエストをレビューし、インラインコメントとして所見を投稿する、Anthropicがホストするサービスです。
*   **GitHub Action（自前設定パス）**: レビュー以上のタスク（カスタムCI、スケジュールレポートなど）を実行するために使用します。
*   **実行の制御**: Code Reviewは人間の判断を必要とし、自動修正は行いません。Actionでは`claude_args`で実行を微調整できます。
*   **ワークフローの例**: `@claude`というメンションに応答するワークフローや、スケジュール実行用のワークフローを構築できます。

### 詳しい解説
**Code Review（管理パス）**は、Claude GitHubアプリを通じてプルリクエストをレビューする最も簡単な方法です。これはAnthropicが提供するサービスであり、ユーザー側で構築やホスティングは不要です。管理者が設定を行い、Claudeが変更された行に対して、深刻度をタグ付けした所見と提案された修正をインラインコメントとして投稿します。このプロセスでは、複数の所見が重複排除され、優先順位付けされるため、人間が対応すべき主要な問題に集中できます。ただし、ClaudeはPRを承認したりブロックしたりすることはできず、最終的な判断は人間が行います。

**GitHub Action（自前設定パス）**は、レビュー以上のタスクを実行するために利用されます。カスタムCIの導入、コメントからの変更適用、スケジュールされたレポート作成など、通常ワークフローで記述するような処理を自動化できます。このActionはPRコメント、スケジュールされたジョブ、GitHubイベントなどに基づいてエージェントを実行します。設定には`/install-github-app`コマンドを使用し、`anthropic_api_key`などの入力パラメータを設定します。`claude_args`パラメータを使用することで、`--max-turns`（エージェントループの制限）やツール利用の許可など、実行の詳細を微調整できます。

### コード例
このレッスンにコード例はありません。

### 確認問題
Q1. プルリクエストのレビューを自動化するために、管理パスと自前設定パスの主な違いを説明してください。
<details><summary>解答</summary>管理パスはAnthropicがホストするサービスで、インラインコメントによる所見提示に特化しています。自前設定パス（GitHub Action）は、カスタムCIやスケジュール実行など、より複雑なタスクの自動化に使用されます。
</details>

Q2. GitHub Actionで`claude_args`を使用する目的は何ですか？
<details><summary>

## 利用可能な素材

IFRAME: 1件

- [IFRAME](https://anthropic.skilljar.com/)

## 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。
