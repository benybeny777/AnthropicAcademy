<!-- generated-from: https://anthropic.skilljar.com/claude-with-google-vertex/307525 -->
# Vertex AI のセットアップ（Vertex AI Setup）

> 原題: `Vertex AI Setup`
> 講座: [Google CloudでClaudeを使う（Claude on Google Cloud）](../README.md)
> 章: APIによるClaudeへのアクセス（Accessing Claude with the API）
> 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/307525)
> ローカル出典: `sources/catalog-2026-07-30.json`（Git管理対象外の作業用ファイル）
> 取得日: 2026-07-30

## 概要
このレッスンでは、Vertex AI経由でClaudeモデルを呼び出すために必要な初期設定手順を説明します。

## 重要ポイント
* AnthropicモデルがVertex AIで有効になっていることを確認する必要があります。
* 使用したいモデルを「Model Garden」で検索し、有効化する必要があります。
* gcloud CLIをインストールし、認証を設定する必要があります。
* 認証情報の設定により、Anthropic SDKがVertex AIにアクセスできるようになります。

## 詳しい解説
ClaudeモデルをVertex AIで利用するためには、いくつかのセットアップが必要です。まず、ブラウザでGoogle Cloudコンソールにアクセスし、「Model Garden」から「Anthropic」モデルを検索して選択します。次に、選択したモデルの情報を確認し、「Enable」ボタンをクリックしてモデルを有効にします。もし「Enable」ボタンが表示されない場合は、すでにアクセス権があることを意味します。

次に、gcloud CLIをインストールし、認証を設定します。gcloud CLIがインストールされていない場合は、提供されたリンクに従ってインストールと認証を行ってください。その後、`gcloud init`と`gcloud auth login`を実行してログイン情報を設定し、`gcloud config set project YOUR_PROJECT_ID`および`gcloud auth application-default login`を実行してプロジェクトIDとデフォルト認証情報を設定します。これにより、Anthropic SDKがVertex AIへのアクセスに必要な認証情報を自動的に利用できるようになります。

## コード例
このレッスンにコード例はありません。

## 確認問題
Q1. ClaudeモデルをVertex AIで利用するために、最初に確認すべき設定はどこですか？
<details><summary>解答</summary>AnthropicモデルがVertex AIで有効になっていることを確認することです。</details>

Q2. Anthropic SDKがVertex AIにアクセスするために、最後に実行する認証設定は何ですか？
<details><summary>解答</summary>gcloud auth application-default loginを実行することです。</details>

## 利用可能な素材

A: 2件、IMG: 3件

- [https://console.cloud.google.com/vertex-ai/dashboard](https://console.cloud.google.com/vertex-ai/dashboard)
- [IMG](https://anthropic.skilljar.com/)
- [https://cloud.google.com/sdk/docs/install](https://cloud.google.com/sdk/docs/install)

## 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
