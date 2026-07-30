# Claude APIによる開発（Building with the Claude API）

[← 全講座一覧](../README.md)

> 原題: `Building with the Claude API`

Anthropic Academy「Claude APIによる開発（Building with the Claude API）」を、取得できた原文の意味を保ちながら日本語の学習教材として再構成したものです。これはAnthropic公式の日本語訳ではありません。

**全レッスンをこの1ページにまとめています。** 上から順に読み進められます。

- レッスン数: 85
- 日本語へ再構成したレッスン: 1
- 取得本文が不足し、内容を明示できなかったレッスン: 84
- 出典講座: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api)
- 取得日: 2026-07-30

## 目次

**第1章 はじめに（Introduction）**

1. [コースへようこそ（Welcome to the course）](#lesson-01)

**第2章 Anthropicの概要（Anthropic overview）**

2. [Claudeモデルの概要（Overview of Claude models）](#lesson-02)

**第3章 APIによるClaudeへのアクセス（Accessing Claude with the API）**

3. [APIへのアクセス（Accessing the API）](#lesson-03)
4. [APIキーの取得（Getting an API key）](#lesson-04)
5. [リクエストの送信（Making a request）](#lesson-05)
6. [マルチターン会話（Multi-Turn conversations）](#lesson-06)
7. [チャット演習（Chat exercise）](#lesson-07)
8. [システムプロンプト（System prompts）](#lesson-08)
9. [システムプロンプトの演習（System prompts exercise）](#lesson-09)
10. [温度（Temperature）](#lesson-10)
11. [コース満足度調査（Course satisfaction survey）](#lesson-11)
12. [レスポンスストリーミング（Response streaming）](#lesson-12)
13. [構造化データ（Structured data）](#lesson-13)
14. [構造化データの演習（Structured data exercise）](#lesson-14)
15. [APIでClaudeにアクセスするクイズ（Quiz on accessing Claude with the API）](#lesson-15)

**第4章 プロンプト評価（Prompt evaluation）**

16. [プロンプト評価（Prompt evaluation）](#lesson-16)
17. [典型的な評価ワークフロー（A typical eval workflow）](#lesson-17)
18. [テストデータセットの生成（Generating test datasets）](#lesson-18)
19. [評価の実行（Running the eval）](#lesson-19)
20. [モデルベースの評価（Model based grading）](#lesson-20)
21. [コードベースの評価（Code based grading）](#lesson-21)
22. [プロンプト評価の演習（Exercise on prompt evals）](#lesson-22)
23. [プロンプト評価のクイズ（Quiz on prompt evaluation）](#lesson-23)

**第5章 プロンプトエンジニアリングのテクニック（Prompt engineering techniques）**

24. [プロンプトエンジニアリング（Prompt engineering）](#lesson-24)
25. [明確かつ直接的に伝える（Being clear and direct）](#lesson-25)
26. [具体的に伝える（Being specific）](#lesson-26)
27. [XMLタグによる構造化（Structure with XML tags）](#lesson-27)
28. [例の提供（Providing examples）](#lesson-28)
29. [プロンプティングの演習（Exercise on prompting）](#lesson-29)
30. [プロンプトエンジニアリングのテクニックに関するクイズ（Quiz on prompt engineering techniques）](#lesson-30)

**第6章 Claudeを使ったツールの使用（Tool use with Claude）**

31. [ツール利用の紹介（Introducing tool use）](#lesson-31)
32. [プロジェクトの概要（Project overview）](#lesson-32)
33. [ツール関数（Tool functions）](#lesson-33)
34. [ツールスキーマ（Tool schemas）](#lesson-34)
35. [メッセージブロックの処理（Handling message blocks）](#lesson-35)
36. [ツール結果の送信（Sending tool results）](#lesson-36)
37. [ツールを使ったマルチターン会話（Multi-turn conversations with tools）](#lesson-37)
38. [複数ターンの実装（Implementing multiple turns）](#lesson-38)
39. [複数のツールを使用する（Using multiple tools）](#lesson-39)
40. [きめ細かなツール呼び出し（Fine grained tool calling）](#lesson-40)
41. [テキスト編集ツール（The text edit tool）](#lesson-41)
42. [ウェブ検索ツール（The web search tool）](#lesson-42)
43. [Claudeを使ったツール利用のクイズ（Quiz on tool use with Claude）](#lesson-43)

**第7章 RAGとエージェント検索（RAG and Agentic Search）**

44. [RAGの紹介（Introducing Retrieval Augmented Generation）](#lesson-44)
45. [テキストチャンキング戦略（Text chunking strategies）](#lesson-45)
46. [テキスト埋め込み（Text embeddings）](#lesson-46)
47. [RAGの完全な流れ（The full RAG flow）](#lesson-47)
48. [RAGフローの実装（Implementing the RAG flow）](#lesson-48)
49. [BM25語彙検索（BM25 lexical search）](#lesson-49)
50. [マルチインデックスRAGパイプライン（A Multi-Index RAG pipeline）](#lesson-50)

**第8章 Claudeの機能（Features of Claude）**

51. [拡張思考（Extended thinking）](#lesson-51)
52. [画像サポート（Image support）](#lesson-52)
53. [PDFサポート（PDF support）](#lesson-53)
54. [引用（Citations）](#lesson-54)
55. [プロンプトのキャッシュ（Prompt caching）](#lesson-55)
56. [プロンプトキャッシュのルール（Rules of prompt caching）](#lesson-56)
57. [プロンプトキャッシュの実行（Prompt caching in action）](#lesson-57)
58. [コード実行とFiles API（Code execution and the Files API）](#lesson-58)
59. [Claudeの機能に関するクイズ（Quiz on features of Claude）](#lesson-59)

**第9章 モデルコンテキストプロトコル（Model Context Protocol）**

60. [MCPの紹介（Introducing MCP）](#lesson-60)
61. [MCPクライアント（MCP clients）](#lesson-61)
62. [プロジェクトのセットアップ（Project setup）](#lesson-62)
63. [MCPによるツールの定義（Defining tools with MCP）](#lesson-63)
64. [サーバーインスペクター（The server inspector）](#lesson-64)
65. [クライアントの実装（Implementing a client）](#lesson-65)
66. [リソースの定義（Defining resources）](#lesson-66)
67. [リソースへのアクセス（Accessing resources）](#lesson-67)
68. [プロンプトの定義（Defining prompts）](#lesson-68)
69. [クライアントへのプロンプト（Prompts in the client）](#lesson-69)
70. [MCPのレビュー（MCP review）](#lesson-70)
71. [Model Context Protocolのクイズ（Quiz on Model Context Protocol）](#lesson-71)

**第10章 Anthropicアプリ - Claude Codeとコンピューター利用（Anthropic apps - Claude Code and computer use）**

72. [Anthropicアプリ（Anthropic apps）](#lesson-72)
73. [Claude Codeのセットアップ（Claude Code setup）](#lesson-73)
74. [Claude Codeの実践（Claude Code in action）](#lesson-74)
75. [MCPサーバーによる拡張（Enhancements with MCP servers）](#lesson-75)

**第11章 エージェントとワークフロー（Agents and workflows）**

76. [エージェントとワークフロー（Agents and workflows）](#lesson-76)
77. [並列化ワークフロー（Parallelization workflows）](#lesson-77)
78. [ワークフローの連鎖（Chaining workflows）](#lesson-78)
79. [ワークフローのルーティング（Routing workflows）](#lesson-79)
80. [エージェントとツール（Agents and tools）](#lesson-80)
81. [環境の検査（Environment inspection）](#lesson-81)
82. [ワークフローとエージェント（Workflows vs agents）](#lesson-82)
83. [エージェントとワークフローのクイズ（Quiz on Agents and Workflows）](#lesson-83)

**第12章 最終評価（Final assessment）**

84. [最終評価（Final Assessment）](#lesson-84)

**第13章 締めくくり！（Wrapping up!）**

85. [コースまとめ（Course Wrap Up）](#lesson-85)

---

# 第1章 はじめに（Introduction）

<a id="lesson-01" name="lesson-01"></a>

## 1. コースへようこそ（Welcome to the course）

> 原題: `Welcome to the course` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287818)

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

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

---

# 第2章 Anthropicの概要（Anthropic overview）

<a id="lesson-02" name="lesson-02"></a>

## 2. Claudeモデルの概要（Overview of Claude models）

> 原題: `Overview of Claude models` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287722)

### 概要

このレッスン「Overview of Claude models」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Overview of Claude models」です。
- 章は「Anthropic overview」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Anthropic overview</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

---

# 第3章 APIによるClaudeへのアクセス（Accessing Claude with the API）

<a id="lesson-03" name="lesson-03"></a>

## 3. APIへのアクセス（Accessing the API）

> 原題: `Accessing the API` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287726)

### 概要

このレッスン「Accessing the API」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Accessing the API」です。
- 章は「Accessing Claude with the API」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Accessing Claude with the API</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、IMG: 10件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623274%2F03_-_001_-_Accessing_the_API_01.1748623274598.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623275%2F03_-_001_-_Accessing_the_API_03.1748623275310.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623276%2F03_-_001_-_Accessing_the_API_05.1748623276722.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623277%2F03_-_001_-_Accessing_the_API_08.1748623277503.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623278%2F03_-_001_-_Accessing_the_API_10.1748623278148.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623278%2F03_-_001_-_Accessing_the_API_11.1748623278717.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623279%2F03_-_001_-_Accessing_the_API_13.1748623279317.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623280%2F03_-_001_-_Accessing_the_API_15.1748623279963.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623281%2F03_-_001_-_Accessing_the_API_17.1748623281653.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623282%2F03_-_001_-_Accessing_the_API_19.1748623282180.png)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-04" name="lesson-04"></a>

## 4. APIキーの取得（Getting an API key）

> 原題: `Getting an API key` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/296766)

### 概要
このレッスンでは、Anthropic APIを利用するために必要なAPIキーの取得手順について説明します。

### 重要ポイント
* APIキーはAnthropic APIへのリクエストを行うために必要です。
* APIキーはAnthropic API Consoleから生成します。
* キーを作成する際、ワークスペースとキーの名前を設定する必要があります。
* 生成されたAPIキーは一度しか表示されないため、必ずコピーして保存してください。

### 詳しい解説
Anthropic APIへのリクエストを行うためには、秘密のAPIキーが必要です。このガイドでは、そのAPIキーを作成する手順を説明します。まず、ブラウザでAnthropic API Consoleにアクセスし、アカウントにログインします。次に、ダッシュボードページの上部右側にある「Get API Keys」ボタンをクリックします。

続いて、「Create Key」ボタンをクリックしてキーの作成プロセスに進みます。キーを作成する際には、ワークスペースとして「Default」を選択し、キーを識別するための名前を入力します。この名前は、生成されたキーを識別するのに役立ちます。例えば、「Anthropic Course」といった名前を使用します。

### コード例
このレッスンにコード例はありません。

### 確認問題
Q1. APIキーを取得するために最初にアクセスすべき場所はどこですか？
<details><summary>解答</summary>https://console.anthropic.com/</summary>
</details>


Q2. APIキーを作成する際、キーの名前としてどのような名前を使用することが推奨されていますか？
<details><summary>解答</summary>Anthropic Course</summary>
</details>


### 利用可能な素材

A: 1件、IMG: 4件

- [https://console.anthropic.com/](https://console.anthropic.com/)
- [IMG](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-05" name="lesson-05"></a>

## 5. リクエストの送信（Making a request）

> 原題: `Making a request` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287725)

### 概要

このレッスン「Making a request」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Making a request」です。
- 章は「Accessing Claude with the API」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Accessing Claude with the API</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-06" name="lesson-06"></a>

## 6. マルチターン会話（Multi-Turn conversations）

> 原題: `Multi-Turn conversations` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287735)

### 概要

このレッスン「Multi-Turn conversations」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Multi-Turn conversations」です。
- 章は「Accessing Claude with the API」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Accessing Claude with the API</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-07" name="lesson-07"></a>

## 7. チャット演習（Chat exercise）

> 原題: `Chat exercise` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287727)

### 概要

このレッスン「Chat exercise」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Chat exercise」です。
- 章は「Accessing Claude with the API」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Accessing Claude with the API</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-08" name="lesson-08"></a>

## 8. システムプロンプト（System prompts）

> 原題: `System prompts` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287733)

### 概要

このレッスン「System prompts」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「System prompts」です。
- 章は「Accessing Claude with the API」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Accessing Claude with the API</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-09" name="lesson-09"></a>

## 9. システムプロンプトの演習（System prompts exercise）

> 原題: `System prompts exercise` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287724)

### 概要

このレッスン「System prompts exercise」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「System prompts exercise」です。
- 章は「Accessing Claude with the API」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Accessing Claude with the API</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

VIDEO: 1件

- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-10" name="lesson-10"></a>

## 10. 温度（Temperature）

> 原題: `Temperature` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287728)

### 概要

このレッスン「Temperature」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Temperature」です。
- 章は「Accessing Claude with the API」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Accessing Claude with the API</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

VIDEO: 1件

- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-11" name="lesson-11"></a>

## 11. コース満足度調査（Course satisfaction survey）

> 原題: `Course satisfaction survey` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/297284)

### 概要

このレッスン「Course satisfaction survey」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Course satisfaction survey」です。
- 章は「Accessing Claude with the API」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Accessing Claude with the API</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-12" name="lesson-12"></a>

## 12. レスポンスストリーミング（Response streaming）

> 原題: `Response streaming` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287734)

### 概要

このレッスン「Response streaming」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Response streaming」です。
- 章は「Accessing Claude with the API」です。
- 出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Accessing Claude with the API</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。内容は推測で補っていません。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287734)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287734)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287734)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287734)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287734)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287734)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287734)。

[↑ 目次へ戻る](#目次)

<a id="lesson-13" name="lesson-13"></a>

## 13. 構造化データ（Structured data）

> 原題: `Structured data` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287732)

### 概要

このレッスン「Structured data」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Structured data」です。
- 章は「Accessing Claude with the API」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Accessing Claude with the API</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、IMG: 2件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623326%2F03_-_011_-_Structured_Data_02.1748623325858.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623327%2F03_-_011_-_Structured_Data_15.1748623326804.png)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-14" name="lesson-14"></a>

## 14. 構造化データの演習（Structured data exercise）

> 原題: `Structured data exercise` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287729)

### 概要

このレッスン「Structured data exercise」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Structured data exercise」です。
- 章は「Accessing Claude with the API」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Accessing Claude with the API</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-15" name="lesson-15"></a>

## 15. APIでClaudeにアクセスするクイズ（Quiz on accessing Claude with the API）

> 原題: `Quiz on accessing Claude with the API` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/289117)

### 概要

このレッスン「Quiz on accessing Claude with the API」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Quiz on accessing Claude with the API」です。
- 章は「Accessing Claude with the API」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Accessing Claude with the API</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

---

# 第4章 プロンプト評価（Prompt evaluation）

<a id="lesson-16" name="lesson-16"></a>

## 16. プロンプト評価（Prompt evaluation）

> 原題: `Prompt evaluation` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287731)

### 概要

このレッスン「Prompt evaluation」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Prompt evaluation」です。
- 章は「Prompt evaluation」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Prompt evaluation</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、IMG: 2件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623381%2F04_-_001_-_Prompt_Evaluation_00.1748623381094.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623382%2F04_-_001_-_Prompt_Evaluation_10.1748623382207.png)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-17" name="lesson-17"></a>

## 17. 典型的な評価ワークフロー（A typical eval workflow）

> 原題: `A typical eval workflow` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287736)

### 概要

このレッスン「A typical eval workflow」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「A typical eval workflow」です。
- 章は「Prompt evaluation」です。
- 出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Prompt evaluation</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。内容は推測で補っていません。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287736)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287736)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287736)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287736)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287736)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287736)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287736)。

[↑ 目次へ戻る](#目次)

<a id="lesson-18" name="lesson-18"></a>

## 18. テストデータセットの生成（Generating test datasets）

> 原題: `Generating test datasets` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287739)

### 概要

このレッスン「Generating test datasets」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Generating test datasets」です。
- 章は「Prompt evaluation」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Prompt evaluation</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-19" name="lesson-19"></a>

## 19. 評価の実行（Running the eval）

> 原題: `Running the eval` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287743)

### 概要

このレッスン「Running the eval」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Running the eval」です。
- 章は「Prompt evaluation」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Prompt evaluation</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-20" name="lesson-20"></a>

## 20. モデルベースの評価（Model based grading）

> 原題: `Model based grading` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287742)

### 概要

このレッスン「Model based grading」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Model based grading」です。
- 章は「Prompt evaluation」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Prompt evaluation</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

VIDEO: 1件

- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-21" name="lesson-21"></a>

## 21. コードベースの評価（Code based grading）

> 原題: `Code based grading` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287737)

### 概要

このレッスン「Code based grading」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Code based grading」です。
- 章は「Prompt evaluation」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Prompt evaluation</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 3件、VIDEO: 1件、IMG: 2件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623444%2F04_-_006_-_Code_Based_Grading_00.1748623444116.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623445%2F04_-_006_-_Code_Based_Grading_02.1748623445106.png)
- [001_prompt_evals_fns.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic/assets/1762977673/001_prompt_evals_fns.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-22" name="lesson-22"></a>

## 22. プロンプト評価の演習（Exercise on prompt evals）

> 原題: `Exercise on prompt evals` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287738)

### 概要

このレッスン「Exercise on prompt evals」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Exercise on prompt evals」です。
- 章は「Prompt evaluation」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Prompt evaluation</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

VIDEO: 1件

- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-23" name="lesson-23"></a>

## 23. プロンプト評価のクイズ（Quiz on prompt evaluation）

> 原題: `Quiz on prompt evaluation` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/289118)

### 概要

このレッスン「Quiz on prompt evaluation」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Quiz on prompt evaluation」です。
- 章は「Prompt evaluation」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Prompt evaluation</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

---

# 第5章 プロンプトエンジニアリングのテクニック（Prompt engineering techniques）

<a id="lesson-24" name="lesson-24"></a>

## 24. プロンプトエンジニアリング（Prompt engineering）

> 原題: `Prompt engineering` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287745)

### 概要

このレッスン「Prompt engineering」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Prompt engineering」です。
- 章は「Prompt engineering techniques」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Prompt engineering techniques</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

VIDEO: 1件

- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-25" name="lesson-25"></a>

## 25. 明確かつ直接的に伝える（Being clear and direct）

> 原題: `Being clear and direct` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287744)

### 概要

このレッスン「Being clear and direct」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Being clear and direct」です。
- 章は「Prompt engineering techniques」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Prompt engineering techniques</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、IMG: 1件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623557%2F05_-_002_-_Being_Clear_and_Direct_02.1748623557175.png)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-26" name="lesson-26"></a>

## 26. 具体的に伝える（Being specific）

> 原題: `Being specific` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287740)

### 概要

このレッスン「Being specific」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Being specific」です。
- 章は「Prompt engineering techniques」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Prompt engineering techniques</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

VIDEO: 1件

- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-27" name="lesson-27"></a>

## 27. XMLタグによる構造化（Structure with XML tags）

> 原題: `Structure with XML tags` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287741)

### 概要

このレッスン「Structure with XML tags」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Structure with XML tags」です。
- 章は「Prompt engineering techniques」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Prompt engineering techniques</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

VIDEO: 1件

- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-28" name="lesson-28"></a>

## 28. 例の提供（Providing examples）

> 原題: `Providing examples` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287746)

### 概要

このレッスン「Providing examples」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Providing examples」です。
- 章は「Prompt engineering techniques」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Prompt engineering techniques</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

VIDEO: 1件

- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-29" name="lesson-29"></a>

## 29. プロンプティングの演習（Exercise on prompting）

> 原題: `Exercise on prompting` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287748)

### 概要

このレッスン「Exercise on prompting」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Exercise on prompting」です。
- 章は「Prompt engineering techniques」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Prompt engineering techniques</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

VIDEO: 1件

- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-30" name="lesson-30"></a>

## 30. プロンプトエンジニアリングのテクニックに関するクイズ（Quiz on prompt engineering techniques）

> 原題: `Quiz on prompt engineering techniques` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/289121)

### 概要

このレッスン「Quiz on prompt engineering techniques」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Quiz on prompt engineering techniques」です。
- 章は「Prompt engineering techniques」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Prompt engineering techniques</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

---

# 第6章 Claudeを使ったツールの使用（Tool use with Claude）

<a id="lesson-31" name="lesson-31"></a>

## 31. ツール利用の紹介（Introducing tool use）

> 原題: `Introducing tool use` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287747)

### 概要

このレッスン「Introducing tool use」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Introducing tool use」です。
- 章は「Tool use with Claude」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Tool use with Claude</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

VIDEO: 1件

- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-32" name="lesson-32"></a>

## 32. プロジェクトの概要（Project overview）

> 原題: `Project overview` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287751)

### 概要

このレッスン「Project overview」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Project overview」です。
- 章は「Tool use with Claude」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Tool use with Claude</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、IMG: 2件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623630%2F06_-_002_-_Project_Overview_00.1748623629884.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623630%2F06_-_002_-_Project_Overview_17.1748623630589.png)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-33" name="lesson-33"></a>

## 33. ツール関数（Tool functions）

> 原題: `Tool functions` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287756)

### 概要

このレッスン「Tool functions」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Tool functions」です。
- 章は「Tool use with Claude」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Tool use with Claude</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 3件、IMG: 2件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623640%2F06_-_003_-_Tool_Functions_00.1748623639986.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623641%2F06_-_003_-_Tool_Functions_06.1748623640850.png)
- [001_tools.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic/assets/1762978090/001_tools.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-34" name="lesson-34"></a>

## 34. ツールスキーマ（Tool schemas）

> 原題: `Tool schemas` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287753)

### 概要

このレッスン「Tool schemas」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Tool schemas」です。
- 章は「Tool use with Claude」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Tool use with Claude</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、IMG: 3件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623699%2F06_-_004_-_Tool_Schemas_01.1748623699583.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623701%2F06_-_004_-_Tool_Schemas_02.1748623700746.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623702%2F06_-_004_-_Tool_Schemas_13.1748623701923.png)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-35" name="lesson-35"></a>

## 35. メッセージブロックの処理（Handling message blocks）

> 原題: `Handling message blocks` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287757)

### 概要

このレッスン「Handling message blocks」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Handling message blocks」です。
- 章は「Tool use with Claude」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Tool use with Claude</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、IMG: 2件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623695%2F06_-_005_-_Handling_Message_Blocks_07.1748623695372.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623696%2F06_-_005_-_Handling_Message_Blocks_15.1748623696291.png)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-36" name="lesson-36"></a>

## 36. ツール結果の送信（Sending tool results）

> 原題: `Sending tool results` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287752)

### 概要

このレッスン「Sending tool results」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Sending tool results」です。
- 章は「Tool use with Claude」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Tool use with Claude</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-37" name="lesson-37"></a>

## 37. ツールを使ったマルチターン会話（Multi-turn conversations with tools）

> 原題: `Multi-turn conversations with tools` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287750)

### 概要

このレッスン「Multi-turn conversations with tools」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Multi-turn conversations with tools」です。
- 章は「Tool use with Claude」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Tool use with Claude</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 3件、IMG: 3件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623702%2F06_-_007_-_Multi-Turn_Conversations_with_Tools_02.1748623702753.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623703%2F06_-_007_-_Multi-Turn_Conversations_with_Tools_03.1748623703654.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623704%2F06_-_007_-_Multi-Turn_Conversations_with_Tools_05.1748623704383.png)
- [001_tools_007.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic/assets/1762978180/001_tools_007.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-38" name="lesson-38"></a>

## 38. 複数ターンの実装（Implementing multiple turns）

> 原題: `Implementing multiple turns` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287758)

### 概要

このレッスン「Implementing multiple turns」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Implementing multiple turns」です。
- 章は「Tool use with Claude」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Tool use with Claude</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

VIDEO: 1件

- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-39" name="lesson-39"></a>

## 39. 複数のツールを使用する（Using multiple tools）

> 原題: `Using multiple tools` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287749)

### 概要

このレッスン「Using multiple tools」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Using multiple tools」です。
- 章は「Tool use with Claude」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Tool use with Claude</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 3件、IMG: 3件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623759%2F06_-_009_-_Using_Multiple_Tools_00.1748623759640.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623760%2F06_-_009_-_Using_Multiple_Tools_15.1748623760531.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623761%2F06_-_009_-_Using_Multiple_Tools_18.1748623761688.png)
- [001_tools_009.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic/assets/1762978354/001_tools_009.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-40" name="lesson-40"></a>

## 40. きめ細かなツール呼び出し（Fine grained tool calling）

> 原題: `Fine grained tool calling` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/313160)

### 概要

このレッスン「Fine grained tool calling」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Fine grained tool calling」です。
- 章は「Tool use with Claude」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Tool use with Claude</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 4件、VIDEO: 1件、IMG: 6件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1752775508%2F06_-_011.1_-_Fine_Grained_Tool_Calling_01.1752775507859.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1752775508%2F06_-_011.1_-_Fine_Grained_Tool_Calling_02.1752775508676.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1752775509%2F06_-_011.1_-_Fine_Grained_Tool_Calling_08.1752775509598.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1752775510%2F06_-_011.1_-_Fine_Grained_Tool_Calling_10.1752775510417.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1752775511%2F06_-_011.1_-_Fine_Grained_Tool_Calling_11.1752775511555.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1752775512%2F06_-_011.1_-_Fine_Grained_Tool_Calling_13.1752775512126.png)
- [003_tool_streaming.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic/assets/1762979649/003_tool_streaming.ipynb)
- [003_tool_streaming_completed.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic/assets/1762979649/003_tool_streaming_completed.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-41" name="lesson-41"></a>

## 41. テキスト編集ツール（The text edit tool）

> 原題: `The text edit tool` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287760)

### 概要

このレッスン「The text edit tool」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「The text edit tool」です。
- 章は「Tool use with Claude」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Tool use with Claude</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 4件、VIDEO: 1件、IMG: 3件

- [https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/text-editor-tool](https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/text-editor-tool)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623830%2F06_-_012_-_The_Text_Edit_Tool_00.1748623830120.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623831%2F06_-_012_-_The_Text_Edit_Tool_04.1748623831083.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623832%2F06_-_012_-_The_Text_Edit_Tool_12.1748623832064.png)
- [005_text_editor_tool.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic/assets/1762979892/005_text_editor_tool.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-42" name="lesson-42"></a>

## 42. ウェブ検索ツール（The web search tool）

> 原題: `The web search tool` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287755)

### 概要

このレッスン「The web search tool」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「The web search tool」です。
- 章は「Tool use with Claude」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Tool use with Claude</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 5件、IMG: 4件

- [https://console.anthropic.com/settings/privacy](https://console.anthropic.com/settings/privacy)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623824%2F06_-_013_-_The_Web_Search_Tool_00.1748623823785.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623825%2F06_-_013_-_The_Web_Search_Tool_07.1748623824808.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623825%2F06_-_013_-_The_Web_Search_Tool_13.1748623825691.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748623826%2F06_-_013_-_The_Web_Search_Tool_17.1748623826456.png)
- [006_web_search.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic/assets/1762980062/006_web_search.ipynb)
- [006_web_search_complete.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic/assets/1762980063/006_web_search_complete.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-43" name="lesson-43"></a>

## 43. Claudeを使ったツール利用のクイズ（Quiz on tool use with Claude）

> 原題: `Quiz on tool use with Claude` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/289122)

### 概要

このレッスン「Quiz on tool use with Claude」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Quiz on tool use with Claude」です。
- 章は「Tool use with Claude」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Tool use with Claude</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

---

# 第7章 RAGとエージェント検索（RAG and Agentic Search）

<a id="lesson-44" name="lesson-44"></a>

## 44. RAGの紹介（Introducing Retrieval Augmented Generation）

> 原題: `Introducing Retrieval Augmented Generation` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287763)

### 概要

このレッスン「Introducing Retrieval Augmented Generation」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Introducing Retrieval Augmented Generation」です。
- 章は「RAG and Agentic Search」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>RAG and Agentic Search</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、IMG: 4件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542174%2F07_-_001_-_Introducing_Retrieval_Augmented_Generation_01.1748542174442.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542175%2F07_-_001_-_Introducing_Retrieval_Augmented_Generation_05.1748542174970.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542175%2F07_-_001_-_Introducing_Retrieval_Augmented_Generation_08.1748542175384.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542175%2F07_-_001_-_Introducing_Retrieval_Augmented_Generation_09.1748542175794.jpg)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-45" name="lesson-45"></a>

## 45. テキストチャンキング戦略（Text chunking strategies）

> 原題: `Text chunking strategies` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287776)

### 概要

このレッスン「Text chunking strategies」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Text chunking strategies」です。
- 章は「RAG and Agentic Search」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>RAG and Agentic Search</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 4件、IMG: 7件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542228%2F07_-_002_-_Text_Chunking_Strategies_01.1748542228739.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542229%2F07_-_002_-_Text_Chunking_Strategies_04.1748542229353.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542230%2F07_-_002_-_Text_Chunking_Strategies_05.1748542229862.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542230%2F07_-_002_-_Text_Chunking_Strategies_06.1748542230454.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542231%2F07_-_002_-_Text_Chunking_Strategies_07.1748542230923.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542231%2F07_-_002_-_Text_Chunking_Strategies_08.1748542231502.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542232%2F07_-_002_-_Text_Chunking_Strategies_09.1748542232356.jpg)
- [001_chunking.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748558508/001_chunking.ipynb)
- [report.md (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748558508/report.md)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-46" name="lesson-46"></a>

## 46. テキスト埋め込み（Text embeddings）

> 原題: `Text embeddings` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287759)

### 概要

このレッスン「Text embeddings」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Text embeddings」です。
- 章は「RAG and Agentic Search」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>RAG and Agentic Search</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 4件、VIDEO: 1件、IMG: 7件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542211%2F07_-_003_-_Text_Embeddings_03.1748542211434.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542212%2F07_-_003_-_Text_Embeddings_04.1748542212115.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542212%2F07_-_003_-_Text_Embeddings_07.1748542212576.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542213%2F07_-_003_-_Text_Embeddings_09.1748542213029.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542213%2F07_-_003_-_Text_Embeddings_15.1748542213569.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542214%2F07_-_003_-_Text_Embeddings_18.1748542214005.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542214%2F07_-_003_-_Text_Embeddings_19.1748542214605.jpg)
- [002_embeddings.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748558530/002_embeddings.ipynb)
- [VoyageAI API Key Directions.pdf (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748558581/VoyageAI_API_Key_Directions.pdf)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-47" name="lesson-47"></a>

## 47. RAGの完全な流れ（The full RAG flow）

> 原題: `The full RAG flow` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287764)

### 概要

このレッスン「The full RAG flow」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「The full RAG flow」です。
- 章は「RAG and Agentic Search」です。
- 出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>RAG and Agentic Search</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。内容は推測で補っていません。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287764)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287764)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287764)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287764)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287764)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287764)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287764)。

[↑ 目次へ戻る](#目次)

<a id="lesson-48" name="lesson-48"></a>

## 48. RAGフローの実装（Implementing the RAG flow）

> 原題: `Implementing the RAG flow` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287761)

### 概要

このレッスン「Implementing the RAG flow」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Implementing the RAG flow」です。
- 章は「RAG and Agentic Search」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>RAG and Agentic Search</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 3件、IMG: 2件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542271%2F07_-_005_-_Implementing_the_Rag_Flow_10.1748542271657.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542272%2F07_-_005_-_Implementing_the_Rag_Flow_12.1748542272138.jpg)
- [003_vectordb.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748558819/003_vectordb.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-49" name="lesson-49"></a>

## 49. BM25語彙検索（BM25 lexical search）

> 原題: `BM25 lexical search` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287767)

### 概要

このレッスン「BM25 lexical search」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「BM25 lexical search」です。
- 章は「RAG and Agentic Search」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>RAG and Agentic Search</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 3件、IMG: 4件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542341%2F07_-_006_-_BM25_Lexical_Search_05.1748542341261.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542341%2F07_-_006_-_BM25_Lexical_Search_06.1748542341685.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542342%2F07_-_006_-_BM25_Lexical_Search_07.1748542342052.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542342%2F07_-_006_-_BM25_Lexical_Search_16.1748542342415.jpg)
- [004_bm25.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748558831/004_bm25.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-50" name="lesson-50"></a>

## 50. マルチインデックスRAGパイプライン（A Multi-Index RAG pipeline）

> 原題: `A Multi-Index RAG pipeline` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287766)

### 概要

このレッスン「A Multi-Index RAG pipeline」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「A Multi-Index RAG pipeline」です。
- 章は「RAG and Agentic Search」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>RAG and Agentic Search</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 3件、VIDEO: 1件、IMG: 7件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542335%2F07_-_007_-_A_Multi-Index_Rag_Pipeline_00.1748542335419.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542336%2F07_-_007_-_A_Multi-Index_Rag_Pipeline_04.1748542335890.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542336%2F07_-_007_-_A_Multi-Index_Rag_Pipeline_05.1748542336309.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542336%2F07_-_007_-_A_Multi-Index_Rag_Pipeline_06.1748542336704.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542337%2F07_-_007_-_A_Multi-Index_Rag_Pipeline_08.1748542337402.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542337%2F07_-_007_-_A_Multi-Index_Rag_Pipeline_18.1748542337748.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542338%2F07_-_007_-_A_Multi-Index_Rag_Pipeline_19.1748542338538.jpg)
- [005_hybrid.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748558852/005_hybrid.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

---

# 第8章 Claudeの機能（Features of Claude）

<a id="lesson-51" name="lesson-51"></a>

## 51. 拡張思考（Extended thinking）

> 原題: `Extended thinking` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287773)

### 概要

このレッスン「Extended thinking」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Extended thinking」です。
- 章は「Features of Claude」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Features of Claude</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 5件、VIDEO: 1件、IMG: 4件

- [https://docs.anthropic.com/en/docs/build-with-claude/extended-thinking#feature-compatibility](https://docs.anthropic.com/en/docs/build-with-claude/extended-thinking#feature-compatibility)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542429%2F08_-_001_-_Extended_Thinking_04.1748542429342.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542429%2F08_-_001_-_Extended_Thinking_05.1748542429732.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542430%2F08_-_001_-_Extended_Thinking_06.1748542430208.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542430%2F08_-_001_-_Extended_Thinking_08.1748542430775.jpg)
- [001_thinking_complete.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic/assets/1762980359/001_thinking_complete.ipynb)
- [001_thinking.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic/assets/1762980359/001_thinking.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-52" name="lesson-52"></a>

## 52. 画像サポート（Image support）

> 原題: `Image support` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287778)

### 概要

このレッスン「Image support」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Image support」です。
- 章は「Features of Claude」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Features of Claude</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 4件、IMG: 6件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542455%2F08_-_002_-_Image_Support_01.1748542455758.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542456%2F08_-_002_-_Image_Support_02.1748542456229.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542457%2F08_-_002_-_Image_Support_04.1748542456885.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542457%2F08_-_002_-_Image_Support_05.1748542457338.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542458%2F08_-_002_-_Image_Support_07.1748542457815.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542458%2F08_-_002_-_Image_Support_08.1748542458276.jpg)
- [images.zip (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748558985/images.zip)
- [002_images.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic/assets/1762980473/002_images.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-53" name="lesson-53"></a>

## 53. PDFサポート（PDF support）

> 原題: `PDF support` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287768)

### 概要

このレッスン「PDF support」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「PDF support」です。
- 章は「Features of Claude」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Features of Claude</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 3件、IMG: 1件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542484%2F08_-_003_-_PDF_Support_02.1748542484779.jpg)
- [earth.pdf (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559008/earth.pdf)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-54" name="lesson-54"></a>

## 54. 引用（Citations）

> 原題: `Citations` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287771)

### 概要

このレッスン「Citations」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Citations」です。
- 章は「Features of Claude」です。
- 出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Features of Claude</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。内容は推測で補っていません。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287771)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287771)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287771)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287771)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287771)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287771)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287771)。

[↑ 目次へ戻る](#目次)

<a id="lesson-55" name="lesson-55"></a>

## 55. プロンプトのキャッシュ（Prompt caching）

> 原題: `Prompt caching` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287772)

### 概要

このレッスン「Prompt caching」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Prompt caching」です。
- 章は「Features of Claude」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Features of Claude</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、VIDEO: 1件、IMG: 8件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542537%2F08_-_005_-_Prompt_Caching_01.1748542536808.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542537%2F08_-_005_-_Prompt_Caching_04.1748542537345.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542537%2F08_-_005_-_Prompt_Caching_07.1748542537838.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542538%2F08_-_005_-_Prompt_Caching_09.1748542538396.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542539%2F08_-_005_-_Prompt_Caching_11.1748542538911.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542539%2F08_-_005_-_Prompt_Caching_15.1748542539641.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542540%2F08_-_005_-_Prompt_Caching_17.1748542540035.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542540%2F08_-_005_-_Prompt_Caching_19.1748542540458.jpg)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-56" name="lesson-56"></a>

## 56. プロンプトキャッシュのルール（Rules of prompt caching）

> 原題: `Rules of prompt caching` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287770)

### 概要

このレッスン「Rules of prompt caching」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Rules of prompt caching」です。
- 章は「Features of Claude」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Features of Claude</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、VIDEO: 1件、IMG: 10件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542546%2F08_-_006_-_Rules_of_Prompt_Caching_00.1748542546287.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542547%2F08_-_006_-_Rules_of_Prompt_Caching_04.1748542546894.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542547%2F08_-_006_-_Rules_of_Prompt_Caching_06.1748542547409.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542547%2F08_-_006_-_Rules_of_Prompt_Caching_08.1748542547846.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542548%2F08_-_006_-_Rules_of_Prompt_Caching_10.1748542548220.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542548%2F08_-_006_-_Rules_of_Prompt_Caching_11.1748542548748.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542549%2F08_-_006_-_Rules_of_Prompt_Caching_13.1748542549124.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542550%2F08_-_006_-_Rules_of_Prompt_Caching_15.1748542549957.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542550%2F08_-_006_-_Rules_of_Prompt_Caching_17.1748542550452.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542550%2F08_-_006_-_Rules_of_Prompt_Caching_19.1748542550839.jpg)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-57" name="lesson-57"></a>

## 57. プロンプトキャッシュの実行（Prompt caching in action）

> 原題: `Prompt caching in action` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287774)

### 概要

このレッスン「Prompt caching in action」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Prompt caching in action」です。
- 章は「Features of Claude」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Features of Claude</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

VIDEO: 1件

- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-58" name="lesson-58"></a>

## 58. コード実行とFiles API（Code execution and the Files API）

> 原題: `Code execution and the Files API` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287777)

