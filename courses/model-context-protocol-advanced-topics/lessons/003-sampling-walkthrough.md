<!-- generated-from: https://anthropic.skilljar.com/model-context-protocol-advanced-topics/295172 -->
# サンプリングのウォークスルー（Sampling walkthrough）

> 原題: `Sampling walkthrough`
> 講座: [Model Context Protocol：高度なトピック（Model Context Protocol: Advanced Topics）](../README.md)
> 章: コアMCP機能（Core MCP features）
> 出典: [Anthropic Academy](https://anthropic.skilljar.com/model-context-protocol-advanced-topics/295172)
> ローカル出典: `sources/catalog-2026-07-30.json`（Git管理対象外の作業用ファイル）
> 取得日: 2026-07-30

## 概要
このレッスンでは、Model Context Protocol (MCP) のコア機能の一つであるサンプリングの動作を実演します。ツール呼び出し中に、言語モデルに送信したいメッセージをサーバー側で作成し、サンプリングコールバックを通じて結果を受け取るプロセスを説明します。

## 重要ポイント
*   ツール呼び出し中に `create_message()` メソッドを実行して、言語モデルに送信するメッセージを準備します。
*   サンプリングコールバック、メッセージ形式、生成されたテキストの返却、コールバックの接続、結果の取得といった一連の流れを理解します。
*   `SamplingMessage` を使用して、特定の役割（role）と内容（content）を持つメッセージを構築します。

## 詳しい解説
サンプリングのプロセスは、ツール呼び出しの文脈で行われます。サーバー側でツール呼び出しが発生した際に、`create_message()` メソッドを呼び出し、言語モデルに送信したいメッセージを渡します。このプロセスには、サンプリングコールバックの処理、メッセージの形式、生成されたテキストの返却、コールバックの接続、そして最終的な結果の取得が含まれます。具体的には、ユーザーからのプロンプトをまとめたメッセージを `SamplingMessage` として作成し、それをシステムに渡す流れを扱います。

この手順では、`summarize` ツールが呼び出された際に、その処理に関連するメッセージをどのようにモデルに渡すかを定義します。`create_message()` の呼び出しは、モデルとの対話におけるメッセージの送受信の仕組みを具体化し、生成されたテキストを適切に処理するための基盤を提供します。

## コード例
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

## 確認問題
Q1: ツール呼び出し中に言語モデルに送信したいメッセージをサーバー側で準備するために、どのメソッドを呼び出しますか？
<details><summary>解答</summary>`create_message()` メソッドを呼び出します。</details>

Q2: `SamplingMessage` を作成する際、`role` と `content` にはそれぞれどのような情報を含める必要がありますか？
<details><summary>解答</summary>`role` には "user" を、`content` にはテキスト内容を格納します。</details>

## 利用可能な素材

A: 3件

- [details 1](https://anthropic.skilljar.com/#)
- [sampling.zip (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic/assets/1749755739/sampling.zip)

## 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
