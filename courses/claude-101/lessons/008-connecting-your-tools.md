<!-- generated-from: https://anthropic.skilljar.com/claude-101/383397 -->
# ツールの接続（Connecting your tools）

> 原題: `Connecting your tools`
> 講座: [Claude入門（Claude 101）](../README.md)
> 章: Claudeの範囲拡大（Expanding Claude's reach）
> 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-101/383397)
> ローカル出典: `sources/catalog-2026-07-30.json`（Git管理対象外の作業用ファイル）
> 取得日: 2026-07-30

## 概要  
このレッスンでは、 Claude が外部ツールやデータにアクセスできるようにする「コネクター」について学びます。コネクターを設定することで、 Claude はあなたの日常で使う情報やツールと直接やりとりできるようになり、効率的な作業が可能になります。

---

## 重要ポイント  
- コネクターは Claude が外部ツールやデータにアクセスできるようにする仕組みです。  
- コネクターには「ウェブコネクター」と「デスクトップ拡張機能」の2種類があります。  
- Model Context Protocol（MCP）は、 Claude がさまざまなツールとつながるための標準的なインターフェースです。  
- コネクターを設定することで、 Claude はファイルの検索やドキュメントの取得、データの分析などを行うことができます。  
- コネクターの権限は、必要に応じて個別に設定可能です。

---

## 詳しい解説  
コネクターは、 Claude が外部のツールやデータにアクセスできるようにする仕組みです。これにより、 Claude はあなたの日常で使う情報やツールと直接やりとりできるようになり、作業効率が向上します。  

コネクターには「ウェブコネクター」と「デスクトップ拡張機能」の2種類があります。  
- **ウェブコネクター**は、クラウドサービス（例：Google Drive、Notion、Slack）などに接続します。  
- **デスクトップ拡張機能**は、ローカルのファイルやアプリケーション（例：Figma）にアクセスするため、 Claude Desktop アプリが必要です。  

Model Context Protocol（MCP）は、 Claude がさまざまなツールとつながるための標準的なインターフェースです。これにより、開発者は Claude と連携できるツールを簡単に作成できます。  

コネクターを設定すると、 Claude はそのツールやデータにアクセスし、必要に応じて操作を行うことができます。ただし、権限の設定によってアクセス範囲は変わります。  

---

## コード例  
このレッスンにコード例はありません。

---

## 確認問題  
1. コネクターとは何ですか？  
<details><summary>解答</summary>  
 Claude が外部ツールやデータにアクセスできるようにする仕組みです。  
</details>  

2. ウェブコネクターとデスクトップ拡張機能の違いを説明してください。  
<details><summary>解答</summary>  
 ウェブコネクターはクラウドサービスに接続し、デスクトップ拡張機能はローカルのファイルやアプリケーションにアクセスします。  
</details>

## 利用可能な素材

A: 3件

- [Claude Desktop app](https://claude.ai/download)
- [Anthropic Help Center](https://support.anthropic.com/en/articles/11176164-pre-built-web-connectors-using-remote-mcp)
- [here](https://forms.gle/sY9ou5fqZBd3TjHF8)

## 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