### 概要

このレッスン「Code execution and the Files API」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Code execution and the Files API」です。
- 章は「Features of Claude」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Features of Claude</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 4件、IMG: 7件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542605%2F08_-_008_-_Code_Execution_and_the_Files_API_01.1748542605372.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542606%2F08_-_008_-_Code_Execution_and_the_Files_API_02.1748542606050.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542607%2F08_-_008_-_Code_Execution_and_the_Files_API_04.1748542607054.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542607%2F08_-_008_-_Code_Execution_and_the_Files_API_06.1748542607578.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542608%2F08_-_008_-_Code_Execution_and_the_Files_API_08.1748542608112.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542608%2F08_-_008_-_Code_Execution_and_the_Files_API_13.1748542608585.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542609%2F08_-_008_-_Code_Execution_and_the_Files_API_18.1748542609010.jpg)
- [streaming.csv (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559110/streaming.csv)
- [005_code_execution.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic/assets/1762981347/005_code_execution.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-59" name="lesson-59"></a>

## 59. Claudeの機能に関するクイズ（Quiz on features of Claude）

> 原題: `Quiz on features of Claude` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/289124)

### 概要

このレッスン「Quiz on features of Claude」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Quiz on features of Claude」です。
- 章は「Features of Claude」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Features of Claude</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

---

# 第9章 モデルコンテキストプロトコル（Model Context Protocol）

<a id="lesson-60" name="lesson-60"></a>

## 60. MCPの紹介（Introducing MCP）

> 原題: `Introducing MCP` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287780)

