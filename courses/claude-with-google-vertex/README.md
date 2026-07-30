# Google CloudでClaudeを使う（Claude on Google Cloud）

[← 全講座一覧](../README.md)

> 原題: `Claude on Google Cloud`

Anthropic Academy「Google CloudでClaudeを使う（Claude on Google Cloud）」を、取得できた原文の意味を保ちながら日本語の学習教材として再構成したものです。これはAnthropic公式の日本語訳ではありません。

**全レッスンをこの1ページにまとめています。** 上から順に読み進められます。

- レッスン数: 93
- 日本語へ再構成したレッスン: 1
- 取得本文が不足し、内容を明示できなかったレッスン: 92
- 出典講座: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex)
- 取得日: 2026-07-30

## 目次

**第1章 はじめに（Introduction）**

1. [コースへようこそ（Welcome to the course）](#lesson-01)

**第2章 Anthropicの概要（Anthropic overview）**

2. [Claudeモデルの概要（Overview of Claude models）](#lesson-02)

**第3章 APIによるClaudeへのアクセス（Accessing Claude with the API）**

3. [APIへのアクセス（Accessing the API）](#lesson-03)
4. [Vertex AI のセットアップ（Vertex AI Setup）](#lesson-04)
5. [リクエストの送信（Making a request）](#lesson-05)
6. [マルチターン会話（Multi-turn conversations）](#lesson-06)
7. [チャット演習（Chat exercise）](#lesson-07)
8. [システムプロンプト（System prompts）](#lesson-08)
9. [システムプロンプトの演習（System prompts exercise）](#lesson-09)
10. [温度（Temperature）](#lesson-10)
11. [コース満足度調査（Course satisfaction survey）](#lesson-11)
12. [レスポンスストリーミング（Response streaming）](#lesson-12)
13. [モデル出力の制御（Controlling model output）](#lesson-13)
14. [構造化データ（Structured data）](#lesson-14)
15. [構造化データの演習（Structured data exercise）](#lesson-15)
16. [APIでClaudeにアクセスするクイズ（Quiz on accessing Claude with the API）](#lesson-16)

**第4章 プロンプト評価（Prompt evaluation）**

17. [プロンプト評価（Prompt evaluation）](#lesson-17)
18. [典型的な評価ワークフロー（A typical eval workflow）](#lesson-18)
19. [テストデータセットの生成（Generating test datasets）](#lesson-19)
20. [評価の実行（Running the eval）](#lesson-20)
21. [モデルベースの評価（Model based grading）](#lesson-21)
22. [コードベースの評価（Code based grading）](#lesson-22)
23. [プロンプト評価の演習（Exercise on prompt evals）](#lesson-23)
24. [プロンプト評価のクイズ（Quiz on prompt evaluation）](#lesson-24)

**第5章 プロンプトエンジニアリングのテクニック（Prompt engineering techniques）**

25. [プロンプトエンジニアリング（Prompt engineering）](#lesson-25)
26. [明確かつ直接的に伝える（Being clear and direct）](#lesson-26)
27. [具体的に伝える（Being specific）](#lesson-27)
28. [XMLタグによる構造化（Structure with XML tags）](#lesson-28)
29. [例の提供（Providing examples）](#lesson-29)
30. [プロンプティングの演習（Exercise on prompting）](#lesson-30)
31. [プロンプトエンジニアリングのテクニックに関するクイズ（Quiz on prompt engineering techniques）](#lesson-31)

**第6章 Claudeを使ったツールの使用（Tool use with Claude）**

32. [ツール利用の紹介（Introducing tool use）](#lesson-32)
33. [プロジェクトの概要（Project overview）](#lesson-33)
34. [ツール関数（Tool functions）](#lesson-34)
35. [ツールスキーマ（Tool schemas）](#lesson-35)
36. [メッセージブロックの処理（Handling message blocks）](#lesson-36)
37. [ツール結果の送信（Sending tool results）](#lesson-37)
38. [ツールを使ったマルチターン会話（Multi-turn conversations with tools）](#lesson-38)
39. [複数ターンの実装（Implementing multiple turns）](#lesson-39)
40. [複数のツールを使用する（Using multiple tools）](#lesson-40)
41. [バッチツール（The batch tool）](#lesson-41)
42. [構造化データのためのツール（Tools for structured data）](#lesson-42)
43. [テキスト編集ツール（The text edit tool）](#lesson-43)
44. [ウェブ検索ツール（The web search tool）](#lesson-44)
45. [Claudeを使ったツール利用のクイズ（Quiz on tool use with Claude）](#lesson-45)

**第7章 検索拡張生成（Retrieval Augmented Generation）**

46. [RAGの紹介（Introducing Retrieval Augmented Generation）](#lesson-46)
47. [テキストチャンキング戦略（Text chunking strategies）](#lesson-47)
48. [テキスト埋め込み（Text embeddings）](#lesson-48)
49. [RAGの完全な流れ（The full RAG flow）](#lesson-49)
50. [RAGフローの実装（Implementing the RAG flow）](#lesson-50)
51. [BM25語彙検索（BM25 lexical search）](#lesson-51)
52. [マルチインデックスRAGパイプライン（A Multi-index RAG pipeline）](#lesson-52)
53. [結果のリランキング（Reranking results）](#lesson-53)
54. [文脈的検索（Contextual retrieval）](#lesson-54)
55. [RAGのクイズ（Quiz on Retrieval Augmented Generation）](#lesson-55)

**第8章 Claudeの機能（Features of Claude）**

56. [拡張思考（Extended thinking）](#lesson-56)
57. [画像サポート（Image support）](#lesson-57)
58. [PDFサポート（PDF support）](#lesson-58)
59. [引用（Citations）](#lesson-59)
60. [プロンプトのキャッシュ（Prompt caching）](#lesson-60)
61. [プロンプトキャッシュのルール（Rules of prompt caching）](#lesson-61)
62. [プロンプトキャッシュの実行（Prompt caching in action）](#lesson-62)
63. [Claudeの機能に関するクイズ（Quiz on features of Claude）](#lesson-63)

**第9章 モデルコンテキストプロトコル（Model Context Protocol）**

64. [MCPの紹介（Introducing MCP）](#lesson-64)
65. [MCPクライアント（MCP clients）](#lesson-65)
66. [プロジェクトのセットアップ（Project setup）](#lesson-66)
67. [MCPによるツールの定義（Defining tools with MCP）](#lesson-67)
68. [サーバーインスペクター（The server inspector）](#lesson-68)
69. [クライアントの実装（Implementing a client）](#lesson-69)
70. [リソースの定義（Defining resources）](#lesson-70)
71. [リソースへのアクセス（Accessing resources）](#lesson-71)
72. [プロンプトの定義（Defining prompts）](#lesson-72)
73. [クライアントへのプロンプト（Prompts in the client）](#lesson-73)
74. [MCPのレビュー（MCP review）](#lesson-74)
75. [Model Context Protocolのクイズ（Quiz on Model Context Protocol）](#lesson-75)

**第10章 Anthropicアプリ - Claude Codeとコンピューター利用（Anthropic apps - Claude Code and computer use）**

76. [Anthropicアプリ（Anthropic apps）](#lesson-76)
77. [Claude Codeのセットアップ（Claude Code setup）](#lesson-77)
78. [Claude Codeの実践（Claude Code in action）](#lesson-78)
79. [MCPサーバーによる拡張（Enhancements with MCP servers）](#lesson-79)
80. [Claude Codeの並列化（Parallelizing Claude Code）](#lesson-80)
81. [自動デバッグ（Automated debugging）](#lesson-81)
82. [コンピューター利用（Computer use）](#lesson-82)
83. [コンピューターの仕組み（How computer use works）](#lesson-83)

**第11章 エージェントとワークフロー（Agents and workflows）**

84. [エージェントとワークフロー（Agents and workflows）](#lesson-84)
85. [並列化ワークフロー（Parallelization workflows）](#lesson-85)
86. [ワークフローの連鎖（Chaining workflows）](#lesson-86)
87. [ワークフローのルーティング（Routing workflows）](#lesson-87)
88. [エージェントとツール（Agents and tools）](#lesson-88)
89. [環境の検査（Environment inspection）](#lesson-89)
90. [ワークフローとエージェント（Workflows vs agents）](#lesson-90)
91. [エージェントとワークフローのクイズ（Quiz on agents and workflows）](#lesson-91)

**第12章 最終評価（Final assessment）**

92. [最終評価クイズ（Final assessment quiz）](#lesson-92)

**第13章 締めくくり！（Wrapping up!）**

93. [コースまとめ（Course Wrap Up）](#lesson-93)

---

# 第1章 はじめに（Introduction）

<a id="lesson-01" name="lesson-01"></a>

## 1. コースへようこそ（Welcome to the course）

> 原題: `Welcome to the course` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289145)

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

> 原題: `Overview of Claude models` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289146)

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

VIDEO: 1件

- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

---

# 第3章 APIによるClaudeへのアクセス（Accessing Claude with the API）

<a id="lesson-03" name="lesson-03"></a>

## 3. APIへのアクセス（Accessing the API）

> 原題: `Accessing the API` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289151)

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

A: 2件、VIDEO: 1件、IMG: 12件

- [details](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-04" name="lesson-04"></a>

## 4. Vertex AI のセットアップ（Vertex AI Setup）

> 原題: `Vertex AI Setup` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/307525)

### 概要
このレッスンでは、Vertex AI経由でClaudeモデルを呼び出すために必要な初期設定手順を説明します。

### 重要ポイント
* AnthropicモデルがVertex AIで有効になっていることを確認する必要があります。
* 使用したいモデルを「Model Garden」で検索し、有効化する必要があります。
* gcloud CLIをインストールし、認証を設定する必要があります。
* 認証情報の設定により、Anthropic SDKがVertex AIにアクセスできるようになります。

### 詳しい解説
ClaudeモデルをVertex AIで利用するためには、いくつかのセットアップが必要です。まず、ブラウザでGoogle Cloudコンソールにアクセスし、「Model Garden」から「Anthropic」モデルを検索して選択します。次に、選択したモデルの情報を確認し、「Enable」ボタンをクリックしてモデルを有効にします。もし「Enable」ボタンが表示されない場合は、すでにアクセス権があることを意味します。

次に、gcloud CLIをインストールし、認証を設定します。gcloud CLIがインストールされていない場合は、提供されたリンクに従ってインストールと認証を行ってください。その後、`gcloud init`と`gcloud auth login`を実行してログイン情報を設定し、`gcloud config set project YOUR_PROJECT_ID`および`gcloud auth application-default login`を実行してプロジェクトIDとデフォルト認証情報を設定します。これにより、Anthropic SDKがVertex AIへのアクセスに必要な認証情報を自動的に利用できるようになります。

### コード例
このレッスンにコード例はありません。

### 確認問題
Q1. ClaudeモデルをVertex AIで利用するために、最初に確認すべき設定はどこですか？
<details><summary>解答</summary>AnthropicモデルがVertex AIで有効になっていることを確認することです。</details>

Q2. Anthropic SDKがVertex AIにアクセスするために、最後に実行する認証設定は何ですか？
<details><summary>解答</summary>gcloud auth application-default loginを実行することです。</details>

### 利用可能な素材

A: 2件、IMG: 3件

- [https://console.cloud.google.com/vertex-ai/dashboard](https://console.cloud.google.com/vertex-ai/dashboard)
- [IMG](https://anthropic.skilljar.com/)
- [https://cloud.google.com/sdk/docs/install](https://cloud.google.com/sdk/docs/install)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-05" name="lesson-05"></a>

## 5. リクエストの送信（Making a request）

> 原題: `Making a request` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289155)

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

A: 2件、IMG: 2件

- [details](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-06" name="lesson-06"></a>

## 6. マルチターン会話（Multi-turn conversations）

> 原題: `Multi-turn conversations` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289156)

### 概要

このレッスン「Multi-turn conversations」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Multi-turn conversations」です。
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

A: 2件、IMG: 4件

- [details](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-07" name="lesson-07"></a>

## 7. チャット演習（Chat exercise）

> 原題: `Chat exercise` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289150)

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

> 原題: `System prompts` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289153)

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

A: 2件、IMG: 2件

- [details](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-09" name="lesson-09"></a>

## 9. システムプロンプトの演習（System prompts exercise）

> 原題: `System prompts exercise` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289157)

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

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-10" name="lesson-10"></a>

## 10. 温度（Temperature）

> 原題: `Temperature` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289154)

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

A: 2件、IMG: 4件

- [details](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-11" name="lesson-11"></a>

## 11. コース満足度調査（Course satisfaction survey）

> 原題: `Course satisfaction survey` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/297285)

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

> 原題: `Response streaming` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289162)

### 概要

このレッスン「Response streaming」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Response streaming」です。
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

A: 2件、IMG: 6件

- [details](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-13" name="lesson-13"></a>

## 13. モデル出力の制御（Controlling model output）

> 原題: `Controlling model output` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289160)

### 概要

このレッスン「Controlling model output」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Controlling model output」です。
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

A: 2件、IMG: 3件

- [details](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-14" name="lesson-14"></a>

## 14. 構造化データ（Structured data）

> 原題: `Structured data` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289158)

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

A: 2件、IMG: 4件

- [details](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-15" name="lesson-15"></a>

## 15. 構造化データの演習（Structured data exercise）

> 原題: `Structured data exercise` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289152)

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

<a id="lesson-16" name="lesson-16"></a>

## 16. APIでClaudeにアクセスするクイズ（Quiz on accessing Claude with the API）

> 原題: `Quiz on accessing Claude with the API` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289281)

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

<a id="lesson-17" name="lesson-17"></a>

## 17. プロンプト評価（Prompt evaluation）

> 原題: `Prompt evaluation` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289159)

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

A: 2件、VIDEO: 1件、IMG: 2件

- [details](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-18" name="lesson-18"></a>

## 18. 典型的な評価ワークフロー（A typical eval workflow）

> 原題: `A typical eval workflow` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289161)

### 概要

このレッスン「A typical eval workflow」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「A typical eval workflow」です。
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

A: 2件、VIDEO: 1件、IMG: 8件

- [details](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-19" name="lesson-19"></a>

## 19. テストデータセットの生成（Generating test datasets）

> 原題: `Generating test datasets` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289163)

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

A: 3件、IMG: 4件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748619548%2F04_-_003_-_Generating_Test_Datasets_01.1748619548328.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748619548%2F04_-_003_-_Generating_Test_Datasets_05.1748619548824.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748619549%2F04_-_003_-_Generating_Test_Datasets_09.1748619549203.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748619549%2F04_-_003_-_Generating_Test_Datasets_16.1748619549748.png)
- [001_prompt_evals.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559490/001_prompt_evals.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-20" name="lesson-20"></a>

## 20. 評価の実行（Running the eval）

> 原題: `Running the eval` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289166)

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

A: 2件、VIDEO: 1件、IMG: 3件

- [details](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-21" name="lesson-21"></a>

## 21. モデルベースの評価（Model based grading）

> 原題: `Model based grading` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289168)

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

A: 3件、IMG: 4件

- [details 1](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)
- [001_prompt_evals_grader.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559499/001_prompt_evals_grader.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-22" name="lesson-22"></a>

## 22. コードベースの評価（Code based grading）

> 原題: `Code based grading` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289167)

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

- [details 1](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)
- [001_prompt_evals_fns.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559512/001_prompt_evals_fns.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-23" name="lesson-23"></a>

## 23. プロンプト評価の演習（Exercise on prompt evals）

> 原題: `Exercise on prompt evals` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289164)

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

A: 3件

- [001_prompt_evals_complete.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559523/001_prompt_evals_complete.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-24" name="lesson-24"></a>

## 24. プロンプト評価のクイズ（Quiz on prompt evaluation）

> 原題: `Quiz on prompt evaluation` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289279)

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

<a id="lesson-25" name="lesson-25"></a>

## 25. プロンプトエンジニアリング（Prompt engineering）

> 原題: `Prompt engineering` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289169)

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

A: 4件、VIDEO: 1件、IMG: 5件

- [details 2](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)
- [001_prompting.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559563/001_prompting.ipynb)
- [002_prompting_completed.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559563/002_prompting_completed.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-26" name="lesson-26"></a>

## 26. 明確かつ直接的に伝える（Being clear and direct）

> 原題: `Being clear and direct` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289170)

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

A: 2件、VIDEO: 1件、IMG: 1件

- [details](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-27" name="lesson-27"></a>

## 27. 具体的に伝える（Being specific）

> 原題: `Being specific` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289165)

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

A: 2件、IMG: 3件

- [details](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-28" name="lesson-28"></a>

## 28. XMLタグによる構造化（Structure with XML tags）

> 原題: `Structure with XML tags` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289171)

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

A: 2件、IMG: 3件

- [details](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-29" name="lesson-29"></a>

## 29. 例の提供（Providing examples）

> 原題: `Providing examples` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289177)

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

A: 2件、VIDEO: 1件、IMG: 3件

- [details](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-30" name="lesson-30"></a>

## 30. プロンプティングの演習（Exercise on prompting）

> 原題: `Exercise on prompting` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289173)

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

A: 3件、VIDEO: 1件

- [details 1](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)
- [003_exercise.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559570/003_exercise.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-31" name="lesson-31"></a>

## 31. プロンプトエンジニアリングのテクニックに関するクイズ（Quiz on prompt engineering techniques）

> 原題: `Quiz on prompt engineering techniques` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289278)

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

<a id="lesson-32" name="lesson-32"></a>

## 32. ツール利用の紹介（Introducing tool use）

> 原題: `Introducing tool use` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289172)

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

A: 2件、VIDEO: 1件、IMG: 3件

- [details](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-33" name="lesson-33"></a>

## 33. プロジェクトの概要（Project overview）

> 原題: `Project overview` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289175)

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

A: 2件、VIDEO: 1件、IMG: 3件

- [details](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-34" name="lesson-34"></a>

## 34. ツール関数（Tool functions）

> 原題: `Tool functions` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289176)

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

A: 3件、VIDEO: 1件、IMG: 2件

- [details 1](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)
- [001_tools.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559614/001_tools.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-35" name="lesson-35"></a>

## 35. ツールスキーマ（Tool schemas）

> 原題: `Tool schemas` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289174)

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

- [details](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-36" name="lesson-36"></a>

## 36. メッセージブロックの処理（Handling message blocks）

> 原題: `Handling message blocks` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289179)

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

- [details](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-37" name="lesson-37"></a>

## 37. ツール結果の送信（Sending tool results）

> 原題: `Sending tool results` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289184)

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

A: 2件、VIDEO: 1件、IMG: 4件

- [details](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-38" name="lesson-38"></a>

## 38. ツールを使ったマルチターン会話（Multi-turn conversations with tools）

> 原題: `Multi-turn conversations with tools` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289178)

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

A: 3件、VIDEO: 1件、IMG: 3件

- [details 1](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)
- [001_tools_007.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559631/001_tools_007.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-39" name="lesson-39"></a>

## 39. 複数ターンの実装（Implementing multiple turns）

> 原題: `Implementing multiple turns` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289182)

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

A: 3件、IMG: 2件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748619959%2F06_-_008_-_Implementing_Multiple_Turns_05.1748619959308.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748619960%2F06_-_008_-_Implementing_Multiple_Turns_10.1748619960197.png)
- [001_tools_008.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559644/001_tools_008.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-40" name="lesson-40"></a>

## 40. 複数のツールを使用する（Using multiple tools）

> 原題: `Using multiple tools` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289185)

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

A: 3件、VIDEO: 1件、IMG: 6件

- [details 1](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)
- [001_tools_009.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559656/001_tools_009.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-41" name="lesson-41"></a>

## 41. バッチツール（The batch tool）

> 原題: `The batch tool` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289189)

### 概要

このレッスン「The batch tool」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「The batch tool」です。
- 章は「Tool use with Claude」です。
- 出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Tool use with Claude</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。</details>

### 利用可能な素材

A: 2件、IMG: 3件

- [details](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。内容は推測で補っていません。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-google-vertex/289189)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-google-vertex/289189)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-google-vertex/289189)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-google-vertex/289189)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-google-vertex/289189)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-google-vertex/289189)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-google-vertex/289189)。

[↑ 目次へ戻る](#目次)

<a id="lesson-42" name="lesson-42"></a>

## 42. 構造化データのためのツール（Tools for structured data）

> 原題: `Tools for structured data` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289181)

### 概要

このレッスン「Tools for structured data」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Tools for structured data」です。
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

A: 4件、VIDEO: 1件、IMG: 2件

- [details 2](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)
- [002_structured_data_completed.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559666/002_structured_data_completed.ipynb)
- [002_structured_data.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559666/002_structured_data.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-43" name="lesson-43"></a>

## 43. テキスト編集ツール（The text edit tool）

> 原題: `The text edit tool` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289180)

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

- [details 1](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)
- [https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/text-editor-tool](https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/text-editor-tool)
- [005_text_editor_tool.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559673/005_text_editor_tool.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-44" name="lesson-44"></a>

## 44. ウェブ検索ツール（The web search tool）

> 原題: `The web search tool` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289183)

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

A: 4件、VIDEO: 1件、IMG: 1件

- [details 2](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)
- [006_web_search_complete.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559680/006_web_search_complete.ipynb)
- [006_web_search.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559680/006_web_search.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-45" name="lesson-45"></a>

## 45. Claudeを使ったツール利用のクイズ（Quiz on tool use with Claude）

> 原題: `Quiz on tool use with Claude` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289280)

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

# 第7章 検索拡張生成（Retrieval Augmented Generation）

<a id="lesson-46" name="lesson-46"></a>

## 46. RAGの紹介（Introducing Retrieval Augmented Generation）

> 原題: `Introducing Retrieval Augmented Generation` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289191)

### 概要

このレッスン「Introducing Retrieval Augmented Generation」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Introducing Retrieval Augmented Generation」です。
- 章は「Retrieval Augmented Generation」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Retrieval Augmented Generation</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、IMG: 4件

- [details](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-47" name="lesson-47"></a>

## 47. テキストチャンキング戦略（Text chunking strategies）

> 原題: `Text chunking strategies` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289208)

### 概要

このレッスン「Text chunking strategies」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Text chunking strategies」です。
- 章は「Retrieval Augmented Generation」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Retrieval Augmented Generation</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 4件、VIDEO: 1件、IMG: 8件

- [details 2](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)
- [001_chunking.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559716/001_chunking.ipynb)
- [report.md (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559721/report.md)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-48" name="lesson-48"></a>

## 48. テキスト埋め込み（Text embeddings）

> 原題: `Text embeddings` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289188)

### 概要

このレッスン「Text embeddings」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Text embeddings」です。
- 章は「Retrieval Augmented Generation」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Retrieval Augmented Generation</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 3件、VIDEO: 1件、IMG: 5件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748620795%2F07_-_003_-_Text_Embeddings_00.1748620795671.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748620796%2F07_-_003_-_Text_Embeddings_04.1748620796821.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748620797%2F07_-_003_-_Text_Embeddings_06.1748620797380.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748620798%2F07_-_003_-_Text_Embeddings_08.1748620798019.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748620799%2F07_-_003_-_Text_Embeddings_13.1748620799354.png)
- [002_embeddings.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559816/002_embeddings.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-49" name="lesson-49"></a>

## 49. RAGの完全な流れ（The full RAG flow）

> 原題: `The full RAG flow` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289190)

### 概要

このレッスン「The full RAG flow」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「The full RAG flow」です。
- 章は「Retrieval Augmented Generation」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Retrieval Augmented Generation</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、VIDEO: 1件、IMG: 8件

- [details](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-50" name="lesson-50"></a>

## 50. RAGフローの実装（Implementing the RAG flow）

> 原題: `Implementing the RAG flow` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289186)

### 概要

このレッスン「Implementing the RAG flow」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Implementing the RAG flow」です。
- 章は「Retrieval Augmented Generation」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Retrieval Augmented Generation</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 4件、VIDEO: 1件、IMG: 1件

- [details 2](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)
- [003_vectordb.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559827/003_vectordb.ipynb)
- [report.md (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559827/report.md)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-51" name="lesson-51"></a>

## 51. BM25語彙検索（BM25 lexical search）

> 原題: `BM25 lexical search` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289195)

### 概要

このレッスン「BM25 lexical search」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「BM25 lexical search」です。
- 章は「Retrieval Augmented Generation」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Retrieval Augmented Generation</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 4件、VIDEO: 1件、IMG: 4件

- [details 2](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)
- [004_bm25.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559837/004_bm25.ipynb)
- [report.md (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559837/report.md)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-52" name="lesson-52"></a>

## 52. マルチインデックスRAGパイプライン（A Multi-index RAG pipeline）

> 原題: `A Multi-index RAG pipeline` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289193)

### 概要

このレッスン「A Multi-index RAG pipeline」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「A Multi-index RAG pipeline」です。
- 章は「Retrieval Augmented Generation」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Retrieval Augmented Generation</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 4件、IMG: 15件

- [details 2](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)
- [report.md (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559845/report.md)
- [005_hybrid.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559845/005_hybrid.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-53" name="lesson-53"></a>

## 53. 結果のリランキング（Reranking results）

> 原題: `Reranking results` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289192)

### 概要

このレッスン「Reranking results」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Reranking results」です。
- 章は「Retrieval Augmented Generation」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Retrieval Augmented Generation</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 4件、IMG: 2件

- [details 2](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)
- [006_reranking.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559853/006_reranking.ipynb)
- [report.md (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559853/report.md)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-54" name="lesson-54"></a>

## 54. 文脈的検索（Contextual retrieval）

> 原題: `Contextual retrieval` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289187)

### 概要

このレッスン「Contextual retrieval」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Contextual retrieval」です。
- 章は「Retrieval Augmented Generation」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Retrieval Augmented Generation</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 4件、IMG: 4件

- [details 2](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)
- [007_contextual.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559861/007_contextual.ipynb)
- [report.md (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559861/report.md)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-55" name="lesson-55"></a>

## 55. RAGのクイズ（Quiz on Retrieval Augmented Generation）

> 原題: `Quiz on Retrieval Augmented Generation` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289277)

### 概要

このレッスン「Quiz on Retrieval Augmented Generation」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Quiz on Retrieval Augmented Generation」です。
- 章は「Retrieval Augmented Generation」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Retrieval Augmented Generation</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

---

# 第8章 Claudeの機能（Features of Claude）

<a id="lesson-56" name="lesson-56"></a>

## 56. 拡張思考（Extended thinking）

> 原題: `Extended thinking` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289197)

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

A: 4件、IMG: 5件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748621012%2F08_-_001_-_Extended_Thinking_01.1748621012415.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748621013%2F08_-_001_-_Extended_Thinking_03.1748621013540.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748621014%2F08_-_001_-_Extended_Thinking_04.1748621014052.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748621015%2F08_-_001_-_Extended_Thinking_05.1748621014974.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748621016%2F08_-_001_-_Extended_Thinking_07.1748621015793.png)
- [001_thinking_complete.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559898/001_thinking_complete.ipynb)
- [001_thinking.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559898/001_thinking.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-57" name="lesson-57"></a>

## 57. 画像サポート（Image support）

> 原題: `Image support` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289203)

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

A: 4件、VIDEO: 1件、IMG: 6件

- [details 2](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)
- [002_images.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559936/002_images.ipynb)
- [images.zip (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559936/images.zip)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-58" name="lesson-58"></a>

## 58. PDFサポート（PDF support）

> 原題: `PDF support` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289198)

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

A: 3件、VIDEO: 1件

- [details 1](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)
- [earth.pdf (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559956/earth.pdf)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-59" name="lesson-59"></a>

## 59. 引用（Citations）

> 原題: `Citations` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289202)

### 概要

このレッスン「Citations」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Citations」です。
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

A: 4件、IMG: 2件

- [details 2](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)
- [earth.pdf (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559967/earth.pdf)
- [002_citations_complete.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559974/002_citations_complete.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-60" name="lesson-60"></a>

## 60. プロンプトのキャッシュ（Prompt caching）

> 原題: `Prompt caching` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289196)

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

A: 2件、IMG: 8件

- [details](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-61" name="lesson-61"></a>

## 61. プロンプトキャッシュのルール（Rules of prompt caching）

> 原題: `Rules of prompt caching` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289194)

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

A: 2件、VIDEO: 1件、IMG: 6件

- [details](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-62" name="lesson-62"></a>

## 62. プロンプトキャッシュの実行（Prompt caching in action）

> 原題: `Prompt caching in action` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289200)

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

A: 3件、VIDEO: 1件、IMG: 1件

- [details 1](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)
- [003_caching.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748559983/003_caching.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-63" name="lesson-63"></a>

## 63. Claudeの機能に関するクイズ（Quiz on features of Claude）

> 原題: `Quiz on features of Claude` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289275)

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

<a id="lesson-64" name="lesson-64"></a>

## 64. MCPの紹介（Introducing MCP）

> 原題: `Introducing MCP` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289201)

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

A: 2件、IMG: 6件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748621139%2F09_-_001_-_Introducing_MCP_01.1748621139100.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748621140%2F09_-_001_-_Introducing_MCP_03.1748621139961.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748621140%2F09_-_001_-_Introducing_MCP_05.1748621140571.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748621141%2F09_-_001_-_Introducing_MCP_08.1748621141166.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748621141%2F09_-_001_-_Introducing_MCP_09.1748621141761.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748621143%2F09_-_001_-_Introducing_MCP_12.1748621142800.png)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-65" name="lesson-65"></a>

## 65. MCPクライアント（MCP clients）

> 原題: `MCP clients` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289204)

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

A: 2件、VIDEO: 1件、IMG: 13件

- [details](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-66" name="lesson-66"></a>

## 66. プロジェクトのセットアップ（Project setup）

> 原題: `Project setup` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289199)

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

A: 4件、VIDEO: 1件、IMG: 3件

- [details 2](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)
- [cli_project.zip (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748560110/cli_project.zip)
- [cli_project_COMPLETE.zip (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748560110/cli_project_COMPLETE.zip)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-67" name="lesson-67"></a>

## 67. MCPによるツールの定義（Defining tools with MCP）

> 原題: `Defining tools with MCP` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289235)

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

- [details](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-68" name="lesson-68"></a>

## 68. サーバーインスペクター（The server inspector）

> 原題: `The server inspector` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289207)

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

A: 2件、VIDEO: 1件、IMG: 6件

- [details](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-69" name="lesson-69"></a>

## 69. クライアントの実装（Implementing a client）

> 原題: `Implementing a client` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289206)

### 概要

このレッスン「Implementing a client」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Implementing a client」です。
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

- [details](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-70" name="lesson-70"></a>

## 70. リソースの定義（Defining resources）

> 原題: `Defining resources` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289248)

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

A: 2件、VIDEO: 1件、IMG: 3件

- [details](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-71" name="lesson-71"></a>

## 71. リソースへのアクセス（Accessing resources）

> 原題: `Accessing resources` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289247)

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

A: 2件、VIDEO: 1件、IMG: 2件

- [details](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-72" name="lesson-72"></a>

## 72. プロンプトの定義（Defining prompts）

> 原題: `Defining prompts` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289249)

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

A: 2件、VIDEO: 1件、IMG: 3件

- [details](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-73" name="lesson-73"></a>

## 73. クライアントへのプロンプト（Prompts in the client）

> 原題: `Prompts in the client` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289209)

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

A: 2件、VIDEO: 1件、IMG: 2件

- [details](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-74" name="lesson-74"></a>

## 74. MCPのレビュー（MCP review）

> 原題: `MCP review` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289205)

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

A: 2件、IMG: 3件

- [details](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-75" name="lesson-75"></a>

## 75. Model Context Protocolのクイズ（Quiz on Model Context Protocol）

> 原題: `Quiz on Model Context Protocol` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289276)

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

<a id="lesson-76" name="lesson-76"></a>

## 76. Anthropicアプリ（Anthropic apps）

> 原題: `Anthropic apps` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289230)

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

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-77" name="lesson-77"></a>

## 77. Claude Codeのセットアップ（Claude Code setup）

> 原題: `Claude Code setup` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289232)

### 概要

このレッスン「Claude Code setup」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Claude Code setup」です。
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

VIDEO: 1件

- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-78" name="lesson-78"></a>

## 78. Claude Codeの実践（Claude Code in action）

> 原題: `Claude Code in action` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289246)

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

A: 3件、VIDEO: 1件

- [app_starter.zip (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1748560168/app_starter.zip)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-79" name="lesson-79"></a>

## 79. MCPサーバーによる拡張（Enhancements with MCP servers）

> 原題: `Enhancements with MCP servers` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289231)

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

VIDEO: 1件

- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-80" name="lesson-80"></a>

## 80. Claude Codeの並列化（Parallelizing Claude Code）

> 原題: `Parallelizing Claude Code` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289241)

### 概要

このレッスン「Parallelizing Claude Code」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Parallelizing Claude Code」です。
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

- 出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。内容は推測で補っていません。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-google-vertex/289241)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-google-vertex/289241)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-google-vertex/289241)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-google-vertex/289241)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-google-vertex/289241)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-google-vertex/289241)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-with-google-vertex/289241)。

[↑ 目次へ戻る](#目次)

<a id="lesson-81" name="lesson-81"></a>

## 81. 自動デバッグ（Automated debugging）

> 原題: `Automated debugging` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289238)

### 概要

このレッスン「Automated debugging」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Automated debugging」です。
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

VIDEO: 1件

- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-82" name="lesson-82"></a>

## 82. コンピューター利用（Computer use）

> 原題: `Computer use` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289233)

### 概要

このレッスン「Computer use」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Computer use」です。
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

VIDEO: 1件

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-83" name="lesson-83"></a>

## 83. コンピューターの仕組み（How computer use works）

> 原題: `How computer use works` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289234)

### 概要

このレッスン「How computer use works」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「How computer use works」です。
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

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

---

# 第11章 エージェントとワークフロー（Agents and workflows）

<a id="lesson-84" name="lesson-84"></a>

## 84. エージェントとワークフロー（Agents and workflows）

> 原題: `Agents and workflows` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289244)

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

A: 2件、VIDEO: 1件、IMG: 4件

- [details](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-85" name="lesson-85"></a>

## 85. 並列化ワークフロー（Parallelization workflows）

> 原題: `Parallelization workflows` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289236)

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

A: 2件、IMG: 5件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748621310%2F11_-_002_-_Parallelization_Workflows_00.1748621309724.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748621310%2F11_-_002_-_Parallelization_Workflows_05.1748621310442.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748621311%2F11_-_002_-_Parallelization_Workflows_08.1748621311079.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748621311%2F11_-_002_-_Parallelization_Workflows_11.1748621311687.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748621312%2F11_-_002_-_Parallelization_Workflows_14.1748621312246.png)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-86" name="lesson-86"></a>

## 86. ワークフローの連鎖（Chaining workflows）

> 原題: `Chaining workflows` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289239)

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

A: 2件、VIDEO: 1件、IMG: 7件

- [details](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-87" name="lesson-87"></a>

## 87. ワークフローのルーティング（Routing workflows）

> 原題: `Routing workflows` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289242)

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

A: 2件、VIDEO: 1件、IMG: 5件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748621308%2F11_-_004_-_Routing_Workflows_02.1748621308227.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748621309%2F11_-_004_-_Routing_Workflows_07.1748621309328.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748621310%2F11_-_004_-_Routing_Workflows_13.1748621310166.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748621311%2F11_-_004_-_Routing_Workflows_15.1748621310784.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748621311%2F11_-_004_-_Routing_Workflows_17.1748621311460.png)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-88" name="lesson-88"></a>

## 88. エージェントとツール（Agents and tools）

> 原題: `Agents and tools` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289243)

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

- [details](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-89" name="lesson-89"></a>

## 89. 環境の検査（Environment inspection）

> 原題: `Environment inspection` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289237)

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

A: 2件、VIDEO: 1件、IMG: 2件

- [details](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-90" name="lesson-90"></a>

## 90. ワークフローとエージェント（Workflows vs agents）

> 原題: `Workflows vs agents` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289245)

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

A: 2件、VIDEO: 1件、IMG: 1件

- [details](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-91" name="lesson-91"></a>

## 91. エージェントとワークフローのクイズ（Quiz on agents and workflows）

> 原題: `Quiz on agents and workflows` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289274)

### 概要

このレッスン「Quiz on agents and workflows」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Quiz on agents and workflows」です。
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

<a id="lesson-92" name="lesson-92"></a>

## 92. 最終評価クイズ（Final assessment quiz）

> 原題: `Final assessment quiz` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/290880)

### 概要

このレッスン「Final assessment quiz」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Final assessment quiz」です。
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

<a id="lesson-93" name="lesson-93"></a>

## 93. コースまとめ（Course Wrap Up）

> 原題: `Course Wrap Up` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex/289240)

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

VIDEO: 1件

- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

