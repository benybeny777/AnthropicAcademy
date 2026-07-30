<!-- generated-from: https://anthropic.skilljar.com/ai-capabilities-and-limitations/456459 -->
# プロパティが衝突するとき（When Properties Collide）

> 原題: `When Properties Collide`
> 講座: [AIの能力と限界（AI Capabilities and Limitations）](../README.md)
> 章: すべてをまとめる、次のステップ（Putting it all together and next steps）
> 出典: [Anthropic Academy](https://anthropic.skilljar.com/ai-capabilities-and-limitations/456459)
> ローカル出典: `sources/catalog-2026-07-30.json`（Git管理対象外の作業用ファイル）
> 取得日: 2026-07-30

## 概要

このレッスンでは、AIの失敗が単一の要因ではなく、複数の特性（プロパティ）が相互作用することによって発生することを学びます。AIの失敗パターンを診断し、どの特性が制限要因となっているかを特定することで、的を絞った修正方法を適用する方法を習得します。

## 重要ポイント

*   ほとんどのAIの失敗は、2つ以上の特性が相互作用することによって発生する。
*   失敗の原因を診断するために、どの特性のペアが衝突しているかを特定する。
*   特性を特定することで、具体的な修正方法（例：詳細の検証、コンテキストの再提供など）を導き出せる。
*   この診断プロセスは「Discernment（見極め）」を適用する行為である。

## 詳しい解説

AIの実際の失敗のほとんどは、単一の特性が問題を起こしているのではなく、複数の特性が同時に衝突することによって生じます。このレッスンでは、AIの振る舞いを決定する4つの主要な特性、すなわち「Next Token Prediction」「Knowledge」「Working Memory」「Steerability」がどのように相互作用するかを理解します。

これらの特性が衝突しているペアを特定することで、問題の原因を明確にし、適切な修正策を適用できます。例えば、「Next Token Prediction」と「Knowledge」が衝突すると、AIが事実に基づかない情報（hallucinated specifics）を生成する問題が発生しやすくなります。また、「Working Memory」と「Steerability」の衝突は、長い会話の中で文脈がずれていく「long-conversation drift」として現れます。

この診断的なアプローチは、AIの失敗の原因を特定し、最も効果的な修正方法を導き出すための「Discernment」の適用です。どの特性が制限要因となっているかを把握することで、より的を絞った対応が可能になります。

## コード例

このレッスンにコード例はありません。

## 確認問題

1.  AIの失敗のほとんどは、単一の特性が原因ではなく、どのような関係で発生すると説明されていますか？
<details><summary>解答</summary>2つ以上の特性が相互作用することによって発生する。</details>

2.  「Next Token Prediction」と「Knowledge」が衝突した場合、どのような種類の失敗が起こりやすいとされていますか？
<details><summary>解答</summary>hallucinated specifics（事実に基づかない詳細情報）</details>

## 利用可能な素材

IFRAME: 1件、IMG: 4件、A: 1件

- [IFRAME](https://anthropic.skilljar.com/)
- [here](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform)

## 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。
