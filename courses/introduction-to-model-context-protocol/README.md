# Model Context Protocol入門（Introduction to Model Context Protocol）

[← 全講座一覧](../README.md)

> 原題: `Introduction to Model Context Protocol`

Anthropic Academy「Model Context Protocol入門（Introduction to Model Context Protocol）」を、取得できた原文の意味を保ちながら日本語の学習教材として再構成したものです。これはAnthropic公式の日本語訳ではありません。

**全レッスンをこの1ページにまとめています。** 上から順に読み進められます。

- レッスン数: 14
- 日本語へ再構成したレッスン: 0
- 取得本文が不足し、内容を明示できなかったレッスン: 14
- 出典講座: [Anthropic Academy](https://anthropic.skilljar.com/introduction-to-model-context-protocol)
- 取得日: 2026-07-30

## 目次

**第1章 はじめに（Introduction）**

1. [コースへようこそ（Welcome to the course）](#lesson-01)
2. [MCPの紹介（Introducing MCP）](#lesson-02)
3. [MCPクライアント（MCP clients）](#lesson-03)

**第2章 MCPサーバーの実践（Hands-on with MCP servers）**

4. [プロジェクトのセットアップ（Project setup）](#lesson-04)
5. [MCPによるツールの定義（Defining tools with MCP）](#lesson-05)
6. [サーバーインスペクター（The server inspector）](#lesson-06)
7. [コース満足度調査（Course satisfaction survey）](#lesson-07)

**第3章 MCPクライアントとの接続（Connecting with MCP clients）**

8. [クライアントの実装（Implementing a client）](#lesson-08)
9. [リソースの定義（Defining resources）](#lesson-09)
10. [リソースへのアクセス（Accessing resources）](#lesson-10)
11. [プロンプトの定義（Defining prompts）](#lesson-11)
12. [クライアントへのプロンプト（Prompts in the client）](#lesson-12)

**第4章 評価とまとめ（Assessment and wrap Up）**

13. [MCPの最終評価（Final assessment on MCP）](#lesson-13)
14. [MCPのレビュー（MCP review）](#lesson-14)

---

# 第1章 はじめに（Introduction）

<a id="lesson-01" name="lesson-01"></a>

## 1. コースへようこそ（Welcome to the course）

> 原題: `Welcome to the course` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/introduction-to-model-context-protocol/303756)

### 概要

このレッスン「Welcome to the course」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Welcome to the course」です。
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

A: 4件、VIDEO: 1件

- [https://docs.astral.sh/uv/](https://docs.astral.sh/uv/)
- [https://modelcontextprotocol.io/introduction](https://modelcontextprotocol.io/introduction)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-02" name="lesson-02"></a>

## 2. MCPの紹介（Introducing MCP）

> 原題: `Introducing MCP` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/introduction-to-model-context-protocol/296689)

### 概要

このレッスン「Introducing MCP」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Introducing MCP」です。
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

A: 2件、IMG: 5件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1749849216%2F09_-_001_-_Introducing_MCP_01.1749849216723.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1749849217%2F09_-_001_-_Introducing_MCP_03.1749849217761.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1749849218%2F09_-_001_-_Introducing_MCP_05.1749849218279.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1749849219%2F09_-_001_-_Introducing_MCP_08.1749849219623.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1749849221%2F09_-_001_-_Introducing_MCP_10.1749849221341.png)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-03" name="lesson-03"></a>

## 3. MCPクライアント（MCP clients）

> 原題: `MCP clients` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/introduction-to-model-context-protocol/296690)

### 概要

このレッスン「MCP clients」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「MCP clients」です。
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

A: 2件、VIDEO: 1件、IMG: 5件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1749849223%2F09_-_002_-_MCP_Clients_01.1749849223245.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1749849224%2F09_-_002_-_MCP_Clients_03.1749849223875.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1749849224%2F09_-_002_-_MCP_Clients_05.1749849224367.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1749849225%2F09_-_002_-_MCP_Clients_07.1749849224854.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1749849232%2F09_-_002_-_MCP_Clients_19.1749849231568.png)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

---

# 第2章 MCPサーバーの実践（Hands-on with MCP servers）

<a id="lesson-04" name="lesson-04"></a>

## 4. プロジェクトのセットアップ（Project setup）

> 原題: `Project setup` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/introduction-to-model-context-protocol/296694)

### 概要

このレッスン「Project setup」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Project setup」です。
- 章は「Hands-on with MCP servers」です。
- 出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Hands-on with MCP servers</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。</details>

### 利用可能な素材

A: 4件

- [details 2](https://anthropic.skilljar.com/#)
- [cli_project.zip (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic/assets/1773092562/cli_project.zip)
- [cli_project_COMPLETE.zip (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic/assets/1773092584/cli_project_COMPLETE.zip)

### 翻訳・要約できなかった箇所

- 出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。内容は推測で補っていません。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/introduction-to-model-context-protocol/296694)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/introduction-to-model-context-protocol/296694)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/introduction-to-model-context-protocol/296694)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/introduction-to-model-context-protocol/296694)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/introduction-to-model-context-protocol/296694)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/introduction-to-model-context-protocol/296694)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/introduction-to-model-context-protocol/296694)。

[↑ 目次へ戻る](#目次)

<a id="lesson-05" name="lesson-05"></a>

## 5. MCPによるツールの定義（Defining tools with MCP）

> 原題: `Defining tools with MCP` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/introduction-to-model-context-protocol/296697)

### 概要

このレッスン「Defining tools with MCP」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Defining tools with MCP」です。
- 章は「Hands-on with MCP servers」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Hands-on with MCP servers</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、VIDEO: 1件、IMG: 1件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1749849221%2F09_-_004_-_Defining_Tools_with_MCP_00.1749849221750.png)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-06" name="lesson-06"></a>

## 6. サーバーインスペクター（The server inspector）

> 原題: `The server inspector` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/introduction-to-model-context-protocol/296693)

### 概要

このレッスン「The server inspector」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「The server inspector」です。
- 章は「Hands-on with MCP servers」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Hands-on with MCP servers</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、IMG: 1件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1749849212%2F09_-_005_-_The_Server_Inspector_10.1749849212534.png)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-07" name="lesson-07"></a>

## 7. コース満足度調査（Course satisfaction survey）

> 原題: `Course satisfaction survey` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/introduction-to-model-context-protocol/297281)

### 概要

このレッスン「Course satisfaction survey」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Course satisfaction survey」です。
- 章は「Hands-on with MCP servers」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Hands-on with MCP servers</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

---

# 第3章 MCPクライアントとの接続（Connecting with MCP clients）

<a id="lesson-08" name="lesson-08"></a>

## 8. クライアントの実装（Implementing a client）

> 原題: `Implementing a client` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/introduction-to-model-context-protocol/296696)

### 概要

このレッスン「Implementing a client」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Implementing a client」です。
- 章は「Connecting with MCP clients」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Connecting with MCP clients</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、IMG: 3件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1749849285%2F09_-_006_-_Implementing_a_Client_01.1749849285296.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1749849286%2F09_-_006_-_Implementing_a_Client_02.1749849285884.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1749849286%2F09_-_006_-_Implementing_a_Client_06.1749849286672.png)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-09" name="lesson-09"></a>

## 9. リソースの定義（Defining resources）

> 原題: `Defining resources` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/introduction-to-model-context-protocol/296699)