### 概要

このレッスン「Introducing MCP」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Introducing MCP」です。
- 章は「Model Context Protocol」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Model Context Protocol</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

VIDEO: 1件

- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-61" name="lesson-61"></a>

## 61. MCPクライアント（MCP clients）

> 原題: `MCP clients` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287775)

### 概要

このレッスン「MCP clients」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「MCP clients」です。
- 章は「Model Context Protocol」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Model Context Protocol</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

VIDEO: 1件

- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-62" name="lesson-62"></a>

## 62. プロジェクトのセットアップ（Project setup）

> 原題: `Project setup` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287785)

### 概要

このレッスン「Project setup」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Project setup」です。
- 章は「Model Context Protocol」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Model Context Protocol</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

VIDEO: 1件

- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-63" name="lesson-63"></a>

## 63. MCPによるツールの定義（Defining tools with MCP）

> 原題: `Defining tools with MCP` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287797)

### 概要

このレッスン「Defining tools with MCP」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Defining tools with MCP」です。
- 章は「Model Context Protocol」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Model Context Protocol</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、VIDEO: 1件、IMG: 2件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542694%2F09_-_004_-_Defining_Tools_with_MCP_00.1748542693957.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542694%2F09_-_004_-_Defining_Tools_with_MCP_05.1748542694369.jpg)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-64" name="lesson-64"></a>

