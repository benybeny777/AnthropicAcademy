<!-- generated-from: https://anthropic.skilljar.com/introduction-to-agent-skills/434526 -->
# 設定と複数ファイルスキル（Configuration and multi-file skills）

> 原題: `Configuration and multi-file skills`
> 講座: [Agent Skills入門（Introduction to agent skills）](../README.md)
> 章: 章情報なし
> 出典: [Anthropic Academy](https://anthropic.skilljar.com/introduction-to-agent-skills/434526)
> ローカル出典: `sources/catalog-2026-07-30.json`（Git管理対象外の作業用ファイル）
> 取得日: 2026-07-30

## 概要
このレッスンでは、エージェントスキルをより強力にするための高度なテクニックについて学びます。具体的には、スキルに付与するメタデータフィールド、効果的な説明文の書き方、`allowed-tools`によるツールアクセスの制限、そしてプログレッシブディスクロージャーを用いた複数ファイル構造によるスキル管理の方法を習得します。

## 重要ポイント
*   スキルには`name`と`description`が必須であり、`allowed-tools`や`model`はオプションですが強力な追加情報です。
*   良い説明文は「スキルが何をするのか」「Claudeがいつそれを使うべきか」という2つの質問に明確に答える必要があります。
*   `allowed-tools`を使用することで、スキルがアクティブな際にClaudeが使用できるツールを制限でき、セキュリティが重要なワークフローに役立ちます。
*   プログレッシブディスクロージャーとは、`SKILL.md`を500行未満に保ち、必要な参照情報やスクリプトを別ファイルに分け、Claudeが必要な場合にのみ読み込ませる手法です。
*   スクリプトはコンテキストに内容をロードすることなく実行され、出力のみがトークンを消費するため、コンテキスト効率が向上します。

## 詳しい解説
エージェントスキルをより効果的にするためには、単なる名前と説明だけでなく、メタデータフィールドを最大限に活用することが重要です。`name`と`description`は必須であり、特に`description`はClaudeがスキルを適切にトリガーするかどうかを判断するために最も重要です。良い説明文は、「スキルが何をするのか」と「Claudeがいつそのスキルを使用すべきか」という2つの質問に明確に答えるように記述します。

`allowed-tools`フィールドは、スキルがアクティブな際にClaudeが利用できるツールを制限するために使用されます。例えば、読み取り専用のタスクやセキュリティが重視されるワークフローでは、この制限がガードレールとして機能します。また、複雑なスキルを管理するためにプログレッシブディスクロージャーを採用します。これは、`SKILL.md`を簡潔に保ちつつ、詳細な参照情報やスクリプトを別ファイルに配置し、Claudeが必要な場合にのみ読み込ませることで、コンテキストウィンドウの効率を維持します。

## コード例
```yaml
name: codebase-onboarding
description: Helps new developers understand the system works.
allowed-tools: Read, Grep, Glob, Bash
model: sonnet
```

## 確認問題
Q1. スキルの`description`を記述する際に、Claudeがスキルを使用するかどうかを判断するために答えるべき2つの質問は何ですか？
<details><summary>解答</summary>「スキルが何をするのか」と「Claudeがいつそのスキルを使用すべきか」です。</details>

Q2. `allowed-tools`フィールドを省略した場合、Claudeはツールの使用についてどのように判断しますか？
<details><summary>解答</summary>`allowed-

## 利用可能な素材

IFRAME: 1件、IMG: 2件、A: 1件

- [IFRAME](https://anthropic.skilljar.com/)
- [here](https://forms.gle/RvHPBwQt9ZmcDc1P9)

## 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。
