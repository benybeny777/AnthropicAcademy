# Model Context Protocol：高度なトピック（Model Context Protocol: Advanced Topics）

[← 全講座一覧](../README.md)

> 原題: `Model Context Protocol: Advanced Topics`

Anthropic Academy「Model Context Protocol：高度なトピック（Model Context Protocol: Advanced Topics）」を、取得できた原文の意味を保ちながら日本語の学習教材として再構成したものです。これはAnthropic公式の日本語訳ではありません。

**全レッスンをこの1ページにまとめています。** 上から順に読み進められます。

- レッスン数: 15
- 日本語へ再構成したレッスン: 3
- 取得本文が不足し、内容を明示できなかったレッスン: 12
- 出典講座: [Anthropic Academy](https://anthropic.skilljar.com/model-context-protocol-advanced-topics)
- 取得日: 2026-07-30

## 目次

**第1章 はじめに（Introduction）**

1. [始めましょう！（Let's get started!）](#lesson-01)

**第2章 コアMCP機能（Core MCP features）**

2. [サンプリング（Sampling）](#lesson-02)
3. [サンプリングのウォークスルー（Sampling walkthrough）](#lesson-03)
4. [ログと進捗通知（Log and progress notifications）](#lesson-04)
5. [通知のウォークスルー（Notifications walkthrough）](#lesson-05)
6. [ルート（Roots）](#lesson-06)
7. [Rootsのウォークスルー（Roots walkthrough）](#lesson-07)
8. [アンケート（Survey）](#lesson-08)

**第3章 輸送とコミュニケーション（Transports and communication）**

9. [JSONメッセージの型（JSON message types）](#lesson-09)
10. [STDIOトランスポート（The STDIO transport）](#lesson-10)
11. [StreamableHTTPトランスポート（The StreamableHTTP transport）](#lesson-11)
12. [StreamableHTTPの詳細（StreamableHTTP in depth）](#lesson-12)
13. [State と StreamableHTTP 転送（State and the StreamableHTTP transport）](#lesson-13)

**第4章 評価と次のステップ（Assessment and next steps）**

14. [MCP概念の評価（Assessment on MCP concepts）](#lesson-14)
15. [締めくくり（Wrapping up）](#lesson-15)

---

# 第1章 はじめに（Introduction）

<a id="lesson-01" name="lesson-01"></a>

## 1. 始めましょう！（Let's get started!）

> 原題: `Let's get started!` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/model-context-protocol-advanced-topics/296349)

### 概要

このレッスン「Let's get started!」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Let's get started!」です。
- 章は「Introduction」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Introduction</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

VIDEO: 1件

- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

---

# 第2章 コアMCP機能（Core MCP features）

<a id="lesson-02" name="lesson-02"></a>

## 2. サンプリング（Sampling）

> 原題: `Sampling` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/model-context-protocol-advanced-topics/296288)

### 概要

このレッスン「Sampling」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Sampling」です。
- 章は「Core MCP features」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Core MCP features</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、VIDEO: 1件、IMG: 2件

- [details](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-03" name="lesson-03"></a>

## 3. サンプリングのウォークスルー（Sampling walkthrough）

> 原題: `Sampling walkthrough` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/model-context-protocol-advanced-topics/295172)

### 概要
このレッスンでは、Model Context Protocol (MCP) のコア機能の一つであるサンプリングの動作を実演します。ツール呼び出し中に、言語モデルに送信したいメッセージをサーバー側で作成し、サンプリングコールバックを通じて結果を受け取るプロセスを説明します。

### 重要ポイント
*   ツール呼び出し中に `create_message()` メソッドを実行して、言語モデルに送信するメッセージを準備します。
*   サンプリングコールバック、メッセージ形式、生成されたテキストの返却、コールバックの接続、結果の取得といった一連の流れを理解します。
*   `SamplingMessage` を使用して、特定の役割（role）と内容（content）を持つメッセージを構築します。

### 詳しい解説
サンプリングのプロセスは、ツール呼び出しの文脈で行われます。サーバー側でツール呼び出しが発生した際に、`create_message()` メソッドを呼び出し、言語モデルに送信したいメッセージを渡します。このプロセスには、サンプリングコールバックの処理、メッセージの形式、生成されたテキストの返却、コールバックの接続、そして最終的な結果の取得が含まれます。具体的には、ユーザーからのプロンプトをまとめたメッセージを `SamplingMessage` として作成し、それをシステムに渡す流れを扱います。

この手順では、`summarize` ツールが呼び出された際に、その処理に関連するメッセージをどのようにモデルに渡すかを定義します。`create_message()` の呼び出しは、モデルとの対話におけるメッセージの送受信の仕組みを具体化し、生成されたテキストを適切に処理するための基盤を提供します。

### コード例
```python
mcp = FastMCP(name="Demo Server")
@mcp.tool()
async def summarize(text_to_summarize: str, ctx: Context):
    prompt = f"""
        Please summarize
        the following text:
        {text_to_summarize}
    """
    result = await ctx.
    session.create_message(
        messages=[
            SamplingMessage
            (
                role="user"
                ,
                content=TextContent
                (type="text"
                ,
                text=prompt
                )
            )
        ],
```

### 確認問題
Q1: ツール呼び出し中に言語モデルに送信したいメッセージをサーバー側で準備するために、どのメソッドを呼び出しますか？
<details><summary>解答</summary>`create_message()` メソッドを呼び出します。</details>

Q2: `SamplingMessage` を作成する際、`role` と `content` にはそれぞれどのような情報を含める必要がありますか？
<details><summary>解答</summary>`role` には "user" を、`content` にはテキスト内容を格納します。</details>

### 利用可能な素材

A: 3件

- [details 1](https://anthropic.skilljar.com/#)
- [sampling.zip (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic/assets/1749755739/sampling.zip)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-04" name="lesson-04"></a>

## 4. ログと進捗通知（Log and progress notifications）

> 原題: `Log and progress notifications` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/model-context-protocol-advanced-topics/296284)

### 概要

このレッスン「Log and progress notifications」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Log and progress notifications」です。
- 章は「Core MCP features」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Core MCP features</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件

- [details](https://anthropic.skilljar.com/#)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-05" name="lesson-05"></a>

## 5. 通知のウォークスルー（Notifications walkthrough）

> 原題: `Notifications walkthrough` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/model-context-protocol-advanced-topics/291036)

### 概要
このレッスンでは、Model Context Protocol (MCP) における通知（Notifications）の仕組みについて解説します。具体的には、Tool functionがどのようにContext引数を受け取り、ログや進捗をクライアントに報告する流れを説明します。

#### 重要ポイント
* Tool functionは自動的に'Context'引数を受け取ります。
* Contextオブジェクトには、クライアントへのログ記録や進捗報告のためのメソッドが含まれています。
* ログや進捗はContextを通じてクライアントに報告されます。
* クライアント側でコールバックを定義し、適切な関数にそれらを渡すことで通知が実現されます。

#### 詳しい解説
Tool functionが呼び出される際、その関数は自動的に'Context'オブジェクトを最後の引数として受け取ります。このContextオブジェクトには、処理のログ記録や進捗状況をクライアントに報告するためのメソッドが用意されています。

この仕組みを利用して、Tool function内で`ctx.info()`や`ctx.report_progress()`などのメソッドを呼び出すことで、処理の進行状況をクライアントに通知できます。クライアント側では、これらの通知を受け取るためのコールバックを定義し、適切な関数にそれらを渡すことで、通知の仕組みが機能します。

#### コード例
```python
from mcp.server.fastmcp
import FastMCP, Context
import asyncio
mcp = FastMCP(name="Demo Server")
@mcp.tool()
async def add(a: int, b: int, ctx: Context) -> int:
    await ctx.info
    ("Preparing to add...")
    await ctx.report_progress(20, 100)
    await asyncio.sleep(2)
    await ctx.info("OK, adding...")
    await ctx.report_progress(80, 100)
    return a + b
```

#### 確認問題
Q1. Tool functionが自動的に受け取る引数は何ですか？
<details><summary>解答</summary>Context</details>

Q2. Tool function内でクライアントに進捗を報告するために使用されるContextのメソッドにはどのようなものがありますか？
<details><summary>解答</summary>info()とreport_progress()</details>

### 利用可能な素材

A: 3件

- [details 1](https://anthropic.skilljar.com/#)
- [notifications.zip (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic/assets/1749755834/notifications.zip)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-06" name="lesson-06"></a>

## 6. ルート（Roots）

> 原題: `Roots` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/model-context-protocol-advanced-topics/296289)

### 概要

このレッスン「Roots」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Roots」です。
- 章は「Core MCP features」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Core MCP features</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、IMG: 2件

- [details](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-07" name="lesson-07"></a>

## 7. Rootsのウォークスルー（Roots walkthrough）

> 原題: `Roots walkthrough` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/model-context-protocol-advanced-topics/295839)

### 概要

このレッスンでは、Model Context Protocol (MCP) における「Roots」の機能のウォークスルーについて説明します。ユーザーがMCPサーバーにアクセスを許可したいファイルやフォルダをどのように指定し、それらをどのように利用するかを扱います。

#### 重要ポイント

*   ユーザーは、MCPサーバーがアクセスを許可するファイルやフォルダを指示できます。
*   プログラムはCLI引数を受け取り、それらをアクセスを許可したいパスとして解釈します。
*   このパスのリストは、`mcp_client.py`の42行目で`MCPClient`に提供されます。
*   Rootsの機能には、オブジェクトの作成、コールバック、利用、アクセス、およびアクセス許可が含まれます。

#### 詳しい解説

ユーザーは、MCPサーバーがアクセスを許可するファイルやフォルダを決定することが理想的です。このプログラムは、CLI引数を受け入れるように設定されており、これらはユーザーがアクセスを許可したいパスとして解釈されます。このパスのリストは、`mcp_client.py`の42行目で`MCPClient`に渡されます。

Rootsの機能は、ルートオブジェクトの作成、コールバックの処理、Rootsの利用、Rootsへのアクセス、およびアクセス許可の管理といった一連のプロセスを含みます。これにより、ユーザーは特定のコンテキストに対するアクセス制御を実装できます。

#### コード例

```python
async def main():
    claude_service = Claude(model=claude_model)
    # Get root directories
    from command line
    arguments
    root_paths = sys.argv[1:]
    if not root_paths:
        print("Usage: uv run main.py <root1> [root2] ...")
        print("Example: uv run main.py /path/to/videos /another/path")
        sys.exit(1)
    clients = {}
```

#### 確認問題

Q1. ユーザーがMCPサーバーにアクセスを許可したいファイルやフォルダをどのように指定しますか？
<details><summary>解答</summary>CLI引数として指定します。</details>

Q2. ユーザーが指定したパスのリストは、どのオブジェクトに提供されますか？
<details><summary>解答</summary>MCPClientに提供されます。</details>

### 利用可能な素材

A: 3件

- [details 1](https://anthropic.skilljar.com/#)
- [roots.zip (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic/assets/1749755968/roots.zip)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-08" name="lesson-08"></a>

## 8. アンケート（Survey）

> 原題: `Survey` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/model-context-protocol-advanced-topics/297276)

### 概要

このレッスン「Survey」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Survey」です。
- 章は「Core MCP features」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Core MCP features</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

---

# 第3章 輸送とコミュニケーション（Transports and communication）

<a id="lesson-09" name="lesson-09"></a>

## 9. JSONメッセージの型（JSON message types）

> 原題: `JSON message types` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/model-context-protocol-advanced-topics/296290)

### 概要

このレッスン「JSON message types」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「JSON message types」です。
- 章は「Transports and communication」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Transports and communication</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、VIDEO: 1件、IMG: 3件

- [details](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-10" name="lesson-10"></a>

## 10. STDIOトランスポート（The STDIO transport）

> 原題: `The STDIO transport` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/model-context-protocol-advanced-topics/296291)

### 概要

このレッスン「The STDIO transport」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「The STDIO transport」です。
- 章は「Transports and communication」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Transports and communication</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、VIDEO: 1件、IMG: 4件

- [details](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-11" name="lesson-11"></a>

## 11. StreamableHTTPトランスポート（The StreamableHTTP transport）

> 原題: `The StreamableHTTP transport` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/model-context-protocol-advanced-topics/296287)

### 概要

このレッスン「The StreamableHTTP transport」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「The StreamableHTTP transport」です。
- 章は「Transports and communication」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Transports and communication</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、VIDEO: 1件、IMG: 5件

- [details](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-12" name="lesson-12"></a>

## 12. StreamableHTTPの詳細（StreamableHTTP in depth）

> 原題: `StreamableHTTP in depth` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/model-context-protocol-advanced-topics/296286)

### 概要

このレッスン「StreamableHTTP in depth」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「StreamableHTTP in depth」です。
- 章は「Transports and communication」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Transports and communication</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、VIDEO: 1件、IMG: 4件

- [details](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-13" name="lesson-13"></a>

## 13. State と StreamableHTTP 転送（State and the StreamableHTTP transport）

> 原題: `State and the StreamableHTTP transport` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/model-context-protocol-advanced-topics/296285)

### 概要

このレッスン「State and the StreamableHTTP transport」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「State and the StreamableHTTP transport」です。
- 章は「Transports and communication」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Transports and communication</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 3件、VIDEO: 1件、IMG: 7件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1749747958%2F009_-_Stateless_HTTP_01.1749747958582.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1749747959%2F009_-_Stateless_HTTP_02.1749747959000.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1749747959%2F009_-_Stateless_HTTP_03.1749747959503.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1749747960%2F009_-_Stateless_HTTP_05.1749747960146.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1749747960%2F009_-_Stateless_HTTP_06.1749747960668.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1749747961%2F009_-_Stateless_HTTP_09.1749747961056.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1749747961%2F009_-_Stateless_HTTP_10.1749747961577.png)
- [transport-http.zip (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic/assets/1749756073/transport-http.zip)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

---

# 第4章 評価と次のステップ（Assessment and next steps）

<a id="lesson-14" name="lesson-14"></a>

## 14. MCP概念の評価（Assessment on MCP concepts）

> 原題: `Assessment on MCP concepts` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/model-context-protocol-advanced-topics/296301)

### 概要

このレッスン「Assessment on MCP concepts」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Assessment on MCP concepts」です。
- 章は「Assessment and next steps」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Assessment and next steps</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-15" name="lesson-15"></a>

## 15. 締めくくり（Wrapping up）

> 原題: `Wrapping up` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/model-context-protocol-advanced-topics/296350)

### 概要

このレッスン「Wrapping up」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Wrapping up」です。
- 章は「Assessment and next steps」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Assessment and next steps</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

VIDEO: 1件

- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

