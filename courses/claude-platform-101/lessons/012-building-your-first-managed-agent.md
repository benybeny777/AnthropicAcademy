<!-- generated-from: https://anthropic.skilljar.com/claude-platform-101/486264 -->
# 最初の管理エージェントを構築する（Building your first managed agent）

> 原題: `Building your first managed agent`
> 講座: [Claude Platform入門（Claude Platform 101）](../README.md)
> 章: マネージドエージェント（Managed Agents）
> 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-platform-101/486264)
> ローカル出典: `sources/catalog-2026-07-30.json`（Git管理対象外の作業用ファイル）
> 取得日: 2026-07-30

## 概要  
managed agentsは、Anthropicのインフラで実行されるエージェントループです。ユーザーはエージェントを1度作成し、環境を設定してセッションを開始するだけで、ループの実行や状態の保持、ネットワークの中断時の再開が自動で行われます。このレッスンでは、最小限の機能を持つmanaged agentを作成する手順を学びます。

## 重要ポイント  
- managed agentsはAnthropicのインフラで実行され、ユーザーのサーバーには負担をかけません。  
- エージェント、環境、セッション、イベントの4つの基本要素がmanaged agentsを構成します。  
- セッションは1回の実行単位であり、イベントストリームを通じて結果を取得します。  
- セッションを開始する前にイベントストリームを開く必要があります。  
- エージェントが完了した際には`session.status_idle`というイベントが発生します。

## 詳しい解説  
managed agentsは、ユーザーが自らループを実行する代わりに、Anthropicのインフラで実行されるエージェントループです。これにより、長時間の実行やネットワークの中断時の再開が自動で行われ、ユーザーはイベントストリームを通じて結果を取得できます。  

エージェントは、モデル、システムプロンプト、ツールセットを含み、複数のセッションで再利用可能です。環境はエージェントが実行される場所であり、セッションは1回の実行を表します。イベントは、エージェントの行動やツールの使用、結果の返却などを表すメッセージです。  

最小限の機能を持つmanaged agentを作成するには、エージェント、環境、セッションを順に作成し、イベントストリームを開いてユーザーの指示を送信します。その後、イベントストリームから結果を取得します。  

## コード例  
このレッスンにコード例はありません。

## 確認問題  
1. managed agentsはどこで実行されますか？  
<details><summary>解答</summary>  
Anthropicのインフラで実行されます。</details>  

2. セッションを開始する前に何をしなければなりませんか？  
<details><summary>解答</summary>  
イベントストリームを開く必要があります。</details>

## 利用可能な素材

IFRAME: 1件、IMG: 3件

- [IFRAME](https://anthropic.skilljar.com/)

## 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。
