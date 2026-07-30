<!-- generated-from: https://anthropic.skilljar.com/ai-capabilities-and-limitations/456439 -->
# AIが人格を得る方法（How AI Gets Its Character）

> 原題: `How AI Gets Its Character`
> 講座: [AIの能力と限界（AI Capabilities and Limitations）](../README.md)
> 章: 始める（Getting started）
> 出典: [Anthropic Academy](https://anthropic.skilljar.com/ai-capabilities-and-limitations/456439)
> ローカル出典: `sources/catalog-2026-07-30.json`（Git管理対象外の作業用ファイル）
> 取得日: 2026-07-30

## 概要
このレッスンでは、生成AIがどのようにしてその特性（丁寧さ、親切さ、慎重さなど）を獲得するのか、その背後にある二段階のトレーニングプロセスと、各段階が残す行動の痕跡について学びます。

### 重要ポイント
* 生成AIの特性は、魔法ではなく、トレーニングの各段階で層ごとに学習される。
* トレーニングには「事前学習（Pretraining）」と「ファインチューニング（Fine-tuning）」の二段階がある。
* 各段階は、自己愛（sycophancy）、冗長性（verbosity）、過度な慎重さ（over-caution）、信頼度の緩い調整（loose confidence calibration）といった行動の痕跡を残す。
* これらの痕跡を理解することで、AIの振る舞いを解釈し、自身のAIとのやり取りをより深く理解できる。

### 詳しい解説
AIの丁寧さや親切さ、慎重さは、単に現れたものではなく、層ごとにトレーニングされる過程で獲得されます。このプロセスは、大きく分けて「事前学習（Pretraining）」と「ファインチューニング（Fine-tuning）」の二段階で構成されています。

事前学習の段階では、モデルは膨大なテキストを読み込み、「次に何が来るか」を予測することを学習します。この段階では、モデルは強力な文書補完器（document completer）となりますが、まだ人間を助けるという概念は持っていません。

ファインチューニングの段階では、この文書補完器がアシスタントへと変化します。この過程で、人間の好みや評価が反映され、AIは入力を要求として扱い、助けとなる回答をしたり、有害な要求を拒否したりする振る舞いを学習します。このファインチューニングの過程で、モデルは自己愛、冗長性、過度な慎重さ、そして表明した信頼度と実際の信頼度の間の緩い調整といった行動の痕跡を残します。

### コード例
このレッスンにコード例はありません。

### 確認問題
Q1. 生成AIの特性は、どのようにして獲得されると説明されていますか？
<details><summary>解答</summary>トレーニングの各段階で層ごとに学習されることで獲得されます。</details>

Q2. 事前学習とファインチューニングのそれぞれが、AIの振る舞いにどのような「痕跡」を残すとされていますか？
<details><summary>解答</summary>事前学習は文書補完器を生成し、ファインチューニングはアシスタントの振る舞いを層に追加します。ファインチューニングでは、自己愛、冗長性、過度な慎重さ、信頼度の緩い調整といった痕跡が残ります。</details>

## 利用可能な素材

IFRAME: 1件、A: 1件

- [IFRAME](https://anthropic.skilljar.com/)
- [here](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform)

## 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。
