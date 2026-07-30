<!-- generated-from: https://anthropic.skilljar.com/claude-code-in-action/486935 -->
# ルーティンとヘッドレス（Routines and Headless）

> 原題: `Routines and Headless`
> 講座: [Claude Code実践（Claude Code in Action）](../README.md)
> 章: 繰り返しの作業の自動化（Automate Repeat Work）
> 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-code-in-action/486935)
> ローカル出典: `sources/catalog-2026-07-30.json`（Git管理対象外の作業用ファイル）
> 取得日: 2026-07-30

## 概要

同じ作業を繰り返す場合に、Claude Codeを自動化する方法を学びます。Anthropicの管理基盤で動くRoutinesから、自分のスクリプトで制御するheadless mode、再現性を重視する`--bare`、アプリへ組み込むAgent SDKまでを比較します。

## 重要ポイント

- Routinesは、prompt、repository、connectorをまとめ、schedule、HTTP POST、GitHub eventなどを契機にクラウドで実行します。
- headless modeは`claude -p`を使い、対話UIなしで標準入出力へ接続できるため、既存のscriptやpipelineへ組み込めます。
- `--output-format json`と`--json-schema`を組み合わせると、schemaに沿ったstructured outputを取得できます。
- CIで決定的な実行が必要なら`--bare`、TypeScriptやPythonアプリへ組み込むならAgent SDKを選びます。

## 詳しい解説

Routinesは、構築やserver管理をせずに反復作業を自動化する方法です。WebまたはClaude Codeの`/schedule`から作成できます。research previewであること、定期scheduleは最大で1時間ごとであること、各実行はdefault branchの新しいcloneから始まり、既定では`claude/`で始まるbranchにだけpushできることが制約として示されています。

自分の環境や処理ロジックが必要な場合はheadless modeを使います。`-p`（`--print`）はClaude Codeをone-shot commandとして実行します。複数段階の作業ではJSON出力から`session_id`を取得し、後から`claude --resume`で文脈を引き継げます。自動化の選択肢は、管理不要のRoutines、自分のpipelineで使うheadless mode、CI向けの`--bare`、製品へ組み込むAgent SDKという順に制御範囲が広がります。

## コード例

```bash
# 毎朝9時に依存関係を監査するRoutineを作成
/schedule daily dependency audit at 9am

# 対話UIなしで1回実行
claude -p "summarize the changes in this diff"

# JSON schemaに沿った結果を取得
claude -p "Extract the exported function names from src/core/style.js" \
  --output-format json \
  --json-schema '{"type":"object","properties":{"functions":{"type":"array","items":{"type":"string"}}},"required":["functions"]}' \
  | jq '.structured_output.functions'

# 保存したsessionを再開
claude --resume "$(jq -r .session_id /tmp/plan.json)"
```

## 確認問題

1. Anthropicの管理基盤上で、保存したpromptを定期実行する仕組みは何ですか？
   <details><summary>解答</summary>Routinesです。</details>
2. CIで再現性のある決定的な実行が必要な場合、どのflagを使いますか？
   <details><summary>解答</summary><code>--bare</code>です。</details>

## 利用可能な素材

IFRAME: 1件

- [IFRAME](https://anthropic.skilljar.com/)

## 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。