### 概要

このレッスン「Defining resources」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Defining resources」です。
- 章は「Connecting with MCP clients」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Connecting with MCP clients</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、IMG: 6件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1749849287%2F09_-_007_-_Defining_Resources_01.1749849287240.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1749849287%2F09_-_007_-_Defining_Resources_02.1749849287776.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1749849288%2F09_-_007_-_Defining_Resources_05.1749849288268.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1749849289%2F09_-_007_-_Defining_Resources_06.1749849288783.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1749849289%2F09_-_007_-_Defining_Resources_07.1749849289476.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1749849290%2F09_-_007_-_Defining_Resources_18.1749849290021.png)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-10" name="lesson-10"></a>

## 10. リソースへのアクセス（Accessing resources）

> 原題: `Accessing resources` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/introduction-to-model-context-protocol/296695)

### 概要

このレッスン「Accessing resources」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Accessing resources」です。
- 章は「Connecting with MCP clients」です。
- 出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Connecting with MCP clients</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。</details>

### 利用可能な素材

A: 2件、IMG: 1件

- [details](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。内容は推測で補っていません。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/introduction-to-model-context-protocol/296695)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/introduction-to-model-context-protocol/296695)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/introduction-to-model-context-protocol/296695)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/introduction-to-model-context-protocol/296695)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/introduction-to-model-context-protocol/296695)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/introduction-to-model-context-protocol/296695)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/introduction-to-model-context-protocol/296695)。

[↑ 目次へ戻る](#目次)

<a id="lesson-11" name="lesson-11"></a>

## 11. プロンプトの定義（Defining prompts）

> 原題: `Defining prompts` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/introduction-to-model-context-protocol/296698)

### 概要

このレッスン「Defining prompts」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Defining prompts」です。
- 章は「Connecting with MCP clients」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Connecting with MCP clients</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、IMG: 3件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1749849287%2F09_-_009_-_Defining_Prompts_00.1749849286857.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1749849289%2F09_-_009_-_Defining_Prompts_07.1749849288094.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1749849289%2F09_-_009_-_Defining_Prompts_18.1749849289799.png)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-12" name="lesson-12"></a>

## 12. クライアントへのプロンプト（Prompts in the client）

> 原題: `Prompts in the client` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/introduction-to-model-context-protocol/296692)

### 概要

このレッスン「Prompts in the client」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Prompts in the client」です。
- 章は「Connecting with MCP clients」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Connecting with MCP clients</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、VIDEO: 1件、IMG: 2件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1751999840%2F011_-_Prompts_in_the_Client_11.1751999840520.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1751999841%2F011_-_Prompts_in_the_Client_17.1751999841663.png)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

---

# 第4章 評価とまとめ（Assessment and wrap Up）

<a id="lesson-13" name="lesson-13"></a>

## 13. MCPの最終評価（Final assessment on MCP）

> 原題: `Final assessment on MCP` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/introduction-to-model-context-protocol/297196)

### 概要

このレッスン「Final assessment on MCP」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Final assessment on MCP」です。
- 章は「Assessment and wrap Up」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Assessment and wrap Up</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-14" name="lesson-14"></a>

## 14. MCPのレビュー（MCP review）

> 原題: `MCP review` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/introduction-to-model-context-protocol/296691)

### 概要

このレッスン「MCP review」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「MCP review」です。
- 章は「Assessment and wrap Up」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Assessment and wrap Up</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、IMG: 1件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1749849326%2F09_-_011_-_MCP_Review_00.1749849326738.png)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

