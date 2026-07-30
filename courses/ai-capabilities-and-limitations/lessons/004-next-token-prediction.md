<!-- generated-from: https://anthropic.skilljar.com/ai-capabilities-and-limitations/456447 -->
# 次のトークン予測（Next Token Prediction）

> 原題: `Next Token Prediction`
> 講座: [AIの能力と限界（AI Capabilities and Limitations）](../README.md)
> 章: 次のトークン予測（Next Token Prediction）
> 出典: [Anthropic Academy](https://anthropic.skilljar.com/ai-capabilities-and-limitations/456447)
> ローカル出典: `sources/catalog-2026-07-30.json`（Git管理対象外の作業用ファイル）
> 取得日: 2026-07-30

## 概要
このレッスンでは、生成AIの核となるメカニズムである「次のトークン予測 (Next Token Prediction)」を理解し、それがどのように流暢さ（fluency）とハルシネーション（hallucination）の両方を引き起こすのかを説明します。また、AIの回答が「よく整備された道筋（well-worn path）」と「新しい領域（novel territory）」のどちらに位置するかを特定する方法、そして情報が捏造されやすい領域（specificity）と、それを緩和するための製品機能について学びます。

### 重要ポイント
*   生成AIは、次に続く単語を予測して、単語を逐次的に生成する仕組みに基づいている。
*   AIの能力ゾーンは、モデルが過去に見たパターンに似たタスク（要約、再フォーマットなど）であり、限界ゾーンは「真実」と「それらしく聞こえること」を区別する必要がある領域である。
*   捏造（fabrication）は、名前、日付、統計、引用など、具体的な情報（specificity）が集中する領域で発生しやすい。
*   引用、不確実性のシグナル、制約付き生成といった製品機能は、この限界を緩和するために設計されている。
*   次のトークン予測は、Discernment（識別能力）の基礎であり、出力が生成されたことを知ることで、適用すべき精査の度合いを判断できる。

### 詳しい解説
生成AIは、検索エンジンとは異なり、次に何が続くかを予測しながら単語を一つずつ書き出す、非常に洗練されたオートコンプリート（autocomplete）に近いものです。この単一の特性が、AIが流暢な文章を生成できる能力と、誤った情報を生成するハルシネーションの両方を同時に生み出します。

AIの回答は、モデルが学習したパターンに基づいて生成されます。モデルがよく知っているパターンに似たタスク（例：一般的な概念の説明）では流暢で正確な出力をしますが、新しい領域や情報が少ない領域では、その場を埋めるためにもっともらしい情報（Confabulation）を生成する傾向があります。

捏造は、名前、日付、統計、引用といった具体的な情報（specificity）が求められる領域で集中します。主張が具体的であるほど、その検証の必要性が高まります。この限界を克服するために、AIには引用の提供、不確実性のシグナル、制約付き生成、ジェネレーター・バーリファイア（generator-verifier）パターンといった製品機能が提供されています。

### コード例
このレッスンにコード例はありません。

### 確認問題
Q1. 生成AIが流暢さとハルシネーションの両方を生成できる根本的なメカニズムは何ですか？
<details><summary>解答</summary>次のトークン予測（Next Token Prediction）です。</details>

Q2. AIの限界（Limitation）が最も集中し、捏造が発生しやすい領域はどこですか？
<details><summary>解答

## 利用可能な素材

IFRAME: 1件、IMG: 2件、A: 1件

- [IFRAME](https://anthropic.skilljar.com/)
- [here](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform)

## 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。
