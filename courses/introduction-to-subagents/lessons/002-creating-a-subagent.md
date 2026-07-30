<!-- generated-from: https://anthropic.skilljar.com/introduction-to-subagents/450699 -->
# サブエージェントの作成（Creating a subagent）

> 原題: `Creating a subagent`
> 講座: [Subagents入門（Introduction to subagents）](../README.md)
> 章: 章情報なし
> 出典: [Anthropic Academy](https://anthropic.skilljar.com/introduction-to-subagents/450699)
> ローカル出典: `sources/catalog-2026-07-30.json`（Git管理対象外の作業用ファイル）
> 取得日: 2026-07-30

## 概要

Claude Codeで独自のsubagentを作成する方法を学びます。`/agents`からscope、tools、model、colorを設定し、MarkdownとYAML frontmatterでsubagentの役割や起動条件を定義します。

## 重要ポイント

*   サブエージェントは特定のタスクに特化させることができます。
*   サブエージェントの作成は、`/agents`コマンドから開始できます。
*   サブエージェントの作成時には、アクセスできるツールや使用するモデルなどをカスタマイズできます。
*   サブエージェントの指示（System Prompt）を具体的に記述することが、その有用性を高めます。

## 詳しい解説

サブエージェントの作成は、`/agents`スラッシュコマンドを使用して開始します。これにより、サブエージェントを管理するためのメインインターフェースが開きます。次に「Create new agent」を選択します。

サブエージェントのスコープとして、「Project-level」（現在のプロジェクトでのみ利用可能）または「User-level」（ローカルマシン上の全プロジェクトで共有）を選択します。作成方法としては、手動で設定することも可能ですが、Claudeに生成させることを推奨します。希望するタスクを記述するだけで、Claudeが名前、説明、システムプロンプトを生成します。

作成時に、サブエージェントがアクセスできるツール（Read-only tools、Edit tools、Execution toolsなど）を選択してカスタマイズできます。また、サブエージェントを駆動するClaudeモデル（Haiku、Sonnet、Opus、Inherit）とUIの色を選択することもできます。

作成が完了すると、サブエージェントの設定ファイルがプロジェクト内に保存されます（通常は`.claude/agents/your-agent-name.md`）。このファイルには、名前、説明、使用するツール、モデル、色などの情報が含まれます。ファイル内のYAMLフロントマターの下の部分がシステムプロンプトとなり、サブエージェントへの具体的な指示が記述されます。

## コード例

```yaml
name: code-quality-reviewer
description: Use this agent when you need to review recently written or modified code for quality, security, and best practice compliance.
tools: Bash, Glob, Grep, Read, WebFetch, WebSearch
model: sonnet
color: purple
```

## 確認問題

Q1. サブエージェントをClaudeに自動的に委任させるために、descriptionフィールドに含めるべきキーワードは何ですか？
<details><summary>解答</summary>proactively</details>

Q2. サブエージェントの有用性を高めるために、システムプロンプトにおいて最も重要視すべき点は何ですか？
<details><summary>解答</summary>サブエージェントが何を調べ、どのように出力を構成すべきかを具体的に記述することです。</details>

## 利用可能な素材

IFRAME: 1件、IMG: 4件

- [IFRAME](https://anthropic.skilljar.com/)

## 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。