## 64. サーバーインスペクター（The server inspector）

> 原題: `The server inspector` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287781)

### 概要

このレッスン「The server inspector」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「The server inspector」です。
- 章は「Model Context Protocol」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Model Context Protocol</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

VIDEO: 1件

- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-65" name="lesson-65"></a>

## 65. クライアントの実装（Implementing a client）

> 原題: `Implementing a client` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287793)

### 概要

このレッスン「Implementing a client」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Implementing a client」です。
- 章は「Model Context Protocol」です。
- 出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Model Context Protocol</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。内容は推測で補っていません。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287793)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287793)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287793)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287793)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287793)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287793)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287793)。

[↑ 目次へ戻る](#目次)

<a id="lesson-66" name="lesson-66"></a>

## 66. リソースの定義（Defining resources）

> 原題: `Defining resources` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287782)

### 概要

このレッスン「Defining resources」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Defining resources」です。
- 章は「Model Context Protocol」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Model Context Protocol</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

VIDEO: 1件

- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-67" name="lesson-67"></a>

## 67. リソースへのアクセス（Accessing resources）

> 原題: `Accessing resources` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287783)

### 概要

このレッスン「Accessing resources」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Accessing resources」です。
- 章は「Model Context Protocol」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Model Context Protocol</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-68" name="lesson-68"></a>

