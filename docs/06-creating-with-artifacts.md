# 6. Artifactsで作る

> 原題: Creating with artifacts

- 章: 仕事と知識を整理する
- 目安時間: 20分
- 原文スナップショット: [`sources/claude-101/383394.txt`](../sources/claude-101/383394.txt)
- 原講座ページ: https://anthropic.skilljar.com/claude-101/383394

## 概要

Artifactsを、会話の横に独立して表示され、編集・再利用・共有できる成果物として理解します。

## 要点

- Artifactは、会話から独立して使える、まとまりのある成果物です。
- 文書、コード、単一HTML、SVG、Mermaid、React componentなどを表示できます。
- Word、Excel、PowerPoint、PDFはArtifactsとは別のファイル作成機能で生成されます。
- 公開時は選択した版だけが公開され、会話自体は非公開のままです。
- 公開リンクはアカウントなしで閲覧できるため、公開内容を必ず確認します。

## 詳細

### Artifactになる内容

一般に、十分な長さがあり、単独で意味を持ち、編集・反復・再利用する可能性が高い内容がArtifactとして表示されます。必要なら「Artifactとして作成」と明示できます。

### 操作

プレビューとコードの切り替え、内容のコピー、ファイルのダウンロード、生成コードの確認ができます。

### 共有と公開

個人利用ではコピーまたはダウンロードします。Team／Enterpriseは組織内共有が可能です。Free、Pro、Maxでは公開リンクを作れ、他の利用者がremixして自分の会話で変更できます。公開は後から解除できます。

### 改善のコツ

利用者、必要な機能、入力と表示を具体化し、一度に大きく変えず機能ごとに反復します。

## プロンプト・コード例

**Artifact依頼例**

```text
月ごとの支出をカテゴリ別に入力でき、円グラフで内訳を表示し、予算超過時に警告するダッシュボードをArtifactとして作成してください。
```

## 確認問題

1. ArtifactとWordファイル作成は同じ仕組みですか？

   <details><summary>解答を表示</summary>

   いいえ。教材ではWord、Excel、PowerPoint、PDFは別のファイル作成機能として説明されています。

   </details>

2. Artifactを公開すると会話全体も公開されますか？

   <details><summary>解答を表示</summary>

   いいえ。公開対象として選んだArtifactの版だけが公開されます。

   </details>

## 取得できなかった素材

このレッスンに動画、字幕、PDFはありません。

---

⬅️ 前: [Projects入門](05-introduction-to-projects.md) ・ 📚 [目次](../README.md) ・ ➡️ 次: [Skillsを使う](07-working-with-skills.md)
