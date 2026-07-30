# 8. ツールを接続する

> 原題: Connecting your tools

- 章: Claudeの到達範囲を広げる
- 目安時間: 20分
- 原文スナップショット: [`sources/claude-101/383397.txt`](../sources/claude-101/383397.txt)
- 原講座ページ: https://anthropic.skilljar.com/claude-101/383397

## 概要

Connectorsを使ってClaudeへクラウドサービスやローカルツールの文脈を渡し、検索、取得、分析、許可された操作を会話から行う考え方を学びます。

## 要点

- Connectorsは、Claudeを日常のデータとツールへ接続します。
- 権限に応じて、読み取りだけでなく作成や更新などの操作も可能です。
- Model Context Protocol（MCP）は、AIと外部アプリを共通方式で接続する標準です。
- Web connectorsはクラウドサービス、desktop extensionsはローカル環境を扱います。
- 付与権限を確認し、不要になれば接続を解除します。

## 詳細

### 接続の種類

Web connectorsはGmail、Notion、Slack、Asanaなどへ接続します。Desktop extensionsはClaude Desktop上でローカルファイルやネイティブアプリと連携します。

### 設定手順

claude.ai/directoryまたはチャットの+メニューからConnectorを選び、対象サービスへ認証し、要求された権限を確認して許可します。接続後は簡単な読み取り要求で動作を確かめます。

### 活用例

タスク管理の期限確認、SlackやGmailの議論検索、NotionやGoogle Driveの文書要約、業務システムのデータ確認などが教材で示されています。

### 権限と安全

Claudeが見られる範囲は原則として接続した利用者の権限範囲です。Connectorごとの個別権限を調整し、信頼できるConnectorだけを利用します。

## プロンプト・コード例

**接続後の確認例**

```text
接続したプロジェクト管理ツールへアクセスできますか？
今週が期限の高優先度タスクを読み取り、担当者と期限を表にしてください。更新操作は行わないでください。
```

## 確認問題

1. Web connectorとdesktop extensionの違いは何ですか？

   <details><summary>解答を表示</summary>

   前者はクラウドサービス、後者はデスクトップ上のローカルツールやファイルへ接続します。

   </details>

2. Connectorが操作を実行できる範囲は何で決まりますか？

   <details><summary>解答を表示</summary>

   対象サービスで利用者が持つアクセス権と、Connectorへ付与した権限で決まります。

   </details>

## 取得できなかった素材

このレッスンに動画、字幕、PDFはありません。

---

⬅️ 前: [Skillsを使う](07-working-with-skills.md) ・ 📚 [目次](../README.md) ・ ➡️ 次: [Enterprise Search](09-enterprise-search.md)