## 68. プロンプトの定義（Defining prompts）

> 原題: `Defining prompts` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287784)

### 概要

このレッスン「Defining prompts」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Defining prompts」です。
- 章は「Model Context Protocol」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Model Context Protocol</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、IMG: 3件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542823%2F09_-_009_-_Defining_Prompts_07.1748542822992.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542823%2F09_-_009_-_Defining_Prompts_08.1748542823609.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542824%2F09_-_009_-_Defining_Prompts_18.1748542824116.jpg)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-69" name="lesson-69"></a>

## 69. クライアントへのプロンプト（Prompts in the client）

> 原題: `Prompts in the client` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287786)

### 概要

このレッスン「Prompts in the client」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Prompts in the client」です。
- 章は「Model Context Protocol」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Model Context Protocol</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、VIDEO: 1件、IMG: 3件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542819%2F09_-_010_-_Prompts_in_the_Client_17.1748542819284.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542819%2F09_-_010_-_Prompts_in_the_Client_11.1748542819808.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542820%2F09_-_010_-_Prompts_in_the_Client_15.1748542820224.jpg)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-70" name="lesson-70"></a>

## 70. MCPのレビュー（MCP review）

> 原題: `MCP review` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287790)

### 概要

このレッスン「MCP review」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「MCP review」です。
- 章は「Model Context Protocol」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Model Context Protocol</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

