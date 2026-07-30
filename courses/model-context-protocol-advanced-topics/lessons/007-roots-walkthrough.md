<!-- generated-from: https://anthropic.skilljar.com/model-context-protocol-advanced-topics/295839 -->
# Rootsのウォークスルー（Roots walkthrough）

> 原題: `Roots walkthrough`
> 講座: [Model Context Protocol：高度なトピック（Model Context Protocol: Advanced Topics）](../README.md)
> 章: コアMCP機能（Core MCP features）
> 出典: [Anthropic Academy](https://anthropic.skilljar.com/model-context-protocol-advanced-topics/295839)
> ローカル出典: `sources/catalog-2026-07-30.json`（Git管理対象外の作業用ファイル）
> 取得日: 2026-07-30

## 概要

このレッスンでは、Model Context Protocol (MCP) における「Roots」の機能のウォークスルーについて説明します。ユーザーがMCPサーバーにアクセスを許可したいファイルやフォルダをどのように指定し、それらをどのように利用するかを扱います。

### 重要ポイント

*   ユーザーは、MCPサーバーがアクセスを許可するファイルやフォルダを指示できます。
*   プログラムはCLI引数を受け取り、それらをアクセスを許可したいパスとして解釈します。
*   このパスのリストは、`mcp_client.py`の42行目で`MCPClient`に提供されます。
*   Rootsの機能には、オブジェクトの作成、コールバック、利用、アクセス、およびアクセス許可が含まれます。

### 詳しい解説

ユーザーは、MCPサーバーがアクセスを許可するファイルやフォルダを決定することが理想的です。このプログラムは、CLI引数を受け入れるように設定されており、これらはユーザーがアクセスを許可したいパスとして解釈されます。このパスのリストは、`mcp_client.py`の42行目で`MCPClient`に渡されます。

Rootsの機能は、ルートオブジェクトの作成、コールバックの処理、Rootsの利用、Rootsへのアクセス、およびアクセス許可の管理といった一連のプロセスを含みます。これにより、ユーザーは特定のコンテキストに対するアクセス制御を実装できます。

### コード例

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

### 確認問題

Q1. ユーザーがMCPサーバーにアクセスを許可したいファイルやフォルダをどのように指定しますか？
<details><summary>解答</summary>CLI引数として指定します。</details>

Q2. ユーザーが指定したパスのリストは、どのオブジェクトに提供されますか？
<details><summary>解答</summary>MCPClientに提供されます。</details>

## 利用可能な素材

A: 3件

- [details 1](https://anthropic.skilljar.com/#)
- [roots.zip (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic/assets/1749755968/roots.zip)

## 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
