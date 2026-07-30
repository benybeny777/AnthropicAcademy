<!-- generated-from: https://anthropic.skilljar.com/claude-platform-101/486252 -->
# 適切なモデルの選択（Choosing the right model）

> 原題: `Choosing the right model`
> 講座: [Claude Platform入門（Claude Platform 101）](../README.md)
> 章: Claude Platformとは？（What is the Claude Platform?）
> 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-platform-101/486252)
> ローカル出典: `sources/catalog-2026-07-30.json`（Git管理対象外の作業用ファイル）
> 取得日: 2026-07-30

## 概要  
 Claude Platform では、アプリケーションに適したモデルを選択することが重要です。モデルにはそれぞれ性能やコストの違いがあり、適切な選択は品質とコストのバランスを取る鍵となります。本レッスンでは、 Claude のモデル階層とその特徴、評価方法、実際の使い分けについて学びます。

## 重要ポイント  
- モデルには性能とコストのトレードオフがあり、用途に応じて選ぶ必要があります。  
- Claude には Opus、Sonnet、Haiku の3つの主要モデル階層があります。  
- モデルの評価は、実際のワークロードに基づいた例を用いて行います。  
- モデルの選定はコストと品質のバランスを考慮し、最適なモデルに落ち着くことが重要です。  
- 1つのエンドポイント内で複数のモデルを活用することで、効率的な処理が可能になります。

## 詳しい解説  
 Claude Platform では、アプリケーションに適したモデルを選択することが重要です。モデルにはそれぞれ性能やコストの違いがあり、用途に応じて選ぶ必要があります。Anthropic は現在、Claude Opus、Claude Sonnet、Claude Haiku の3つの主要モデル階層を提供しています。  

Claude Opus は最も高性能ですが、コストも高いです。複雑な分析や多段階のコード作成などに適しています。Claude Sonnet は性能とコストのバランスが取れており、日常的な業務に適しています。Claude Haiku は最も高速でコスト効率が高く、大量の低複雑度のタスクに適しています。  

モデルの選定には、実際のワークロードに基づいた評価が重要です。20〜30の代表的な例を用いて、各モデルの出力を評価します。Haiku から順に評価を行い、実際に出力して良いと判断できるモデルに落ち着くことが望ましいです。  

また、1つのエンドポイント内で複数のモデルを活用することで、タスクに応じて最適なモデルを選択できます。たとえば、ドキュメント処理は Haiku、クライアント更新は Sonnet、RFP 呼応は Opus など、タスクごとにモデルを分けることが効率的です。

## コード例  
このレッスンにコード例はありません。

## 確認問題  
どのモデルが大量の低複雑度のタスクに適していますか？  
<details><summary>解答</summary> Claude Haiku です。</details>  

モデルの評価には、実際のワークロードに基づいた例を用いる必要がありますが、その数はどのくらいが適切ですか？  
<details><summary>解答</summary> 20〜30の代表的な例です。</details>

## 利用可能な素材

IFRAME: 1件、A: 1件、IMG: 2件

- [IFRAME](https://anthropic.skilljar.com/)
- [here](https://www.anthropic.com/news/claude-fable-5-mythos-5)

## 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。