VIDEO: 1件

- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-71" name="lesson-71"></a>

## 71. Model Context Protocolのクイズ（Quiz on Model Context Protocol）

> 原題: `Quiz on Model Context Protocol` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/289126)

### 概要

このレッスン「Quiz on Model Context Protocol」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Quiz on Model Context Protocol」です。
- 章は「Model Context Protocol」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Model Context Protocol</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

---

# 第10章 Anthropicアプリ - Claude Codeとコンピューター利用（Anthropic apps - Claude Code and computer use）

<a id="lesson-72" name="lesson-72"></a>

## 72. Anthropicアプリ（Anthropic apps）

> 原題: `Anthropic apps` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287787)

### 概要

このレッスン「Anthropic apps」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Anthropic apps」です。
- 章は「Anthropic apps - Claude Code and computer use」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Anthropic apps - Claude Code and computer use</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、VIDEO: 1件、IMG: 1件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542875%2F10_-_001_-_Anthropic_Apps_02.1748542875572.jpg)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-73" name="lesson-73"></a>

## 73. Claude Codeのセットアップ（Claude Code setup）

> 原題: `Claude Code setup` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287788)

### 概要

このレッスン「Claude Code setup」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Claude Code setup」です。
- 章は「Anthropic apps - Claude Code and computer use」です。
- 出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Anthropic apps - Claude Code and computer use</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。内容は推測で補っていません。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287788)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287788)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287788)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287788)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287788)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287788)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287788)。

