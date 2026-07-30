# 5. Projects入門

> 原題: Introduction to projects

- 章: 仕事と知識を整理する
- 目安時間: 20分
- 原文スナップショット: [`sources/claude-101/383393.txt`](../sources/claude-101/383393.txt)
- 原講座ページ: https://anthropic.skilljar.com/claude-101/383393

## 概要

Projectsを、関連チャット、継続的な知識、共通指示をまとめる自己完結型ワークスペースとして使う方法を学びます。

## 要点

- Projectsは、特定の仕事向けのチャット履歴、知識、指示をまとめます。
- Project knowledgeへ資料を追加すると、各チャットで同じ資料を再添付する手間を減らせます。
- Project instructionsは、口調、専門性、作業手順、出力形式を全会話へ適用します。
- 知識量がコンテキスト上限へ近づくと、関連部分を検索するRAGへ自動的に切り替わります。
- Team／Enterpriseでは権限を分けて共同利用できます。

## 詳細

### 作成手順

Projectsから新規作成し、分かりやすい名前、説明、公開範囲を設定します。次にプロジェクト固有の指示を書き、最後にPDF、DOCX、CSV、TXT、HTMLなどの資料を知識ベースへ追加します。

### 良いProject instructions

何を扱うプロジェクトか、どの順で作業するか、望む口調、必須要件を具体的に記します。たとえば会議録を受け取った際に、指定テンプレートで要約する手順を設定できます。

### 知識ベースの運用

ファイル名を内容が分かる形にし、古い資料を更新し、質問では必要に応じて資料名を指定します。大規模化した場合はRetrieval Augmented Generation（RAG）が関連箇所だけを取り出します。

### 共同作業

Claude for WorkではCan view、Can edit、Ownerの権限を使い分け、個人または組織全体へ共有できます。

## プロンプト・コード例

**Project instructions例**

```text
このProjectはB2Bソフトウェアのマーケティング資料を作成するためのものです。
最初に対象読者に合う構成を検討し、その後に草稿を書いてください。
専門的だが会話的な口調を使い、専門用語は必要最小限にしてください。
マーケティング文の末尾には必ず行動喚起を含めてください。
```

## 確認問題

1. Projectsが一度きりの質問より継続業務に向く理由は何ですか？

   <details><summary>解答を表示</summary>

   知識、関連チャット、共通指示を継続して利用できるからです。

   </details>

2. RAGが有効になると何が変わりますか？

   <details><summary>解答を表示</summary>

   すべての資料を一度に読み込む代わりに、質問に関連する箇所を検索して利用します。

   </details>

## 取得できなかった素材

YouTube動画（GJ5jTgcbRHA）は確認しましたが、字幕ファイルを取得できなかったため翻訳対象外です。

---

⬅️ 前: [デスクトップでの3つの働き方](04-how-you-ll-work-with-claude-on-your-desktop.md) ・ 📚 [目次](../README.md) ・ ➡️ 次: [Artifactsで作る](06-creating-with-artifacts.md)
