<!-- generated-from: https://anthropic.skilljar.com/claude-platform-101/486256 -->
# 思考とは何か？（What is thinking?）

> 原題: `What is thinking?`
> 講座: [Claude Platform入門（Claude Platform 101）](../README.md)
> 章: エージェントの指導（Teaching your Agent）
> 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-platform-101/486256)
> ローカル出典: `sources/catalog-2026-07-30.json`（Git管理対象外の作業用ファイル）
> 取得日: 2026-07-30

## 概要  
 Claudeは、複雑な問題を解決する際、ステップごとに考える機能「extended thinking」を備えています。この機能は、Opus 4.7以降のモデルで利用可能で、思考の深さを調整するパラメータも用意されています。思考の結果は応答に表示されるため、問題解決のプロセスを確認できます。

## 重要ポイント  
- extended thinkingは、複数のステップが必要な問題を解決する際、 Claudeが内部で論理的に考える機能です。  
- Opus 4.7では、思考の深さを `effort` パラメータで調整できます（low, medium, high, xhigh, max）。  
- 計算や比較が必要なタスクでは有効ですが、単純な分類や抽出では不要です。  
- 計算資源を消費するため、不要なタスクでは使用を避けてください。  
- 言語モデルが思考の過程を応答に表示するため、結果の信頼性が向上します。

## 詳しい解説  
 Claudeは、複雑な問題を解決する際、ステップごとに考える機能「extended thinking」を備えています。この機能は、Opus 4.7以降のモデルで利用可能で、思考の深さを調整するパラメータも用意されています。思考の結果は応答に表示されるため、問題解決のプロセスを確認できます。

extended thinkingは、複数のステップが必要な問題を解決する際、 Claudeが内部で論理的に考える機能です。この機能は、Opus 4.7以降のモデルで利用可能で、思考の深さを調整するパラメータも用意されています。思考の結果は応答に表示されるため、結果の信頼性が向上します。

Opus 4.7では、思考の深さを `effort` パラメータで調整できます（low, medium, high, xhigh, max）。このパラメータは `output_config` 内に指定する必要があります。`thinking` パラメータは `adaptive` に設定し、トークンの予算を指定する必要はありません。 Claudeが自動的に思考のタイミングと深さを決定します。

extended thinkingは、数学や論理的思考、コードのデバッグ、規制分析など、選択肢やトレードオフが含まれるタスクに有効です。一方で、単純な分類や抽出、テンプレート的なタスクでは不要です。このようなタスクでは、思考は処理時間を増やし、コストを増やすだけで結果には影響を与えません。

## コード例  
このレッスンにコード例はありません。

## 確認問題  
質問1: extended thinkingとは何ですか？  
<details><summary>解答</summary>  
 Claudeが複数のステップを経て問題を解決する機能です。  
</details>  

質問2: Opus 4.7で思考の深さを調整するパラメータはどれですか？  
<details><summary>解答</summary>  
 `effort` パラメータです。  
</details>

## 利用可能な素材

IFRAME: 1件、IMG: 3件

- [IFRAME](https://anthropic.skilljar.com/)

## 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。
