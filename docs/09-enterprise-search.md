# 9. Enterprise Search

> 原題: Enterprise search

- 章: Claudeの到達範囲を広げる
- 目安時間: 15分
- 原文スナップショット: [`sources/claude-101/383398.txt`](../sources/claude-101/383398.txt)
- 原講座ページ: https://anthropic.skilljar.com/claude-101/383398

## 概要

組織の複数の情報源を横断して検索・統合するEnterprise Searchの用途、管理者と利用者の設定、安全性を学びます。

## 要点

- Team／Enterprise向け機能で、workspace adminによる設定が必要です。
- 組織全体向けに準備されたProjectのように、複数ソースから社内知識をまとめます。
- 通常のConnector付き会話より、社内情報の探索へ特化した指示が設定されています。
- 回答は出典を示し、元サービスで自分が閲覧できる情報だけを扱います。
- 接続データは別途インデックス化または保存されないと教材は説明しています。

## 詳細

### 適した質問

休暇中の更新、社内規程、手続き、ロードマップ上の決定、新人向けのシステム説明など、複数の社内情報源をまたぐ質問に適します。

### 管理者の設定

OwnerがAsk Your Orgから、文書用Connectorとチャット用Connectorを選び、必要に応じてメールなどを追加し、組織向けの名前と説明を設定します。

### 利用者の設定

サイドバーのAsk {組織名}を開き、利用するSlack、Google、Microsoft 365などへ個別に認証して質問を開始します。

### アクセス制御

元の接続先で閲覧権限がない情報は表示されません。回答の引用元を開き、文脈と正確性を確認します。

## プロンプト・コード例

**社内検索例**

```text
先週のリーダー会議で決まった重要事項を、関連する文書と会話を横断して要約してください。各項目に出典を付けてください。
```

## 確認問題

1. Enterprise Searchを使い始める前に誰の設定が必要ですか？

   <details><summary>解答を表示</summary>

   TeamまたはEnterprise workspaceのOwner／adminによる初期設定が必要です。

   </details>

2. 利用者が元サービスで閲覧できない文書も検索されますか？

   <details><summary>解答を表示</summary>

   いいえ。元の接続先で利用者に許可された情報だけが対象です。

   </details>

## 取得できなかった素材

このレッスンに動画、字幕、PDFはありません。プラン情報は教材取得時点の記述です。

---

⬅️ 前: [ツールを接続する](08-connecting-your-tools.md) ・ 📚 [目次](../README.md) ・ ➡️ 次: [Researchで深く調べる](10-research-for-deep-dives.md)
