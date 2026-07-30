<!-- generated-from: https://anthropic.skilljar.com/ai-capabilities-and-limitations/456457 -->
# 誘導性（Steerability）

> 原題: `Steerability`
> 講座: [AIの能力と限界（AI Capabilities and Limitations）](../README.md)
> 章: 誘導可能性（Steerability）
> 出典: [Anthropic Academy](https://anthropic.skilljar.com/ai-capabilities-and-limitations/456457)
> ローカル出典: `sources/catalog-2026-07-30.json`（Git管理対象外の作業用ファイル）
> 取得日: 2026-07-30

## 概要
このレッスンでは、AIの「Steerability（制御可能性）」について学びます。モデルが指示に従う仕組みと、その限界、そして制御可能性が生成AIの出力にどのように影響するかを理解することを目指します。

## 重要ポイント
*   Steerabilityは、モデルがNext Token Predictionを通じて指示に従う性質である。
*   制御可能性は、指示の具体性によって決まる。具体的で検証可能な指示（短い指示）ほど制御しやすい。
*   制御可能性の限界として、「Reasoning drift（推論のずれ）」や「Letter-over-spirit（文字通りの遵守と意図の乖離）」といった失敗が発生する。
*   System promptsやCode executionなどの機能は、この限界を補い、意図を維持するために存在する。

## 詳しい解説
モデルは、他のタスクと同様にパターンを継続することで指示に従います。この性質がSteerabilityを生み出していますが、指示された意図と実際の出力との間には常にギャップが存在し、興味深い失敗の多くはこのギャップに起因します。

モデルの制御可能性は、指示の性質によって異なります。非常に具体的で検証可能な指示（例：形式、長さ、役割の設定）に対しては高い制御が可能です。一方で、長い推論の連鎖、抽象的な要求、またはネイティブな数値的・論理的精度を要求するタスクでは制御が難しくなります。

Steerabilityの失敗として、「Reasoning drift」（長い連鎖で小さな誤差が蓄積する）や「Letter-over-spirit」（指示は文字通り守られたが、真の意図が無視された）が特徴的です。これらの限界を克服するために、System prompts、コード実行、可視的な推論、構造化された出力モードといった製品機能が提供されています。

## コード例
このレッスンにコード例はありません。

## 確認問題
Q1. モデルが指示に従うメカニズムと、その限界について説明してください。
<details><summary>解答</summary>モデルはNext Token Predictionを通じて指示に従うことでSteerabilityを持ちますが、指示された意図と実際の出力の間にはギャップがあり、これが制御の限界となります。</details>

Q2. Steerabilityの失敗として挙げられる主な現象を2つ挙げてください。
<details><summary>解答</summary>Reasoning drift（推論のずれ）とLetter-over-spirit（文字通りの遵守と意図の乖離）です。</details>

## 利用可能な素材

IFRAME: 1件、IMG: 2件、A: 1件

- [IFRAME](https://anthropic.skilljar.com/)
- [here](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform)

## 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。
