# 7. Skillsを使う

> 原題: Working with skills

- 章: 仕事と知識を整理する
- 目安時間: 15分
- 原文スナップショット: [`sources/claude-101/383396.txt`](../sources/claude-101/383396.txt)
- 原講座ページ: https://anthropic.skilljar.com/claude-101/383396

## 概要

Skillsを、専門的な作業を再現可能にする指示・スクリプト・資料のパッケージとして理解し、組み込みSkillsとCustom Skillsを使い分けます。

## 要点

- Skillsは、必要なときに読み込まれる専門知識と手順のパッケージです。
- Anthropic SkillsはExcel、Word、PowerPoint、PDFなどの作成を支えます。
- Custom Skillsは、組織固有の方法論や反復業務を定型化します。
- Projectsは知識を保存し、Skillsは作業手順を実行します。
- 実行コードを含み得るため、信頼できる提供元だけを使い、内容を確認します。

## 詳細

### 有効化

教材取得時点では、SkillsはPro、Max、Team、Enterprise向けfeature previewです。Settings > CapabilitiesでCode execution and file creationを有効にし、Skillsを管理します。組織プランでは管理者設定が必要な場合があります。

### 自動選択

Claudeは依頼に合うSkillを自動的に選びます。たとえば数式付きExcel、会議録からPowerPoint、データを要約したPDFの作成です。

### Custom Skill

新しい会話で目的を説明し、Claudeからの質問に答え、テンプレートや好例を渡します。生成されたSkillを保存すると、関連業務で自動的に使われます。

### Projectsとの違い

Projectは仕様書や会議録などの「何を知るか」を保持し、Skillはブランド確認や分析手順などの「どう実行するか」を定義します。両者は組み合わせて使えます。

## プロンプト・コード例

**Custom Skill作成依頼**

```text
四半期事業レビューを書くSkillを作りたいです。
良いレビューに必要な項目を質問し、私が渡す過去のレビューとテンプレートを参考に、毎回同じ手順で作成できるSkillにしてください。
```

## 確認問題

1. ProjectsとSkillsの違いを短く説明してください。

   <details><summary>解答を表示</summary>

   Projectsは参照する知識を保持し、Skillsは繰り返し実行する手順を定義します。

   </details>

2. 外部から入手したCustom Skillで注意すべきことは何ですか？

   <details><summary>解答を表示</summary>

   信頼できる提供元か確認し、実行コードを含む内容を利用前にレビューします。

   </details>

## 取得できなかった素材

YouTube動画（LpGpwhORWr0）は確認しましたが字幕を取得できませんでした。期限付き画像URLはオフライン利用に適さないため収録していません。

---

⬅️ 前: [Artifactsで作る](06-creating-with-artifacts.md) ・ 📚 [目次](../README.md) ・ ➡️ 次: [ツールを接続する](08-connecting-your-tools.md)
