<!-- generated-from: https://anthropic.skilljar.com/introduction-to-agent-skills/434527 -->
# 最初のスキル作成（Creating your first skill）

> 原題: `Creating your first skill`
> 講座: [Agent Skills入門（Introduction to agent skills）](../README.md)
> 章: 章情報なし
> 出典: [Anthropic Academy](https://anthropic.skilljar.com/introduction-to-agent-skills/434527)
> ローカル出典: `sources/catalog-2026-07-30.json`（Git管理対象外の作業用ファイル）
> 取得日: 2026-07-30

## 概要
このレッスンでは、Claude Codeでスキルをゼロから作成する方法、スキルがどのようにロードされ、リクエストにマッチングされるか、およびスキル間の優先順位の階層について学びます。

### 重要ポイント
* スキルは、フロントマター（metadata）と指示を含む`SKILL.md`ファイルを含むディレクトリとして構成されます。
* Claude Codeは、起動時にスキル名と説明のみをロードし、リクエストをこれらの説明とセマンティックマッチングさせてから、確認プロンプトを経て完全なスキル内容をコンテキストにロードします。
* スキル名の競合が発生した場合の優先順位は、Enterprise → Personal → Project → Pluginsの順です。
* スキルを更新するには`SKILL.md`を編集し、削除するにはディレクトリを削除し、変更を反映させるにはClaude Codeを再起動する必要があります。

### 詳しい解説
スキルを作成する際、個人で利用するPR説明のフォーマットをClaudeに教えるスキルを構築します。このスキルはホームディレクトリに配置され、すべてのプロジェクトで利用できます。スキルは、スキル名と説明をフロントマターとして含む`SKILL.md`ファイルと、その下に指示を含む構造で構成されます。

Claude Codeは起動時にスキル名と説明のみを読み込み、それらの説明とリクエストをセマンティックに照合してスキルをマッチングさせます。リクエストが来た際、Claudeはスキルをロードする前に確認プロンプトを表示し、ユーザーがロードに同意した後に完全な`SKILL.md`の内容をコンテキストとして読み込み、その指示に従って動作します。

スキル名の競合が発生した場合の優先順位は、Enterpriseが最も優先され、Personal、Project、Pluginsの順に続きます。これにより、組織レベルの標準（Enterpriseスキル）が個人のカスタマイズ（Personalスキル）よりも優先される仕組みが実現されます。

### コード例
このレッスンにコード例はありません。

### 確認問題
Q1. スキルがClaude Codeによってロードされる際、Claude Codeは最初に何だけをロードしますか？
<details><summary>解答</summary>スキル名と説明のみをロードします。</details>

Q2. スキル名の競合が発生した場合、優先順位の階層を上から順に説明してください。
<details><summary>解答</summary>Enterprise → Personal → Project → Plugins</details>

## 利用可能な素材

IFRAME: 1件、IMG: 3件、A: 1件

- [IFRAME](https://anthropic.skilljar.com/)
- [here](https://forms.gle/RvHPBwQt9ZmcDc1P9)

## 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。
