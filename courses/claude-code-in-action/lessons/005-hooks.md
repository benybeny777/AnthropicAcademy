<!-- generated-from: https://anthropic.skilljar.com/claude-code-in-action/486933 -->
# フック（Hooks）

> 原題: `Hooks`
> 講座: [Claude Code実践（Claude Code in Action）](../README.md)
> 章: Claudeの設定（Configure Claude）
> 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-code-in-action/486933)
> ローカル出典: `sources/catalog-2026-07-30.json`（Git管理対象外の作業用ファイル）
> 取得日: 2026-07-30

## 概要
Claudeへの指示を確実な行動に変換するための「フック (Hooks)」の仕組みについて解説します。フックは、Claudeの動作を「たいていそうする (usually)」から「絶対にそうする (can't skip it)」へと保証する、決定論的なコードとして機能します。

## 重要ポイント
*   フックは、ループ内の固定された点で実行される決定論的なコードであり、動作を保証します。
*   主要なフックイベントには、`PreToolUse`（ツール呼び出し前）、`PostToolUse`（ツール呼び出し後）、`Stop`（ターン終了）、`SessionStart`（セッション開始）などがあります。
*   `PreToolUse`では、ツール呼び出しを許可 (`allow`)、拒否 (`deny`)、またはユーザーに判断を委ねる (`ask`) などの決定をJSONで返します。
*   単にブロックするのではなく、`updatedInput`を返して入力内容を書き換えることで、機密情報をコマンドから取り除く（redact）といった高度な制御が可能です。
*   `SessionStart`フックと`PostCompact`を組み合わせることで、コンパクション後のコンテキスト内で状態を保持し、Claudeが文脈を失わないようにします。

## 詳しい解説
Claudeへの指示を確実な行動に変換するためにフックが利用されます。フックは、Claudeが通常従うルールを「絶対に守る」ルールへと変える役割を果たします。

Claudeのセッション中には約30のフックイベントが発生しますが、特に重要なのは、エージェントループのどの時点で介入したいかという点と一致するイベントです。例えば、`PreToolUse`はツール呼び出し前に介入し、`PostToolUse`はツール呼び出し後に介入するのに役立ちます。

`PreToolUse`では、JSON形式で`permissionDecision`（`allow`, `deny`, `ask`）を返します。さらに、`updatedInput`フィールドを利用することで、単にツール呼び出しをブロックするだけでなく、コマンドの内容を書き換える（redactする）ことが可能になります。これは、コマンド実行を許可しつつ、機密情報を除去するなど、より洗練されたガードレールを実装するために重要です。

フックがJSONを返さない場合、`exit code`（終了コード）が利用されます。`0`は成功、`2`はブロックエラーを示し、その他の値は非ブロックエラーとして扱われます。特に`exit code 1`はエラーのように見えますが、Claudeはコマンドを実行するため、停止を意図する場合は`2`を使用することが推奨されます。

## コード例
このレッスンにコード例はありません。

## 確認問題
Q1. Claudeの動作を「たいていそうする」から「絶対にそうする」に変えるために、フックはどのような性質を持つと説明されていますか？
<details><summary>解答</summary>フックは、決定論的なコードであり、動作を保証します。</details>

Q2.

## 利用可能な素材

IFRAME: 1件

- [IFRAME](https://anthropic.skilljar.com/)

## 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。