[↑ 目次へ戻る](#目次)

<a id="lesson-74" name="lesson-74"></a>

## 74. Claude Codeの実践（Claude Code in action）

> 原題: `Claude Code in action` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287805)

### 概要

このレッスン「Claude Code in action」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Claude Code in action」です。
- 章は「Anthropic apps - Claude Code and computer use」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Anthropic apps - Claude Code and computer use</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 3件、IMG: 4件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542928%2F10_-_003_-_Claude_Code_in_Action_01.1748542928114.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542928%2F10_-_003_-_Claude_Code_in_Action_05.1748542928626.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542929%2F10_-_003_-_Claude_Code_in_Action_11.1748542928969.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542929%2F10_-_003_-_Claude_Code_in_Action_17.1748542929416.jpg)
- [app_starter.zip (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559261/app_starter.zip)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-75" name="lesson-75"></a>

## 75. MCPサーバーによる拡張（Enhancements with MCP servers）

> 原題: `Enhancements with MCP servers` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287792)

### 概要

このレッスン「Enhancements with MCP servers」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Enhancements with MCP servers」です。
- 章は「Anthropic apps - Claude Code and computer use」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Anthropic apps - Claude Code and computer use</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、IMG: 4件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542913%2F10_-_004_-_Enhancements_with_MCP_Servers_01.1748542913123.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542914%2F10_-_004_-_Enhancements_with_MCP_Servers_02.1748542913748.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542914%2F10_-_004_-_Enhancements_with_MCP_Servers_13.1748542914556.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748542915%2F10_-_004_-_Enhancements_with_MCP_Servers_16.1748542915462.jpg)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

