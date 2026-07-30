# Amazon BedrockでClaudeを使う（Claude with Amazon Bedrock）

[← 全講座一覧](../README.md)

> 原題: `Claude with Amazon Bedrock`

Anthropic Academy「Amazon BedrockでClaudeを使う（Claude with Amazon Bedrock）」を、取得できた原文の意味を保ちながら日本語の学習教材として再構成したものです。これはAnthropic公式の日本語訳ではありません。

**全レッスンをこの1ページにまとめています。** 上から順に読み進められます。

- レッスン数: 83
- 日本語へ再構成したレッスン: 0
- 取得本文が不足し、内容を明示できなかったレッスン: 83
- 出典講座: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock)
- 取得日: 2026-07-30

## 目次

**第1章 コース紹介（Course introduction）**

1. [コースの紹介（Introduction to the course）](#lesson-01)
2. [Claudeモデルの概要（Overview of Claude Models）](#lesson-02)

**第2章 APIとの作業（Working with the API）**

3. [APIへのアクセス（Accessing the API）](#lesson-03)
4. [リクエストの送信（Making a request）](#lesson-04)
5. [マルチターン会話（Multi-Turn conversations）](#lesson-05)
6. [チャットボット演習（Chat bot exercise）](#lesson-06)
7. [システムプロンプト（System prompts）](#lesson-07)
8. [システムプロンプトの演習（System prompt exercise）](#lesson-08)
9. [温度（Temperature）](#lesson-09)
10. [ストリーミング（Streaming）](#lesson-10)
11. [モデル出力の制御（Controlling model output）](#lesson-11)
12. [構造化データ（Structured data）](#lesson-12)
13. [構造化データの演習（Structured data exercise）](#lesson-13)
14. [APIの利用に関するクイズ（Quiz on working with the API）](#lesson-14)

**第3章 プロンプト評価（Prompt evaluations）**

15. [プロンプト評価（Prompt evaluation）](#lesson-15)
16. [典型的な評価ワークフロー（A typical eval workflow）](#lesson-16)
17. [テストデータセットの生成（Generating test datasets）](#lesson-17)
18. [評価の実行（Running the eval）](#lesson-18)
19. [モデルベースの評価（Model based grading）](#lesson-19)
20. [コードベースの評価（Code based grading）](#lesson-20)
21. [プロンプト評価の演習（Exercise on prompt evals）](#lesson-21)
22. [プロンプト評価に関するクイズ（Quiz on prompt evaluations）](#lesson-22)

**第4章 プロンプトエンジニアリング（Prompt engineering）**

23. [プロンプトエンジニアリング（Prompt engineering）](#lesson-23)
24. [明確かつ直接的に伝える（Being clear and direct）](#lesson-24)
25. [具体的に伝える（Being specific）](#lesson-25)
26. [XMLタグによる構造化（Structure with XML tags）](#lesson-26)
27. [例の提供（Providing examples）](#lesson-27)
28. [プロンプティングの演習（Exercise on prompting）](#lesson-28)
29. [プロンプトエンジニアリングのクイズ（Quiz on prompt engineering）](#lesson-29)

**第5章 ツールの使用（Tool use）**

30. [ツール利用の紹介（Introducing tool use）](#lesson-30)
31. [ツール関数（Tool functions）](#lesson-31)
32. [ツールのためのJSON Schema（JSON Schema for tools）](#lesson-32)
33. [ツール使用の応答の処理（Handling tool use responses）](#lesson-33)
34. [ツール関数の実行（Running tool functions）](#lesson-34)
35. [ツール結果の送信（Sending tool results）](#lesson-35)
36. [ツールを使ったマルチターン会話（Multi-Turn conversations with tools）](#lesson-36)
37. [複数のツールの追加（Adding multiple tools）](#lesson-37)
38. [バッチツール利用（Batch tool use）](#lesson-38)
39. [ツールを使った構造化データ（Structured data with tools）](#lesson-39)
40. [柔軟なツール抽出（Flexible tool extraction）](#lesson-40)
41. [テキストエディタツール（The text editor tool）](#lesson-41)
42. [ツール利用のクイズ（Quiz on tool use）](#lesson-42)

**第6章 検索拡張生成（Retrieval Augmented Generation）**

43. [RAGの紹介（Introducing Retrieval Augmented Generation）](#lesson-43)
44. [テキストチャンキング戦略（Text chunking strategies）](#lesson-44)
45. [テキスト埋め込み（Text embeddings）](#lesson-45)
46. [RAGの完全な流れ（The full RAG flow）](#lesson-46)
47. [RAGフローの実装（Implementing the RAG flow）](#lesson-47)
48. [BM25語彙検索（BM25 lexical search）](#lesson-48)
49. [マルチ検索RAGパイプライン（A multi-search RAG pipeline）](#lesson-49)
50. [結果のリランキング（Reranking results）](#lesson-50)
51. [文脈的検索（Contextual retrieval）](#lesson-51)
52. [RAGのクイズ（Quiz on Retrieval Augmented Generation）](#lesson-52)

**第7章 Claudeの機能（Features of Claude）**

53. [拡張思考（Extended thinking）](#lesson-53)
54. [画像サポート（Image support）](#lesson-54)
55. [PDFサポート（PDF support）](#lesson-55)
56. [引用（Citations）](#lesson-56)
57. [プロンプトのキャッシュ（Prompt caching）](#lesson-57)
58. [プロンプトキャッシュのルール（Rules of prompt caching）](#lesson-58)
59. [プロンプトキャッシュの実行（Prompt caching in action）](#lesson-59)
60. [Claudeの機能に関するクイズ（Quiz on features of Claude）](#lesson-60)

**第8章 モデルコンテキストプロトコル（Model Context Protocol）**

61. [MCPの紹介（Introducing MCP）](#lesson-61)
62. [MCPクライアント（MCP clients）](#lesson-62)
63. [プロジェクトのセットアップ（Project setup）](#lesson-63)
64. [MCPによるツールの定義（Defining tools with MCP）](#lesson-64)
65. [サーバーインスペクター（The server inspector）](#lesson-65)
66. [クライアントの実装（Implementing a client）](#lesson-66)
67. [リソースの定義（Defining resources）](#lesson-67)
68. [リソースへのアクセス（Accessing resources）](#lesson-68)
69. [プロンプトの定義（Defining prompts）](#lesson-69)
70. [クライアントへのプロンプト（Prompts in the client）](#lesson-70)
71. [MCPのレビュー（MCP review）](#lesson-71)
72. [Model Context Protocolのクイズ（Quiz on Model Context Protocol）](#lesson-72)

**第9章 エージェント（Agents）**

73. [エージェントの概要（Agents overview）](#lesson-73)
74. [Claude Codeのセットアップ（Claude Code setup）](#lesson-74)
75. [Claude Codeの実践（Claude Code in action）](#lesson-75)
76. [MCPサーバーによる拡張（Enhancements with MCP servers）](#lesson-76)
77. [Claude Codeの並列化（Parallelizing Claude Code）](#lesson-77)
78. [自動デバッグ（Automated debugging）](#lesson-78)
79. [コンピューター利用（Computer Use）](#lesson-79)
80. [コンピューターの仕組み（How Computer Use works）](#lesson-80)
81. [エージェントの特性（Qualities of agents）](#lesson-81)

**第10章 最終評価（Final assessment）**

82. [最終評価クイズ（Final assessment quiz）](#lesson-82)

**第11章 まとめ（Wrap up）**

83. [コースまとめ（Course wrap up）](#lesson-83)

---

# 第1章 コース紹介（Course introduction）

<a id="lesson-01" name="lesson-01"></a>

## 1. コースの紹介（Introduction to the course）

> 原題: `Introduction to the course` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/241929)

### 概要

このレッスン「Introduction to the course」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Introduction to the course」です。
- 章は「Course introduction」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Course introduction</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、VIDEO: 1件

- [details](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-02" name="lesson-02"></a>

## 2. Claudeモデルの概要（Overview of Claude Models）

> 原題: `Overview of Claude Models` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/303332)

### 概要

このレッスン「Overview of Claude Models」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Overview of Claude Models」です。
- 章は「Course introduction」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Course introduction</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 3件、VIDEO: 1件、IMG: 2件

- [details](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)
- [read more in the launch announcement](https://www.anthropic.com/news/claude-fable-5-mythos-5)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

---

# 第2章 APIとの作業（Working with the API）

<a id="lesson-03" name="lesson-03"></a>

## 3. APIへのアクセス（Accessing the API）

> 原題: `Accessing the API` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276716)

### 概要

このレッスン「Accessing the API」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Accessing the API」です。
- 章は「Working with the API」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Working with the API</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、IMG: 4件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748557570%2F05_-_001_-_Accessing_the_API_02.1748557570066.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748557570%2F05_-_001_-_Accessing_the_API_03.1748557570599.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748557571%2F05_-_001_-_Accessing_the_API_04.1748557571285.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748557572%2F05_-_001_-_Accessing_the_API_08.1748557571907.png)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-04" name="lesson-04"></a>

## 4. リクエストの送信（Making a request）

> 原題: `Making a request` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276719)

### 概要

このレッスン「Making a request」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Making a request」です。
- 章は「Working with the API」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Working with the API</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 4件、IMG: 7件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748557580%2F05_-_002_-_Making_a_Request_04.1748557580294.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748557581%2F05_-_002_-_Making_a_Request_05.1748557580814.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748557581%2F05_-_002_-_Making_a_Request_06.1748557581635.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748557582%2F05_-_002_-_Making_a_Request_07.1748557582083.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748557583%2F05_-_002_-_Making_a_Request_10.1748557583183.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748557584%2F05_-_002_-_Making_a_Request_18.1748557583888.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748557584%2F05_-_002_-_Making_a_Request_17.1748557584391.png)
- [001_Api_Requests.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745960047/001_Api_Requests.ipynb)
- [001_Api_Requests_complete.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic/assets/1752091299/001_Api_Requests_complete.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-05" name="lesson-05"></a>

## 5. マルチターン会話（Multi-Turn conversations）

> 原題: `Multi-Turn conversations` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276722)

### 概要

このレッスン「Multi-Turn conversations」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Multi-Turn conversations」です。
- 章は「Working with the API」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Working with the API</details>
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

<a id="lesson-06" name="lesson-06"></a>

## 6. チャットボット演習（Chat bot exercise）

> 原題: `Chat bot exercise` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276725)

### 概要

このレッスン「Chat bot exercise」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Chat bot exercise」です。
- 章は「Working with the API」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Working with the API</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

VIDEO: 1件

- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-07" name="lesson-07"></a>

## 7. システムプロンプト（System prompts）

> 原題: `System prompts` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276726)

### 概要

このレッスン「System prompts」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「System prompts」です。
- 章は「Working with the API」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Working with the API</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 4件、IMG: 5件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748557628%2F05_-_005_-_System_Prompts_00.1748557628015.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748557629%2F05_-_005_-_System_Prompts_05.1748557629207.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748557629%2F05_-_005_-_System_Prompts_07.1748557629765.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748557631%2F05_-_005_-_System_Prompts_11.1748557630855.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748557631%2F05_-_005_-_System_Prompts_15.1748557631341.png)
- [002_System_Messages.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745960159/002_System_Messages.ipynb)
- [002_System_Messages_complete.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745960159/002_System_Messages_complete.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-08" name="lesson-08"></a>

## 8. システムプロンプトの演習（System prompt exercise）

> 原題: `System prompt exercise` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276717)

### 概要

このレッスン「System prompt exercise」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「System prompt exercise」です。
- 章は「Working with the API」です。
- 出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Working with the API</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。内容は推測で補っていません。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276717)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276717)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276717)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276717)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276717)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276717)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276717)。

[↑ 目次へ戻る](#目次)

<a id="lesson-09" name="lesson-09"></a>

## 9. 温度（Temperature）

> 原題: `Temperature` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276720)

### 概要

このレッスン「Temperature」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Temperature」です。
- 章は「Working with the API」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Working with the API</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、IMG: 4件

- [details](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-10" name="lesson-10"></a>

## 10. ストリーミング（Streaming）

> 原題: `Streaming` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276721)

### 概要

このレッスン「Streaming」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Streaming」です。
- 章は「Working with the API」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Working with the API</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 4件、IMG: 3件

- [details 2](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)
- [003_Streaming_complete.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745960248/003_Streaming_complete.ipynb)
- [003_Streaming.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745960248/003_Streaming.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-11" name="lesson-11"></a>

## 11. モデル出力の制御（Controlling model output）

> 原題: `Controlling model output` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276723)

### 概要

このレッスン「Controlling model output」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Controlling model output」です。
- 章は「Working with the API」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Working with the API</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 4件、IMG: 3件

- [details 2](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)
- [004_Controlling_Output_complete.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745960360/004_Controlling_Output_complete.ipynb)
- [004_Controlling_Output.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745960361/004_Controlling_Output.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-12" name="lesson-12"></a>

## 12. 構造化データ（Structured data）

> 原題: `Structured data` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276724)

### 概要

このレッスン「Structured data」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Structured data」です。
- 章は「Working with the API」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Working with the API</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、IMG: 2件

- [details](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-13" name="lesson-13"></a>

## 13. 構造化データの演習（Structured data exercise）

> 原題: `Structured data exercise` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276718)

### 概要

このレッスン「Structured data exercise」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Structured data exercise」です。
- 章は「Working with the API」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Working with the API</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-14" name="lesson-14"></a>

## 14. APIの利用に関するクイズ（Quiz on working with the API）

> 原題: `Quiz on working with the API` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/289293)

### 概要

このレッスン「Quiz on working with the API」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Quiz on working with the API」です。
- 章は「Working with the API」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Working with the API</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

---

# 第3章 プロンプト評価（Prompt evaluations）

<a id="lesson-15" name="lesson-15"></a>

## 15. プロンプト評価（Prompt evaluation）

> 原題: `Prompt evaluation` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276731)

### 概要

このレッスン「Prompt evaluation」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Prompt evaluation」です。
- 章は「Prompt evaluations」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Prompt evaluations</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、VIDEO: 1件、IMG: 2件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748557873%2F06_-_001_-_Prompt_Evaluation_00.1748557873297.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748557874%2F06_-_001_-_Prompt_Evaluation_10.1748557874098.png)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-16" name="lesson-16"></a>

## 16. 典型的な評価ワークフロー（A typical eval workflow）

> 原題: `A typical eval workflow` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276732)

### 概要

このレッスン「A typical eval workflow」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「A typical eval workflow」です。
- 章は「Prompt evaluations」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Prompt evaluations</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、IMG: 8件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748557880%2F06_-_002_-_A_Typical_Eval_Workflow_00.1748557880270.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748557881%2F06_-_002_-_A_Typical_Eval_Workflow_04.1748557881459.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748557882%2F06_-_002_-_A_Typical_Eval_Workflow_06.1748557881995.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748557882%2F06_-_002_-_A_Typical_Eval_Workflow_08.1748557882423.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748557883%2F06_-_002_-_A_Typical_Eval_Workflow_11.1748557882912.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748557883%2F06_-_002_-_A_Typical_Eval_Workflow_14.1748557883448.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748557884%2F06_-_002_-_A_Typical_Eval_Workflow_15.1748557883940.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748557884%2F06_-_002_-_A_Typical_Eval_Workflow_17.1748557884309.png)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-17" name="lesson-17"></a>

## 17. テストデータセットの生成（Generating test datasets）

> 原題: `Generating test datasets` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276733)

### 概要

このレッスン「Generating test datasets」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Generating test datasets」です。
- 章は「Prompt evaluations」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Prompt evaluations</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 5件、IMG: 2件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748557880%2F06_-_003_-_Generating_Test_Datasets_01.1748557880152.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748557880%2F06_-_003_-_Generating_Test_Datasets_05.1748557880670.png)
- [dataset.json (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745959825/dataset.json)
- [001_Prompt_Evals.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745959825/001_Prompt_Evals.ipynb)
- [001_Prompt_Evals_complete.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745959825/001_Prompt_Evals_complete.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-18" name="lesson-18"></a>

## 18. 評価の実行（Running the eval）

> 原題: `Running the eval` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276736)

### 概要

このレッスン「Running the eval」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Running the eval」です。
- 章は「Prompt evaluations」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Prompt evaluations</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、VIDEO: 1件、IMG: 3件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748557882%2F06_-_004_-_Running_the_Eval_00.1748557882127.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748557883%2F06_-_004_-_Running_the_Eval_18.1748557883215.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748557883%2F06_-_004_-_Running_the_Eval_01.1748557883610.png)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-19" name="lesson-19"></a>

## 19. モデルベースの評価（Model based grading）

> 原題: `Model based grading` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276738)

### 概要

このレッスン「Model based grading」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Model based grading」です。
- 章は「Prompt evaluations」です。
- 出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Prompt evaluations</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。</details>

### 利用可能な素材

A: 2件、IMG: 3件

- [details](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。内容は推測で補っていません。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276738)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276738)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276738)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276738)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276738)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276738)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276738)。

[↑ 目次へ戻る](#目次)

<a id="lesson-20" name="lesson-20"></a>

## 20. コードベースの評価（Code based grading）

> 原題: `Code based grading` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276735)

### 概要

このレッスン「Code based grading」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Code based grading」です。
- 章は「Prompt evaluations」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Prompt evaluations</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、IMG: 1件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748557928%2F06_-_006_-_Code_Based_Grading_00.1748557927749.png)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-21" name="lesson-21"></a>

## 21. プロンプト評価の演習（Exercise on prompt evals）

> 原題: `Exercise on prompt evals` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276734)

### 概要

このレッスン「Exercise on prompt evals」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Exercise on prompt evals」です。
- 章は「Prompt evaluations」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Prompt evaluations</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-22" name="lesson-22"></a>

## 22. プロンプト評価に関するクイズ（Quiz on prompt evaluations）

> 原題: `Quiz on prompt evaluations` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/289297)

### 概要

このレッスン「Quiz on prompt evaluations」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Quiz on prompt evaluations」です。
- 章は「Prompt evaluations」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Prompt evaluations</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

---

# 第4章 プロンプトエンジニアリング（Prompt engineering）

<a id="lesson-23" name="lesson-23"></a>

## 23. プロンプトエンジニアリング（Prompt engineering）

> 原題: `Prompt engineering` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276749)

### 概要

このレッスン「Prompt engineering」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Prompt engineering」です。
- 章は「Prompt engineering」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Prompt engineering</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 4件、IMG: 3件

- [details 2](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)
- [002_prompting_completed.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1746565669/002_prompting_completed.ipynb)
- [001_prompting.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1746565669/001_prompting.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-24" name="lesson-24"></a>

## 24. 明確かつ直接的に伝える（Being clear and direct）

> 原題: `Being clear and direct` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276743)

### 概要

このレッスン「Being clear and direct」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Being clear and direct」です。
- 章は「Prompt engineering」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Prompt engineering</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、IMG: 1件

- [details](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-25" name="lesson-25"></a>

## 25. 具体的に伝える（Being specific）

> 原題: `Being specific` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276745)

### 概要

このレッスン「Being specific」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Being specific」です。
- 章は「Prompt engineering」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Prompt engineering</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、IMG: 3件

- [details](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-26" name="lesson-26"></a>

## 26. XMLタグによる構造化（Structure with XML tags）

> 原題: `Structure with XML tags` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276744)

### 概要

このレッスン「Structure with XML tags」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Structure with XML tags」です。
- 章は「Prompt engineering」です。
- 出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Prompt engineering</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。</details>

### 利用可能な素材

A: 2件、IMG: 2件

- [details](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。内容は推測で補っていません。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276744)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276744)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276744)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276744)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276744)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276744)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276744)。

[↑ 目次へ戻る](#目次)

<a id="lesson-27" name="lesson-27"></a>

## 27. 例の提供（Providing examples）

> 原題: `Providing examples` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276747)

### 概要

このレッスン「Providing examples」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Providing examples」です。
- 章は「Prompt engineering」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Prompt engineering</details>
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

## 28. プロンプティングの演習（Exercise on prompting）

> 原題: `Exercise on prompting` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276746)

### 概要

このレッスン「Exercise on prompting」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Exercise on prompting」です。
- 章は「Prompt engineering」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Prompt engineering</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 3件、VIDEO: 1件

- [details 1](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)
- [003_exercise.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745958132/003_exercise.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-29" name="lesson-29"></a>

## 29. プロンプトエンジニアリングのクイズ（Quiz on prompt engineering）

> 原題: `Quiz on prompt engineering` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/289298)

### 概要

このレッスン「Quiz on prompt engineering」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Quiz on prompt engineering」です。
- 章は「Prompt engineering」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Prompt engineering</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

---

# 第5章 ツールの使用（Tool use）

<a id="lesson-30" name="lesson-30"></a>

## 30. ツール利用の紹介（Introducing tool use）

> 原題: `Introducing tool use` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276756)

### 概要

このレッスン「Introducing tool use」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Introducing tool use」です。
- 章は「Tool use」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Tool use</details>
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

<a id="lesson-31" name="lesson-31"></a>

## 31. ツール関数（Tool functions）

> 原題: `Tool functions` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276757)

### 概要

このレッスン「Tool functions」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Tool functions」です。
- 章は「Tool use」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Tool use</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 4件、VIDEO: 1件、IMG: 7件

- [details 2](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)
- [001_tools.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745958328/001_tools.ipynb)
- [002_tools_complete.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745958342/002_tools_complete.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-32" name="lesson-32"></a>

## 32. ツールのためのJSON Schema（JSON Schema for tools）

> 原題: `JSON Schema for tools` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276758)

### 概要

このレッスン「JSON Schema for tools」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「JSON Schema for tools」です。
- 章は「Tool use」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Tool use</details>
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

<a id="lesson-33" name="lesson-33"></a>

## 33. ツール使用の応答の処理（Handling tool use responses）

> 原題: `Handling tool use responses` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276764)

### 概要

このレッスン「Handling tool use responses」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Handling tool use responses」です。
- 章は「Tool use」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Tool use</details>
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

<a id="lesson-34" name="lesson-34"></a>

## 34. ツール関数の実行（Running tool functions）

> 原題: `Running tool functions` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276762)

### 概要

このレッスン「Running tool functions」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Running tool functions」です。
- 章は「Tool use」です。
- 出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Tool use</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。</details>

### 利用可能な素材

A: 2件、IMG: 5件

- [details](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。内容は推測で補っていません。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276762)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276762)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276762)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276762)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276762)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276762)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276762)。

[↑ 目次へ戻る](#目次)

<a id="lesson-35" name="lesson-35"></a>

## 35. ツール結果の送信（Sending tool results）

> 原題: `Sending tool results` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276760)

### 概要

このレッスン「Sending tool results」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Sending tool results」です。
- 章は「Tool use」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Tool use</details>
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

<a id="lesson-36" name="lesson-36"></a>

## 36. ツールを使ったマルチターン会話（Multi-Turn conversations with tools）

> 原題: `Multi-Turn conversations with tools` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276759)

### 概要

このレッスン「Multi-Turn conversations with tools」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Multi-Turn conversations with tools」です。
- 章は「Tool use」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Tool use</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、IMG: 1件

- [details](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-37" name="lesson-37"></a>

## 37. 複数のツールの追加（Adding multiple tools）

> 原題: `Adding multiple tools` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276761)

### 概要

このレッスン「Adding multiple tools」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Adding multiple tools」です。
- 章は「Tool use」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Tool use</details>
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

<a id="lesson-38" name="lesson-38"></a>

## 38. バッチツール利用（Batch tool use）

> 原題: `Batch tool use` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276766)

### 概要

このレッスン「Batch tool use」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Batch tool use」です。
- 章は「Tool use」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Tool use</details>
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

<a id="lesson-39" name="lesson-39"></a>

## 39. ツールを使った構造化データ（Structured data with tools）

> 原題: `Structured data with tools` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276765)

### 概要

このレッスン「Structured data with tools」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Structured data with tools」です。
- 章は「Tool use」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Tool use</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 4件、VIDEO: 1件、IMG: 3件

- [details 2](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)
- [003_structured_data.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745958466/003_structured_data.ipynb)
- [004_structured_data_complete.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745958466/004_structured_data_complete.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-40" name="lesson-40"></a>

## 40. 柔軟なツール抽出（Flexible tool extraction）

> 原題: `Flexible tool extraction` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276763)

### 概要

このレッスン「Flexible tool extraction」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Flexible tool extraction」です。
- 章は「Tool use」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Tool use</details>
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

<a id="lesson-41" name="lesson-41"></a>

## 41. テキストエディタツール（The text editor tool）

> 原題: `The text editor tool` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276767)

### 概要

このレッスン「The text editor tool」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「The text editor tool」です。
- 章は「Tool use」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Tool use</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 4件、VIDEO: 1件、IMG: 3件

- [details 1](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)
- [https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters-anthropic-claude-messages-tool-use.html#model-parameters-anthropic-anthropic-defined-tools](https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters-anthropic-claude-messages-tool-use.html#model-parameters-anthropic-anthropic-defined-tools)
- [005_text_editor_tool.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1746807134/005_text_editor_tool.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-42" name="lesson-42"></a>

## 42. ツール利用のクイズ（Quiz on tool use）

> 原題: `Quiz on tool use` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/289296)

### 概要

このレッスン「Quiz on tool use」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Quiz on tool use」です。
- 章は「Tool use」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Tool use</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

---

# 第6章 検索拡張生成（Retrieval Augmented Generation）

<a id="lesson-43" name="lesson-43"></a>

## 43. RAGの紹介（Introducing Retrieval Augmented Generation）

> 原題: `Introducing Retrieval Augmented Generation` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276780)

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

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748559472%2F09_-_001_-_Introducing_Retrieval_Augmented_Generation_01.1748559472317.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748559473%2F09_-_001_-_Introducing_Retrieval_Augmented_Generation_04.1748559473609.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748559475%2F09_-_001_-_Introducing_Retrieval_Augmented_Generation_08.1748559474835.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748559475%2F09_-_001_-_Introducing_Retrieval_Augmented_Generation_09.1748559475445.png)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-44" name="lesson-44"></a>

## 44. テキストチャンキング戦略（Text chunking strategies）

> 原題: `Text chunking strategies` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276782)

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

A: 4件、IMG: 8件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748559481%2F09_-_002_-_Text_Chunking_Strategies_01.1748559481269.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748559482%2F09_-_002_-_Text_Chunking_Strategies_03.1748559481945.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748559482%2F09_-_002_-_Text_Chunking_Strategies_04.1748559482316.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748559482%2F09_-_002_-_Text_Chunking_Strategies_05.1748559482798.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748559484%2F09_-_002_-_Text_Chunking_Strategies_06.1748559483896.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748559485%2F09_-_002_-_Text_Chunking_Strategies_07.1748559485327.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748559485%2F09_-_002_-_Text_Chunking_Strategies_08.1748559485681.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748559486%2F09_-_002_-_Text_Chunking_Strategies_09.1748559486046.png)
- [001_chunking.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745958723/001_chunking.ipynb)
- [report.md (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745958770/report.md)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-45" name="lesson-45"></a>

## 45. テキスト埋め込み（Text embeddings）

> 原題: `Text embeddings` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276777)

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

A: 4件、VIDEO: 1件、IMG: 3件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748559464%2F09_-_003_-_Text_Embeddings_02.1748559464021.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748559465%2F09_-_003_-_Text_Embeddings_05.1748559464827.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748559465%2F09_-_003_-_Text_Embeddings_07.1748559465427.png)
- [002_embeddings.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745958812/002_embeddings.ipynb)
- [report.md (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745958824/report.md)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-46" name="lesson-46"></a>

## 46. RAGの完全な流れ（The full RAG flow）

> 原題: `The full RAG flow` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276774)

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

A: 2件、VIDEO: 1件、IMG: 9件

- [details](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-47" name="lesson-47"></a>

## 47. RAGフローの実装（Implementing the RAG flow）

> 原題: `Implementing the RAG flow` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276781)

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

A: 5件、IMG: 1件

- [details 3](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)
- [003_vectordb_completed.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745958923/003_vectordb_completed.ipynb)
- [003_vectordb.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745958923/003_vectordb.ipynb)
- [report.md (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745958923/report.md)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-48" name="lesson-48"></a>

## 48. BM25語彙検索（BM25 lexical search）

> 原題: `BM25 lexical search` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276776)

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

A: 5件、IMG: 3件

- [details 3](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)
- [004_bm25.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745959015/004_bm25.ipynb)
- [report.md (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745959015/report.md)
- [004_bm25_completed.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745959031/004_bm25_completed.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-49" name="lesson-49"></a>

## 49. マルチ検索RAGパイプライン（A multi-search RAG pipeline）

> 原題: `A multi-search RAG pipeline` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276779)

### 概要

このレッスン「A multi-search RAG pipeline」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「A multi-search RAG pipeline」です。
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

A: 5件、IMG: 11件

- [details 3](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)
- [005_hybrid_completed.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745959129/005_hybrid_completed.ipynb)
- [005_hybrid.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745959129/005_hybrid.ipynb)
- [report.md (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745959129/report.md)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-50" name="lesson-50"></a>

## 50. 結果のリランキング（Reranking results）

> 原題: `Reranking results` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276775)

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

A: 4件、VIDEO: 1件、IMG: 1件

- [details 2](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)
- [006_reranking.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745959218/006_reranking.ipynb)
- [report.md (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745959263/report.md)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-51" name="lesson-51"></a>

## 51. 文脈的検索（Contextual retrieval）

> 原題: `Contextual retrieval` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276778)

### 概要

このレッスン「Contextual retrieval」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Contextual retrieval」です。
- 章は「Retrieval Augmented Generation」です。
- 出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Retrieval Augmented Generation</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。</details>

### 利用可能な素材

A: 4件、IMG: 3件

- [details 2](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)
- [007_contextual.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745959277/007_contextual.ipynb)
- [report.md (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745959277/report.md)

### 翻訳・要約できなかった箇所

- 出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。内容は推測で補っていません。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276778)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276778)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276778)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276778)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276778)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276778)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276778)。

[↑ 目次へ戻る](#目次)

<a id="lesson-52" name="lesson-52"></a>

## 52. RAGのクイズ（Quiz on Retrieval Augmented Generation）

> 原題: `Quiz on Retrieval Augmented Generation` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/289295)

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

# 第7章 Claudeの機能（Features of Claude）

<a id="lesson-53" name="lesson-53"></a>

## 53. 拡張思考（Extended thinking）

> 原題: `Extended thinking` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276788)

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

A: 4件、VIDEO: 1件、IMG: 4件

- [details 2](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)
- [001_thinking_completed.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745959310/001_thinking_completed.ipynb)
- [001_thinking.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745959310/001_thinking.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-54" name="lesson-54"></a>

## 54. 画像サポート（Image support）

> 原題: `Image support` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276789)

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

A: 5件、IMG: 6件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748559593%2F10_-_002_-_Image_Support_01.1748559593554.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748559594%2F10_-_002_-_Image_Support_03.1748559594058.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748559594%2F10_-_002_-_Image_Support_04.1748559594501.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748559595%2F10_-_002_-_Image_Support_05.1748559595686.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748559596%2F10_-_002_-_Image_Support_07.1748559596109.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748559596%2F10_-_002_-_Image_Support_08.1748559596731.png)
- [002_images.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745959328/002_images.ipynb)
- [002_images_completed.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745959328/002_images_completed.ipynb)
- [images.zip (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745959377/images.zip)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-55" name="lesson-55"></a>

## 55. PDFサポート（PDF support）

> 原題: `PDF support` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/308839)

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

A: 4件、VIDEO: 1件

- [details 2](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)
- [003_pdf.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic/assets/1752095335/003_pdf.ipynb)
- [earth.pdf (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic/assets/1752095335/earth.pdf)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-56" name="lesson-56"></a>

## 56. 引用（Citations）

> 原題: `Citations` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/308840)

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

A: 2件

- [details](https://anthropic.skilljar.com/#)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-57" name="lesson-57"></a>

## 57. プロンプトのキャッシュ（Prompt caching）

> 原題: `Prompt caching` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276786)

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

- [details](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-58" name="lesson-58"></a>

## 58. プロンプトキャッシュのルール（Rules of prompt caching）

> 原題: `Rules of prompt caching` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276785)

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

A: 2件、VIDEO: 1件、IMG: 8件

- [details](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-59" name="lesson-59"></a>

## 59. プロンプトキャッシュの実行（Prompt caching in action）

> 原題: `Prompt caching in action` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276787)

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

A: 4件

- [details 2](https://anthropic.skilljar.com/#)
- [003_caching.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745959473/003_caching.ipynb)
- [003_caching_completed.ipynb (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1745959473/003_caching_completed.ipynb)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-60" name="lesson-60"></a>

## 60. Claudeの機能に関するクイズ（Quiz on features of Claude）

> 原題: `Quiz on features of Claude` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/289300)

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

# 第8章 モデルコンテキストプロトコル（Model Context Protocol）

<a id="lesson-61" name="lesson-61"></a>

## 61. MCPの紹介（Introducing MCP）

> 原題: `Introducing MCP` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276798)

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

- [details](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-62" name="lesson-62"></a>

## 62. MCPクライアント（MCP clients）

> 原題: `MCP clients` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276793)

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

A: 2件、IMG: 14件

- [details](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-63" name="lesson-63"></a>

## 63. プロジェクトのセットアップ（Project setup）

> 原題: `Project setup` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276792)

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

A: 4件、IMG: 3件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748559636%2F11_-_003_-_Project_Setup_00.1748559636228.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748559636%2F11_-_003_-_Project_Setup_04.1748559636686.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748559637%2F11_-_003_-_Project_Setup_06.1748559637087.png)
- [cli_starter.zip (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1746820176/cli_starter.zip)
- [cli_project_complete.zip (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1746820308/cli_project_complete.zip)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-64" name="lesson-64"></a>

## 64. MCPによるツールの定義（Defining tools with MCP）

> 原題: `Defining tools with MCP` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276800)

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

<a id="lesson-65" name="lesson-65"></a>

## 65. サーバーインスペクター（The server inspector）

> 原題: `The server inspector` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276796)

### 概要

このレッスン「The server inspector」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「The server inspector」です。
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

A: 2件、IMG: 3件

- [details](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。内容は推測で補っていません。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276796)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276796)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276796)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276796)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276796)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276796)。[Anthropic Academyで元ページを確認する](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276796)。

[↑ 目次へ戻る](#目次)

<a id="lesson-66" name="lesson-66"></a>

## 66. クライアントの実装（Implementing a client）

> 原題: `Implementing a client` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276802)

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

A: 2件、VIDEO: 1件、IMG: 3件

- [details](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-67" name="lesson-67"></a>

## 67. リソースの定義（Defining resources）

> 原題: `Defining resources` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276799)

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

<a id="lesson-68" name="lesson-68"></a>

## 68. リソースへのアクセス（Accessing resources）

> 原題: `Accessing resources` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276797)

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

A: 2件、VIDEO: 1件、IMG: 1件

- [details](https://anthropic.skilljar.com/#)
- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-69" name="lesson-69"></a>

## 69. プロンプトの定義（Defining prompts）

> 原題: `Defining prompts` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276801)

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

A: 2件、VIDEO: 1件、IMG: 2件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748559742%2F11_-_009_-_Defining_Prompts_07.1748559742643.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748559743%2F11_-_009_-_Defining_Prompts_18.1748559743262.png)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-70" name="lesson-70"></a>

## 70. クライアントへのプロンプト（Prompts in the client）

> 原題: `Prompts in the client` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276795)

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

<a id="lesson-71" name="lesson-71"></a>

## 71. MCPのレビュー（MCP review）

> 原題: `MCP review` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276794)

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

A: 2件、IMG: 2件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748559732%2F11_-_011_-_MCP_Review_00.1748559732788.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748559734%2F11_-_011_-_MCP_Review_17.1748559733993.png)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-72" name="lesson-72"></a>

## 72. Model Context Protocolのクイズ（Quiz on Model Context Protocol）

> 原題: `Quiz on Model Context Protocol` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/289299)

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

# 第9章 エージェント（Agents）

<a id="lesson-73" name="lesson-73"></a>

## 73. エージェントの概要（Agents overview）

> 原題: `Agents overview` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276804)

### 概要

このレッスン「Agents overview」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Agents overview」です。
- 章は「Agents」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Agents</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

VIDEO: 1件

- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-74" name="lesson-74"></a>

## 74. Claude Codeのセットアップ（Claude Code setup）

> 原題: `Claude Code setup` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276809)

### 概要

このレッスン「Claude Code setup」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Claude Code setup」です。
- 章は「Agents」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Agents</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

検出された追加素材はありません。

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-75" name="lesson-75"></a>

## 75. Claude Codeの実践（Claude Code in action）

> 原題: `Claude Code in action` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276811)

### 概要

このレッスン「Claude Code in action」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Claude Code in action」です。
- 章は「Agents」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Agents</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 3件、IMG: 4件

- [details 1](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)
- [app_starter.zip (opens in new tab)](https://cc.sj-cdn.net/instructor/4hdejjwplbrm-anthropic-poc/assets/1747172430/app_starter.zip)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-76" name="lesson-76"></a>

## 76. MCPサーバーによる拡張（Enhancements with MCP servers）

> 原題: `Enhancements with MCP servers` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276806)

### 概要

このレッスン「Enhancements with MCP servers」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Enhancements with MCP servers」です。
- 章は「Agents」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Agents</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、IMG: 4件

- [details](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-77" name="lesson-77"></a>

## 77. Claude Codeの並列化（Parallelizing Claude Code）

> 原題: `Parallelizing Claude Code` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276810)

### 概要

このレッスン「Parallelizing Claude Code」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Parallelizing Claude Code」です。
- 章は「Agents」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Agents</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、IMG: 10件

- [details](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-78" name="lesson-78"></a>

## 78. 自動デバッグ（Automated debugging）

> 原題: `Automated debugging` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276812)

### 概要

このレッスン「Automated debugging」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Automated debugging」です。
- 章は「Agents」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Agents</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、IMG: 3件

- [details](https://anthropic.skilljar.com/#)
- [IMG](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。

[↑ 目次へ戻る](#目次)

<a id="lesson-79" name="lesson-79"></a>

## 79. コンピューター利用（Computer Use）

> 原題: `Computer Use` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276807)

### 概要

このレッスン「Computer Use」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Computer Use」です。
- 章は「Agents」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Agents</details>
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

<a id="lesson-80" name="lesson-80"></a>

## 80. コンピューターの仕組み（How Computer Use works）

> 原題: `How Computer Use works` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276805)

### 概要

このレッスン「How Computer Use works」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「How Computer Use works」です。
- 章は「Agents」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Agents</details>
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

<a id="lesson-81" name="lesson-81"></a>

## 81. エージェントの特性（Qualities of agents）

> 原題: `Qualities of agents` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276808)

### 概要

このレッスン「Qualities of agents」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Qualities of agents」です。
- 章は「Agents」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Agents</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

A: 2件、VIDEO: 1件、IMG: 4件

- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748559833%2F12_-_009_-_Qualities_of_Agents_02.1748559833134.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748559833%2F12_-_009_-_Qualities_of_Agents_07.1748559833660.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748559834%2F12_-_009_-_Qualities_of_Agents_09.1748559834119.png)
- [IMG](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2Fa46l9irobhg0f5webscixp0bs%2Fpublic%2F1748559834%2F12_-_009_-_Qualities_of_Agents_17.1748559834793.png)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

---

# 第10章 最終評価（Final assessment）

<a id="lesson-82" name="lesson-82"></a>

## 82. 最終評価クイズ（Final assessment quiz）

> 原題: `Final assessment quiz` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/290881)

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

# 第11章 まとめ（Wrap up）

<a id="lesson-83" name="lesson-83"></a>

## 83. コースまとめ（Course wrap up）

> 原題: `Course wrap up` ／ 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276827)

### 概要

このレッスン「Course wrap up」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

### 重要ポイント

- レッスン名は「Course wrap up」です。
- 章は「Wrap up」です。
- 取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。

### 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

### コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

### 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>Wrap up</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。</details>

### 利用可能な素材

VIDEO: 1件

- [VIDEO](https://anthropic.skilljar.com/)

### 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。

[↑ 目次へ戻る](#目次)

