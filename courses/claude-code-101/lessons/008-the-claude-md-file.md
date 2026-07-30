<!-- generated-from: https://anthropic.skilljar.com/claude-code-101/469795 -->
# The CLAUDE.mdファイル（The CLAUDE.md file）

> 原題: `The CLAUDE.md file`
> 講座: [Claude Code入門（Claude Code 101）](../README.md)
> 章: Claude Codeのカスタマイズ（Customizing Claude Code）
> 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-code-101/469795)
> ローカル出典: `sources/catalog-2026-07-30.json`（Git管理対象外の作業用ファイル）
> 取得日: 2026-07-30

## 概要  
CLAUDE.md ファイルは、Claude Code がプロジェクトの文脈を理解し、効率的にコードを生成するための重要なツールです。このファイルをプロジェクトルートに配置することで、Claude Code が毎回セッションを開始するたびにその情報を読み込み、より正確なアシスタントとして動作します。

---

## 重要ポイント  
- CLAUDE.md はプロジェクトの文脈を提供し、Claude Code の動作を最適化します。  
- ファイルは Markdown 形式で作成し、プロジェクトの情報やコマンド、スタイルガイドなどを記述します。  
- チーム共有用の CLAUDE.md はプロジェクトルートに配置し、個人用はユーザー設定フォルダに配置します。  
- 初期段階では CLAUDE.md を作成せず、必要に応じて `/init` コマンドで自動生成できます。  
- ファイルに記述されたルールは、Claude Code が自動的に読み込み、実行時に反映されます。

---

## 詳しい解説  
CLAUDE.md ファイルは、Claude Code がプロジェクトの文脈を理解するための「メモリ」です。このファイルが存在しない場合、Claude Code は毎回セッションを開始するたびにコードベースを再探索し、依存関係や実装済み機能を再認識する必要があります。このプロセスは時間がかかり、Claude の指示を正確に実行するのにも影響を与えます。

CLAUDE.md をプロジェクトルートに配置することで、Claude Code はセッション開始時にこのファイルを自動読み込み、プロジェクトの構成やスタイルガイド、コマンドなどを即座に理解します。これにより、Claude がより正確にコードを生成し、開発効率が向上します。

また、CLAUDE.md はチーム共有用と個人用の2種類があります。チーム共有用はプロジェクトルートに配置し、個人用はユーザー設定フォルダに配置します。個人用の CLAUDE.md は、すべてのプロジェクトで適用される個人的な設定を記述します。

---

## コード例  
このレッスンにコード例はありません。

---

## 確認問題  
プロジェクトのルートに配置する CLAUDE.md は、どのような目的で使用されますか？  
<details><summary>解答</summary>  
CLAUDE.md は、Claude Code がプロジェクトの文脈を理解し、効率的にコードを生成するためのメモリとして使用されます。</details>  

CLAUDE.md に記述されたルールは、Claude Code がどのように扱いますか？  
<details><summary>解答</summary>  
CLAUDE.md に記述されたルールは、Claude Code が自動的に読み込み、実行時に反映されます。</details>

## 利用可能な素材

IFRAME: 1件、IMG: 2件

- [IFRAME](https://anthropic.skilljar.com/)

## 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。