---

# 第11章 エージェントとワークフロー（Agents and workflows）

<a id="lesson-76" name="lesson-76"></a>

## 76. エージェントとワークフロー（Agents and workflows）

> 原題: `Agents and workflows` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287796)

### 概要

このレッスン「Agents and workflows」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Agents and workflows」です。
- 章は「Agents and workflows」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Agents and workflows</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、IMG: 4件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748543103%2F11_-_001_-_Agents_and_Workflows_01.1748543103044.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748543103%2F11_-_001_-_Agents_and_Workflows_06.1748543103613.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748543104%2F11_-_001_-_Agents_and_Workflows_07.1748543103955.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748543104%2F11_-_001_-_Agents_and_Workflows_15.1748543104283.jpg)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-77" name="lesson-77"></a>

## 77. 並列化ワークフロー（Parallelization workflows）

> 原題: `Parallelization workflows` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287804)

### 概要

このレッスン「Parallelization workflows」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Parallelization workflows」です。
- 章は「Agents and workflows」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Agents and workflows</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

VIDEO: 1件

- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-78" name="lesson-78"></a>

## 78. ワークフローの連鎖（Chaining workflows）

> 原題: `Chaining workflows` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287800)

### 概要

このレッスン「Chaining workflows」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Chaining workflows」です。
- 章は「Agents and workflows」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Agents and workflows</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

VIDEO: 1件

- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-79" name="lesson-79"></a>

## 79. ワークフローのルーティング（Routing workflows）

> 原題: `Routing workflows` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287801)

### 概要

このレッスン「Routing workflows」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Routing workflows」です。
- 章は「Agents and workflows」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Agents and workflows</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

VIDEO: 1件

- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-80" name="lesson-80"></a>

## 80. エージェントとツール（Agents and tools）

> 原題: `Agents and tools` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287803)

### 概要

このレッスン「Agents and tools」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Agents and tools」です。
- 章は「Agents and workflows」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Agents and workflows</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、VIDEO: 1件、IMG: 6件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748543186%2F11_-_005_-_Agents_and_Tools_00.1748543186504.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748543187%2F11_-_005_-_Agents_and_Tools_04.1748543186919.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748543187%2F11_-_005_-_Agents_and_Tools_05.1748543187417.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748543188%2F11_-_005_-_Agents_and_Tools_11.1748543187917.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748543188%2F11_-_005_-_Agents_and_Tools_16.1748543188372.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748543188%2F11_-_005_-_Agents_and_Tools_19.1748543188734.jpg)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-81" name="lesson-81"></a>

## 81. 環境の検査（Environment inspection）

> 原題: `Environment inspection` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287798)

### 概要

このレッスン「Environment inspection」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Environment inspection」です。
- 章は「Agents and workflows」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Agents and workflows</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、IMG: 3件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748543181%2F11_-_006_-_Environment_Inspection_00.1748543181585.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748543182%2F11_-_006_-_Environment_Inspection_08.1748543182126.jpg)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748543182%2F11_-_006_-_Environment_Inspection_11.1748543182591.jpg)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-82" name="lesson-82"></a>

## 82. ワークフローとエージェント（Workflows vs agents）

> 原題: `Workflows vs agents` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287794)

### 概要

このレッスン「Workflows vs agents」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Workflows vs agents」です。
- 章は「Agents and workflows」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Agents and workflows</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、IMG: 1件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748543217%2F11_-_007_-_Workflows_vs_Agents_00.1748543217764.jpg)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-83" name="lesson-83"></a>

## 83. エージェントとワークフローのクイズ（Quiz on Agents and Workflows）

> 原題: `Quiz on Agents and Workflows` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/289130)

### 概要

このレッスン「Quiz on Agents and Workflows」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Quiz on Agents and Workflows」です。
- 章は「Agents and workflows」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Agents and workflows</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

---

# 第12章 最終評価（Final assessment）

<a id="lesson-84" name="lesson-84"></a>

## 84. 最終評価（Final Assessment）

> 原題: `Final Assessment` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/290899)

### 概要

このレッスン「Final Assessment」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Final Assessment」です。
- 章は「Final assessment」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Final assessment</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

---

# 第13章 締めくくり！（Wrapping up!）

<a id="lesson-85" name="lesson-85"></a>

## 85. コースまとめ（Course Wrap Up）

> 原題: `Course Wrap Up` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287802)

### 概要

このレッスン「Course Wrap Up」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Course Wrap Up」です。
- 章は「Wrapping up!」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Wrapping up!</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

