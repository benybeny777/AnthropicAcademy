<!-- generated-from: https://anthropic.skilljar.com/introduction-to-agent-skills/434528 -->
# 他の Claude Code 機能との比較（Skills vs. other Claude Code features）

> 原題: `Skills vs. other Claude Code features`
> 講座: [Agent Skills入門（Introduction to agent skills）](../README.md)
> 章: 章情報なし
> 出典: [Anthropic Academy](https://anthropic.skilljar.com/introduction-to-agent-skills/434528)
> ローカル出典: `sources/catalog-2026-07-30.json`（Git管理対象外の作業用ファイル）
> 取得日: 2026-07-30

## 概要
このレッスンでは、Claude Codeが提供する様々なカスタマイズオプション（Skills, CLAUDE.md, subagents, hooks, MCP servers）の使い分けと、それらを効果的に組み合わせる方法について学びます。

### 重要ポイント
*   CLAUDE.mdは常にロードされ、プロジェクト全体の標準や制約を設定するために使用されます。
*   Skillsはオンデマンドでロードされ、特定のタスクに特化した専門知識を提供するために使用されます。
*   Subagentsは独立した実行コンテキストで動作し、タスクの委任や分離された作業に適しています。
*   Hooksはファイル保存などのイベントに基づいて動作し、自動化された操作に使用されます。
*   MCP serversは外部ツールや統合を提供し、他の機能とは異なるカテゴリに属します。

### 詳しい解説
Claude CodeにはSkills、CLAUDE.md、subagents、hooks、MCP serversという複数のカスタマイズオプションがあります。これらはそれぞれ異なる目的を持っており、適切なものを選択することで、不要な複雑さを避けることができます。

CLAUDE.mdは常に会話にロードされ、プロジェクト全体の標準や制約（例：「データベーススキーマは変更しない」といった制約）を設定するのに適しています。一方、Skillsはオンデマンドでロードされ、特定のタスクに特化した専門知識や、会話中に必要となる詳細な手順を提供するために使用されます。

Subagentsは、メインの会話とは分離された実行コンテキストで動作し、タスクを委任して独立して作業させる際に利用されます。Skillsは、現在のタスクに関連する知識をClaudeに追加することで、そのタスクに特化した能力を強化するために使用されます。

Hooksはイベント駆動型であり、ファイル保存時や特定のツール呼び出し前など、特定のイベントが発生したときに実行されます。Skillsはリクエスト駆動型であり、ユーザーからの要求に基づいて活性化します。

### コード例
このレッスンにコード例はありません。

### 確認問題
Q1. プロジェクト全体の標準や制約を設定するために使用されるのはどの機能ですか？
<details><summary>解答</summary>CLAUDE.md</details>

Q2. 独立した実行コンテキストでタスクを委任して実行させるために使用されるのはどの機能ですか？
<details><summary>解答</summary>Subagents</details>

## 利用可能な素材

IFRAME: 1件、IMG: 1件、A: 1件

- [IFRAME](https://anthropic.skilljar.com/)
- [here](https://forms.gle/RvHPBwQt9ZmcDc1P9)

## 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。
