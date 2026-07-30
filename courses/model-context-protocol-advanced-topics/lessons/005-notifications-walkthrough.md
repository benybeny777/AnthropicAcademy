<!-- generated-from: https://anthropic.skilljar.com/model-context-protocol-advanced-topics/291036 -->
# 通知のウォークスルー（Notifications walkthrough）

> 原題: `Notifications walkthrough`
> 講座: [Model Context Protocol：高度なトピック（Model Context Protocol: Advanced Topics）](../README.md)
> 章: コアMCP機能（Core MCP features）
> 出典: [Anthropic Academy](https://anthropic.skilljar.com/model-context-protocol-advanced-topics/291036)
> ローカル出典: `sources/catalog-2026-07-30.json`（Git管理対象外の作業用ファイル）
> 取得日: 2026-07-30

## 概要
このレッスンでは、Model Context Protocol (MCP) における通知（Notifications）の仕組みについて解説します。具体的には、Tool functionがどのようにContext引数を受け取り、ログや進捗をクライアントに報告する流れを説明します。

### 重要ポイント
* Tool functionは自動的に'Context'引数を受け取ります。
* Contextオブジェクトには、クライアントへのログ記録や進捗報告のためのメソッドが含まれています。
* ログや進捗はContextを通じてクライアントに報告されます。
* クライアント側でコールバックを定義し、適切な関数にそれらを渡すことで通知が実現されます。

### 詳しい解説
Tool functionが呼び出される際、その関数は自動的に'Context'オブジェクトを最後の引数として受け取ります。このContextオブジェクトには、処理のログ記録や進捗状況をクライアントに報告するためのメソッドが用意されています。

この仕組みを利用して、Tool function内で`ctx.info()`や`ctx.report_progress()`などのメソッドを呼び出すことで、処理の進行状況をクライアントに通知できます。クライアント側では、これらの通知を受け取るためのコールバックを定義し、適切な関数にそれらを渡すことで、通知の仕組みが機能します。

### コード例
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

### 確認問題
Q1. Tool functionが自動的に受け取る引数は何ですか？
<details><summary>解答</summary>Context</details>

Q2. Tool function内でクライアントに進捗を報告するために使用されるContextのメソッドにはどのようなものがありますか？
<details><summary>解答</summary>info()とreport_progress()</details>

## 利用可能な素材

A: 3件

- [details 1](https://anthropic.skilljar.com/#)
- [notifications.zip (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic/assets/1749755834/notifications.zip)

## 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
