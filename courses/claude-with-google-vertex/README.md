# Google CloudでClaudeを使う（Claude on Google Cloud）

[← 全講座一覧](../README.md)

> 原題: `Claude on Google Cloud`

Anthropic Academy「Google CloudでClaudeを使う（Claude on Google Cloud）」を、取得できた原文の意味を保ちながら日本語の学習教材として再構成したものです。これはAnthropic公式の日本語訳ではありません。

- レッスン数: 93
- 日本語へ再構成したレッスン: 1
- 取得本文が不足し、内容を明示できなかったレッスン: 92
- 出典講座: [Anthropic Academy](https://anthropic.skilljar.com/claude-with-google-vertex)
- 取得日: 2026-07-30

## はじめに（Introduction）

1. [コースへようこそ（Welcome to the course）](lessons/001-welcome-to-the-course.md)

## Anthropicの概要（Anthropic overview）

2. [Claudeモデルの概要（Overview of Claude models）](lessons/002-overview-of-claude-models.md)

## APIによるClaudeへのアクセス（Accessing Claude with the API）

3. [APIへのアクセス（Accessing the API）](lessons/003-accessing-the-api.md)
4. [Vertex AI のセットアップ（Vertex AI Setup）](lessons/004-vertex-ai-setup.md)
5. [リクエストの送信（Making a request）](lessons/005-making-a-request.md)
6. [マルチターン会話（Multi-turn conversations）](lessons/006-multi-turn-conversations.md)
7. [チャット演習（Chat exercise）](lessons/007-chat-exercise.md)
8. [システムプロンプト（System prompts）](lessons/008-system-prompts.md)
9. [システムプロンプトの演習（System prompts exercise）](lessons/009-system-prompts-exercise.md)
10. [温度（Temperature）](lessons/010-temperature.md)
11. [コース満足度調査（Course satisfaction survey）](lessons/011-course-satisfaction-survey.md)
12. [レスポンスストリーミング（Response streaming）](lessons/012-response-streaming.md)
13. [モデル出力の制御（Controlling model output）](lessons/013-controlling-model-output.md)
14. [構造化データ（Structured data）](lessons/014-structured-data.md)
15. [構造化データの演習（Structured data exercise）](lessons/015-structured-data-exercise.md)
16. [APIでClaudeにアクセスするクイズ（Quiz on accessing Claude with the API）](lessons/016-quiz-on-accessing-claude-with-the-api.md)

## プロンプト評価（Prompt evaluation）

17. [プロンプト評価（Prompt evaluation）](lessons/017-prompt-evaluation.md)
18. [典型的な評価ワークフロー（A typical eval workflow）](lessons/018-a-typical-eval-workflow.md)
19. [テストデータセットの生成（Generating test datasets）](lessons/019-generating-test-datasets.md)
20. [評価の実行（Running the eval）](lessons/020-running-the-eval.md)
21. [モデルベースの評価（Model based grading）](lessons/021-model-based-grading.md)
22. [コードベースの評価（Code based grading）](lessons/022-code-based-grading.md)
23. [プロンプト評価の演習（Exercise on prompt evals）](lessons/023-exercise-on-prompt-evals.md)
24. [プロンプト評価のクイズ（Quiz on prompt evaluation）](lessons/024-quiz-on-prompt-evaluation.md)

## プロンプトエンジニアリングのテクニック（Prompt engineering techniques）

25. [プロンプトエンジニアリング（Prompt engineering）](lessons/025-prompt-engineering.md)
26. [明確かつ直接的に伝える（Being clear and direct）](lessons/026-being-clear-and-direct.md)
27. [具体的に伝える（Being specific）](lessons/027-being-specific.md)
28. [XMLタグによる構造化（Structure with XML tags）](lessons/028-structure-with-xml-tags.md)
29. [例の提供（Providing examples）](lessons/029-providing-examples.md)
30. [プロンプティングの演習（Exercise on prompting）](lessons/030-exercise-on-prompting.md)
31. [プロンプトエンジニアリングのテクニックに関するクイズ（Quiz on prompt engineering techniques）](lessons/031-quiz-on-prompt-engineering-techniques.md)

## Claudeを使ったツールの使用（Tool use with Claude）

32. [ツール利用の紹介（Introducing tool use）](lessons/032-introducing-tool-use.md)
33. [プロジェクトの概要（Project overview）](lessons/033-project-overview.md)
34. [ツール関数（Tool functions）](lessons/034-tool-functions.md)
35. [ツールスキーマ（Tool schemas）](lessons/035-tool-schemas.md)
36. [メッセージブロックの処理（Handling message blocks）](lessons/036-handling-message-blocks.md)
37. [ツール結果の送信（Sending tool results）](lessons/037-sending-tool-results.md)
38. [ツールを使ったマルチターン会話（Multi-turn conversations with tools）](lessons/038-multi-turn-conversations-with-tools.md)
39. [複数ターンの実装（Implementing multiple turns）](lessons/039-implementing-multiple-turns.md)
40. [複数のツールを使用する（Using multiple tools）](lessons/040-using-multiple-tools.md)
41. [バッチツール（The batch tool）](lessons/041-the-batch-tool.md)
42. [構造化データのためのツール（Tools for structured data）](lessons/042-tools-for-structured-data.md)
43. [テキスト編集ツール（The text edit tool）](lessons/043-the-text-edit-tool.md)
44. [ウェブ検索ツール（The web search tool）](lessons/044-the-web-search-tool.md)
45. [Claudeを使ったツール利用のクイズ（Quiz on tool use with Claude）](lessons/045-quiz-on-tool-use-with-claude.md)

## 検索拡張生成（Retrieval Augmented Generation）

46. [RAGの紹介（Introducing Retrieval Augmented Generation）](lessons/046-introducing-retrieval-augmented-generation.md)
47. [テキストチャンキング戦略（Text chunking strategies）](lessons/047-text-chunking-strategies.md)
48. [テキスト埋め込み（Text embeddings）](lessons/048-text-embeddings.md)
49. [RAGの完全な流れ（The full RAG flow）](lessons/049-the-full-rag-flow.md)
50. [RAGフローの実装（Implementing the RAG flow）](lessons/050-implementing-the-rag-flow.md)
51. [BM25語彙検索（BM25 lexical search）](lessons/051-bm25-lexical-search.md)
52. [マルチインデックスRAGパイプライン（A Multi-index RAG pipeline）](lessons/052-a-multi-index-rag-pipeline.md)
53. [結果のリランキング（Reranking results）](lessons/053-reranking-results.md)
54. [文脈的検索（Contextual retrieval）](lessons/054-contextual-retrieval.md)
55. [RAGのクイズ（Quiz on Retrieval Augmented Generation）](lessons/055-quiz-on-retrieval-augmented-generation.md)

## Claudeの機能（Features of Claude）

56. [拡張思考（Extended thinking）](lessons/056-extended-thinking.md)
57. [画像サポート（Image support）](lessons/057-image-support.md)
58. [PDFサポート（PDF support）](lessons/058-pdf-support.md)
59. [引用（Citations）](lessons/059-citations.md)
60. [プロンプトのキャッシュ（Prompt caching）](lessons/060-prompt-caching.md)
61. [プロンプトキャッシュのルール（Rules of prompt caching）](lessons/061-rules-of-prompt-caching.md)
62. [プロンプトキャッシュの実行（Prompt caching in action）](lessons/062-prompt-caching-in-action.md)
63. [Claudeの機能に関するクイズ（Quiz on features of Claude）](lessons/063-quiz-on-features-of-claude.md)

## モデルコンテキストプロトコル（Model Context Protocol）

64. [MCPの紹介（Introducing MCP）](lessons/064-introducing-mcp.md)
65. [MCPクライアント（MCP clients）](lessons/065-mcp-clients.md)
66. [プロジェクトのセットアップ（Project setup）](lessons/066-project-setup.md)
67. [MCPによるツールの定義（Defining tools with MCP）](lessons/067-defining-tools-with-mcp.md)
68. [サーバーインスペクター（The server inspector）](lessons/068-the-server-inspector.md)
69. [クライアントの実装（Implementing a client）](lessons/069-implementing-a-client.md)
70. [リソースの定義（Defining resources）](lessons/070-defining-resources.md)
71. [リソースへのアクセス（Accessing resources）](lessons/071-accessing-resources.md)
72. [プロンプトの定義（Defining prompts）](lessons/072-defining-prompts.md)
73. [クライアントへのプロンプト（Prompts in the client）](lessons/073-prompts-in-the-client.md)
74. [MCPのレビュー（MCP review）](lessons/074-mcp-review.md)
75. [Model Context Protocolのクイズ（Quiz on Model Context Protocol）](lessons/075-quiz-on-model-context-protocol.md)

## Anthropicアプリ - Claude Codeとコンピューター利用（Anthropic apps - Claude Code and computer use）

76. [Anthropicアプリ（Anthropic apps）](lessons/076-anthropic-apps.md)
77. [Claude Codeのセットアップ（Claude Code setup）](lessons/077-claude-code-setup.md)
78. [Claude Codeの実践（Claude Code in action）](lessons/078-claude-code-in-action.md)
79. [MCPサーバーによる拡張（Enhancements with MCP servers）](lessons/079-enhancements-with-mcp-servers.md)
80. [Claude Codeの並列化（Parallelizing Claude Code）](lessons/080-parallelizing-claude-code.md)
81. [自動デバッグ（Automated debugging）](lessons/081-automated-debugging.md)
82. [コンピューター利用（Computer use）](lessons/082-computer-use.md)
83. [コンピューターの仕組み（How computer use works）](lessons/083-how-computer-use-works.md)

## エージェントとワークフロー（Agents and workflows）

84. [エージェントとワークフロー（Agents and workflows）](lessons/084-agents-and-workflows.md)
85. [並列化ワークフロー（Parallelization workflows）](lessons/085-parallelization-workflows.md)
86. [ワークフローの連鎖（Chaining workflows）](lessons/086-chaining-workflows.md)
87. [ワークフローのルーティング（Routing workflows）](lessons/087-routing-workflows.md)
88. [エージェントとツール（Agents and tools）](lessons/088-agents-and-tools.md)
89. [環境の検査（Environment inspection）](lessons/089-environment-inspection.md)
90. [ワークフローとエージェント（Workflows vs agents）](lessons/090-workflows-vs-agents.md)
91. [エージェントとワークフローのクイズ（Quiz on agents and workflows）](lessons/091-quiz-on-agents-and-workflows.md)

## 最終評価（Final assessment）

92. [最終評価クイズ（Final assessment quiz）](lessons/092-final-assessment-quiz.md)

## 締めくくり！（Wrapping up!）

93. [コースまとめ（Course Wrap Up）](lessons/093-course-wrap-up.md)

